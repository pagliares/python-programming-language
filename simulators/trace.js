/* Trace simulator: shows the names of a program after each line, and the answer of each test.
 * Load traces.js first (created by scripts/build_traces.py).
 *
 *   <div class="sim" data-program="delivery"></div>
 *
 *   data-program   key of the program in traces.js
 *   data-predict   "yes": asks for the new value before showing each step
 *   data-choose    "yes": shows a list to choose a program of the same group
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

  // The value that a step produces: of the name assigned, or of the test.
  const result = (step) => (step.test ? step.value : step.names[step.name]);

  function hint(typed, step) {
    const t = normalize(typed);
    const expected = result(step);
    if (/^(True|False)$/.test(expected)) {
      if (/^(true|false)$/.test(t)) return "In Python, True and False begin with a capital letter.";
      if (!/^(True|False)$/.test(t)) return "The answer of a comparison is True or False, without quotation marks.";
      return "Exchange each name for the value that it has now, and compare again.";
    }
    if (`'${t}'` === expected) return "The value is a text, so it needs quotation marks.";
    if (t === expected.replace(/'/g, "") || t === `'${expected}'`) return "The value is a number, so it has no quotation marks.";
    if (/^-?\d+(\.\d+)?$/.test(t) && /^-?\d+(\.\d+)?$/.test(expected) && Number(t) === Number(expected)) {
      return expected.includes(".")
        ? "The number is right, but the type is not: this operation gives a float."
        : "The number is right, but the type is not: this operation gives an int.";
    }
    return "Calculate the right side with the values that the names have now.";
  }

  function told(step) {
    if (!step.test) return `Line ${step.line}: ${step.name} received ${result(step)}.`;
    return `Line ${step.line}: ${step.test} is ${step.value}, so Python ${step.value === "True" ? "enters" : "skips"} the block.`;
  }

  let counter = 0;

  function start(root) {
    const predict = root.dataset.predict === "yes";
    const id = `sim-${++counter}`;
    let key = root.dataset.program;
    let done = 0;       // steps already executed
    let mistakes = 0;   // lines that needed more than one attempt
    let missed = false; // whether the current line has a wrong attempt
    root.replaceChildren();

    if (root.dataset.choose === "yes") {
      const label = make("label", "sim-choose", "Program ");
      const select = make("select");
      const group = window.TRACES[key].group;
      for (const [k, program] of Object.entries(window.TRACES)) {
        if (program.group !== group) continue;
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
      const step = steps[done - 1];
      const now = step ? step.line - 1 : -1;
      const visited = new Set(steps.slice(0, done).map((s) => s.line - 1));
      // A line above the current one that did not run was skipped. An else has no
      // step of its own: it was used if the line after it ran.
      const skipped = (i) => !visited.has(i) && !(lines[i].trim() === "else:" && visited.has(i + 1))
        && (i < now || done === steps.length);
      code.replaceChildren(...lines.map((text, i) => {
        const li = make("li", i === now ? "sim-now" : skipped(i) ? "sim-skipped" : "");
        li.append(make("code", "", text));
        if (i === now) li.setAttribute("aria-current", "step");
        if (skipped(i)) li.append(make("span", "visually-hidden", " (skipped)"));
        return li;
      }));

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
        message.textContent = !predict ? `${told(step)} End of the program.`
          : mistakes ? `End of the program. You missed ${mistakes} of ${steps.length} steps. Restart and try again.`
          : "End of the program, without any mistake. Well done!";
      } else if (predict) {
        message.textContent = next.test ? `Line ${next.line}: is ${next.test} True or False?`
          : `Line ${next.line}: which value will ${next.name} receive?`;
      } else {
        message.textContent = step ? told(step)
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
        input.setAttribute("aria-label", `Value of ${next.test || next.name}`);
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
        if (!typed.trim()) return;
        if (normalize(typed) !== result(next)) {
          if (!missed) mistakes++;
          missed = true;
          message.textContent = `Not yet. ${hint(typed, next)}`;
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
