/* Trace simulator: shows the names of a program after each line.
 * Load traces.js first (created by scripts/build_traces.py).
 *
 *   <div class="sim" data-program="delivery"></div>
 *
 *   data-program   key of the program in traces.js
 *   data-predict   "yes": asks for the new value before showing each step
 *   data-choose    "yes": shows a list to choose the program
 */
(function () {
  "use strict";

  function make(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // 'Python' and "Python" are the same text; 10.0 and 10 are not the same value.
  function normalize(typed) {
    const t = typed.trim();
    const quoted = /^(["'])(.*)\1$/.exec(t);
    return quoted ? `'${quoted[2]}'` : t;
  }

  function hint(typed, expected) {
    const t = normalize(typed);
    if (`'${t}'` === expected) return "The value is a text, so it needs quotation marks.";
    if (t === expected.replace(/'/g, "") || t === `'${expected}'`) return "The value is a number, so it has no quotation marks.";
    if (/^-?\d+(\.\d+)?$/.test(t) && /^-?\d+(\.\d+)?$/.test(expected) && Number(t) === Number(expected)) {
      return expected.includes(".")
        ? "The number is right, but the type is not: this operation gives a float."
        : "The number is right, but the type is not: this operation gives an int.";
    }
    return "Calculate the right side with the values that the names have now.";
  }

  let counter = 0;

  function start(root) {
    const predict = root.dataset.predict === "yes";
    const id = `sim-${++counter}`;
    let key = root.dataset.program;
    let done = 0;       // lines already executed
    let mistakes = 0;   // lines that needed more than one attempt
    let missed = false; // whether the current line has a wrong attempt
    root.replaceChildren();

    if (root.dataset.choose === "yes") {
      const label = make("label", "sim-choose", "Program ");
      const select = make("select");
      for (const [k, program] of Object.entries(window.TRACES)) {
        const option = make("option", "", program.title);
        option.value = k;
        option.selected = k === key;
        select.append(option);
      }
      select.addEventListener("change", () => { key = select.value; restart(); });
      label.append(select);
      root.append(label);
    }

    const stage = make("div", "sim-stage");
    const code = make("ol", "sim-code");
    const table = make("table", "sim-names");
    const side = make("div");
    side.append(make("div", "sim-title", "Names that exist now"), table);
    stage.append(code, side);
    const message = make("p", "sim-message");
    message.setAttribute("aria-live", "polite");
    const controls = make("form", "sim-controls");
    root.append(stage, message, controls);

    function restart() { done = 0; mistakes = 0; missed = false; draw(); }

    function draw(focus) {
      const { code: lines, steps } = window.TRACES[key];
      code.replaceChildren(...lines.map((text, i) => {
        const li = make("li", i === done - 1 ? "sim-now" : i < done ? "sim-past" : "");
        li.append(make("code", "", text));
        if (i === done - 1) li.setAttribute("aria-current", "step");
        return li;
      }));

      const step = steps[done - 1];
      const names = step ? Object.entries(step.names) : [];
      table.replaceChildren(...names.map(([name, value]) => {
        const row = make("tr", name === step.name ? "sim-changed" : "");
        const head = make("th", "", name);
        head.scope = "row";
        const cell = make("td");
        cell.append(make("code", "", value));
        row.append(head, cell);
        return row;
      }));
      if (!names.length) table.append(make("caption", "", "None yet"));

      const next = steps[done];
      if (!next) {
        message.textContent = !predict ? "End of the program."
          : mistakes ? `End of the program. You missed ${mistakes} of ${steps.length} lines. Restart and try again.`
          : "End of the program, without any mistake. Well done!";
      } else if (predict) {
        message.textContent = `Line ${done + 1}: which value will ${next.name} receive?`;
      } else {
        message.textContent = step ? `Line ${done}: ${step.name} received ${step.names[step.name]}.`
          : "No line has been executed yet.";
      }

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
        const input = make("input");
        input.id = id;
        input.autocomplete = "off";
        input.spellcheck = false;
        input.setAttribute("autocapitalize", "off");
        input.setAttribute("aria-label", `Value of ${next.name}`);
        controls.append(input);
        button("Check", "sim-main");
        button("Show", "", () => { if (!missed) mistakes++; missed = false; done++; draw(true); });
        first = input;
      } else if (next) {
        first = button("Next", "sim-main");
      }
      if (done) {
        const again = button("Restart", "", () => { restart(); });
        first = first || again;
      }
      if (focus && first) first.focus({ preventScroll: true });
    }

    controls.addEventListener("submit", (event) => {
      event.preventDefault();
      const next = window.TRACES[key].steps[done];
      if (predict) {
        const typed = controls.querySelector("input").value;
        const expected = next.names[next.name];
        if (!typed.trim()) return;
        if (normalize(typed) !== expected) {
          if (!missed) mistakes++;
          missed = true;
          message.textContent = `Not yet. ${hint(typed, expected)}`;
          controls.querySelector("input").select();
          return;
        }
      }
      missed = false;
      done++;
      draw(true);
    });

    draw();
  }

  document.querySelectorAll(".sim[data-program]").forEach(start);
})();
