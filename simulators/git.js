/* Git simulator: shows which version of one file is in each place after every command.
 * It uses the style of trace.css.
 *
 *   <div class="git-sim" data-story="day"></div>
 *
 *   data-story     key of the story in STORIES
 *   data-predict   "yes": asks which places will change before showing each step
 *   data-choose    "yes": shows a list to choose a story
 *
 * The states are calculated with the rules of COMMANDS. scripts/check_git_sim.py runs the
 * same stories in a real repository, and compares the versions.
 */
(function (root) {
  "use strict";

  const PLACES = ["folder", "staging", "history", "github"];
  const TITLES = { folder: "Folder", staging: "Staging area", history: "Last commit", github: "GitHub" };

  // Each command receives the versions of the four places, and returns the new ones.
  const COMMANDS = {
    edit: (s) => ({ ...s, folder: s.newest + 1, newest: s.newest + 1 }),
    add: (s) => ({ ...s, staging: s.folder }),
    commit: (s) => ({ ...s, history: s.staging }),
    push: (s) => ({ ...s, github: s.history }),
    restore: (s) => ({ ...s, folder: s.staging }),
    unstage: (s) => ({ ...s, staging: s.history }),
    status: (s) => s,
  };

  const TEXTS = {
    edit: "change and save pricing.py",
    add: "git add pricing.py",
    commit: 'git commit -m "Change the prices"',
    push: "git push",
    restore: "git restore pricing.py",
    unstage: "git restore --staged pricing.py",
    status: "git status",
  };

  const WHY = {
    edit: "The editor changes only the file in the folder. Git sees the difference, but does not keep it.",
    add: "The version of the folder was copied to the staging area.",
    commit: "The version of the staging area, and not the one of the folder, entered the history.",
    push: "The commits of your computer were copied to GitHub.",
    restore: "The version of the staging area was copied over the one of the folder. A change that was only in the folder is lost.",
    unstage: "The staging area has again the version of the last commit. The folder did not change.",
    status: "This command only looks. It never changes anything.",
  };
  const NOTHING = "Nothing changed: the two places already had the same version.";

  const STORIES = {
    day: ["A normal change", ["edit", "add", "commit", "push"]],
    twice: ["Changed after the add", ["edit", "add", "edit", "commit", "status", "add", "commit"]],
    regret: ["A change that you do not want", ["edit", "status", "restore", "commit"]],
    unstage: ["Added too early", ["edit", "add", "unstage", "commit", "push"]],
    half: ["Back to the version that was added", ["edit", "add", "edit", "restore", "commit", "push"]],
    late: ["Two commits and one push", ["edit", "add", "commit", "edit", "add", "commit", "push"]],
  };

  // Returns one state for the beginning and one after each step.
  function statesOf(key) {
    const states = [{ folder: 1, staging: 1, history: 1, github: 1, newest: 1 }];
    for (const step of STORIES[key][1]) states.push(COMMANDS[step](states.at(-1)));
    return states;
  }

  const changes = (before, after) => PLACES.filter((p) => before[p] !== after[p]);

  if (typeof module !== "undefined") {
    module.exports = { PLACES, STORIES, TEXTS, statesOf };
    return;
  }

  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  function start(box) {
    const predict = box.dataset.predict === "yes";
    let key = box.dataset.story;
    let done = 0, mistakes = 0, missed = false;
    box.classList.add("sim");
    box.replaceChildren();

    if (box.dataset.choose === "yes") {
      const label = make("label", "sim-choose", "Story ");
      const select = make("select");
      for (const [k, [title]] of Object.entries(STORIES)) {
        const option = make("option", "", title);
        option.value = k;
        option.selected = k === key;
        select.append(option);
      }
      select.addEventListener("change", () => { key = select.value; restart(); });
      label.append(select);
      box.append(label);
    }
    const list = make("ol", "sim-code");
    const scroll = make("div", "git-places");
    const message = make("p", "sim-message");
    message.setAttribute("aria-live", "polite");
    const controls = make("form", "sim-controls");
    box.append(list, scroll, message, controls);

    function restart() { done = 0; mistakes = 0; missed = false; draw(); }

    function draw(focus) {
      const steps = STORIES[key][1];
      const states = statesOf(key);
      list.replaceChildren(...steps.map((step, i) => {
        const li = make("li", i === done - 1 ? "sim-now" : "");
        li.append(make("code", "", TEXTS[step]));
        if (i === done - 1) li.setAttribute("aria-current", "step");
        return li;
      }));

      const changed = done ? changes(states[done - 1], states[done]) : [];
      const table = make("table", "sim-names");
      table.append(make("caption", "", "Version of pricing.py in each place"));
      const head = make("tr"), row = make("tr");
      for (const place of PLACES) {
        const th = make("th", "", TITLES[place]);
        th.scope = "col";
        head.append(th);
        const td = make("td", changed.includes(place) ? "git-changed" : "");
        td.append(make("code", "", `version ${states[done][place]}`));
        row.append(td);
      }
      table.append(head, row);
      scroll.replaceChildren(table);

      const last = steps[done - 1], next = steps[done];
      const told = !last ? "The four places have the same version. There is nothing to do."
        : changed.length || last === "status" ? WHY[last] : NOTHING;
      if (!next && predict) {
        message.textContent = `${told} ${mistakes ? `You missed ${mistakes} of ${steps.length} steps. Restart and try again.` : "End of the story, without any mistake. Well done!"}`;
      } else if (!next) message.textContent = `${told} End of the story.`;
      else message.textContent = predict ? `${told} Next: ${TEXTS[next]}. Which places will have another version? Mark them, or none.` : told;

      controls.replaceChildren();
      const button = (text, className, action) => {
        const b = make("button", className, text);
        b.type = action ? "button" : "submit";
        if (action) b.addEventListener("click", action);
        controls.append(b);
        return b;
      };
      let first;
      if (next && predict) {
        for (const place of PLACES) {
          const label = make("label", "git-choice");
          const input = make("input");
          input.type = "checkbox";
          input.value = place;
          label.append(input, ` ${TITLES[place]}`);
          controls.append(label);
          first = first || input;
        }
        button("Check", "sim-main");
        button("Show", "", () => { if (!missed) mistakes++; missed = false; done++; draw(true); });
      } else if (next) first = button("Next", "sim-main");
      if (done) {
        const again = button("Restart", "", restart);
        first = first || again;
      }
      if (focus && first) first.focus({ preventScroll: true });
    }

    controls.addEventListener("submit", (event) => {
      event.preventDefault();
      if (predict) {
        const states = statesOf(key);
        const marked = [...controls.querySelectorAll("input:checked")].map((i) => i.value);
        if (marked.join() !== changes(states[done], states[done + 1]).join()) {
          if (!missed) mistakes++;
          missed = true;
          message.textContent = "Not yet. From which place to which other place does this command copy? Do the two have different versions now?";
          return;
        }
      }
      missed = false;
      done++;
      draw(true);
    });
    draw();
  }

  document.querySelectorAll(".git-sim[data-story]").forEach(start);
})(this);
