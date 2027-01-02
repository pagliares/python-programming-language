/* Trace simulator: shows the names of a program after each line, the answer of each
 * test, the iterations of each loop, the names of each call that did not end, and which
 * names are the same list or dictionary. With try and raise, it shows where an error begins,
 * the calls that it ends, and which except accepts it. A line that gives values to several names has one
 * step for each name.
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
    // The name of a Counter or of a deque, and the size limit of a deque, are optional.
    // A path may be typed as a text, and on Windows it has another name.
    const t = typed.trim().replace(/^(?:Pure)?(?:Posix|Windows)?Path\((.*)\)$/, "$1").replace(/^(?:Counter|deque)\((.*?)(?:,\s*maxlen=\d+)?\)$/, "$1");
    // In a list, a tuple, a dictionary or a set, the spaces outside the texts do not matter.
    if (/^[[({]/.test(t)) {
      return t.replace(/'([^']*)'|"([^"]*)"|\s+/g, (piece, a, b) => (/^\s/.test(piece) ? "" : `'${a ?? b}'`))
        .replace(/[,:]/g, "$& ");
    }
    const quoted = /^(["'])(.*)\1$/.exec(t);
    return quoted ? `'${quoted[2]}'` : t;
  }

  // What a value is, from the way in which Python writes it.
  function kindOf(value) {
    const named = /^(Counter|deque|function|module|Path)\b/.exec(value);
    if (named) return named[1];
    if (/^\[/.test(value)) return "list";
    if (value === "set()") return "set";
    if (!/^\{/.test(value)) return "";
    return /^\{('[^']*'|[^'{},]*):|^\{\}$/.test(value) ? "dictionary" : "set";
  }

  // The items of a set, or the pairs of a dictionary without anything nested, in a fixed order.
  const unordered = (value) => normalize(value).slice(1, -1).split(", ").sort().join(", ");

  // The value that a step produces: of the name assigned, or of the test. A for that
  // has no more values gives "end".
  const result = (step) => (step.raises || (step.test || step.expects) ? step.raises || step.value : step.over ? "end" : step.returns || step.names[step.name]);

  // Whether the step has no value to predict: a jump, a definition, or a call whose result is lost.
  const isSilent = (step) => Boolean(step.jump || step.lost || step.defines || step.imports || step.explicit || step.leaves || step.stops);

  // Whether the step is the line of a for, in an iteration or at its end.
  const isFor = (step) => Boolean(step.last) && !step.test;

  function isRight(typed, step) {
    if (isFor(step) && /^["']?end["']?$/i.test(typed.trim())) return Boolean(step.over);
    if (normalize(typed) === normalize(result(step))) return true;
    if (kindOf(result(step)) === "function") return `function ${typed.trim()}` === result(step);
    // The order of the pairs of a Counter does not matter.
    if (kindOf(result(step)) === "Counter") return unordered(typed) === unordered(result(step));
    // A set has no order.
    return kindOf(result(step)) === "set" && kindOf(normalize(typed)) === "set" && unordered(typed) === unordered(result(step));
  }

  // "a, b and c"
  const joined = (names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

  function hint(typed, step) {
    const t = normalize(typed);
    const expected = result(step);
    const isError = /^\w+(Error|Exception|Iteration)$/.test(t);
    if (step.raises) {
      return isError ? "The line stops, but the type is another one. What did Python receive that it cannot use?"
        : "Python cannot finish this line. Write the type of the error, such as TypeError.";
    }
    if (isError) return "This line works, and there is no error here.";
    if (step.expects) {
      if (!/^(True|False)$/.test(t)) return "The answer is True or False, without quotation marks.";
      return `An except accepts its own type, and the more specific ones. Is a ${step.error} also a ${step.expects}?`;
    }
    if (/^'\{/.test(expected)) return "The value is one text, in the form of JSON. Inside it, the texts have double quotation marks, and true has no capital letter.";
    if (step.groups) {
      if (step.over) return "The loop has nothing more to give, so type end. If a zip has lists of different sizes, the shortest one decides.";
      if (/^["']?end["']?$/i.test(t)) return "There is still an iteration.";
      if (`'${t}'` === expected) return "The value is a text, so it needs quotation marks.";
      return `Each iteration gives one value to each name, from the left to the right. Which one goes to ${step.name}?`;
    }
    if (step.items) {
      if (step.over) return "The loop has already used the last item, so type end.";
      if (/^["']?end["']?$/i.test(t)) return "There is still an item. Find the last one that the loop used.";
      if (`'${t}'` === expected) return "The value is a text, so it needs quotation marks.";
      return "The loop takes the items one at a time, from the left to the right.";
    }
    if (step.keys) {
      if (step.over) return "The loop has already used the last key, so type end.";
      if (/^["']?end["']?$/i.test(t)) return "There is still a key. Find the last one that the loop used.";
      if (`'${t}'` === expected) return "The key is a text, so it needs quotation marks.";
      return "The loop gives the keys, and not the values, in the order in which they entered.";
    }
    if (isFor(step) && /^'/.test(step.names[step.name || step.over])) {
      if (step.over) return "The loop has already used the last character, so type end.";
      if (/^["']?end["']?$/i.test(t)) return "There is still a character. Find the last one that the loop used.";
      if (`'${t}'` === expected) return "The value is a text, so it needs quotation marks.";
      return "The loop takes the characters one at a time, from the left to the right.";
    }
    if (isFor(step)) {
      if (step.over) return "There are no more values. The end of the range is not included, so type end.";
      if (/^["']?end["']?$/i.test(t)) return "There is still a value. Look at the end and at the step of the range.";
      return "Look at the range: where does it begin, and what is the step?";
    }
    if (expected === "None") {
      if (/^none$/i.test(t)) return "In Python, None begins with a capital letter.";
      return step.implicit ? "The block ended, and no return was executed. What does Python give in this case?"
        : "Which value means that there is nothing here?";
    }
    if (/^\[/.test(expected) && !/^\[/.test(t)) return "The value is a list. Write all of it, between square brackets.";
    if (/^\(/.test(expected) && !/^\(/.test(t)) return "The value is a tuple. Write all of it, between parentheses.";
    if (/^\[/.test(expected) && t.replace(/'/g, "") === normalize(expected).replace(/'/g, "")) {
      return "Look at the quotation marks: which items are texts?";
    }
    const kind = kindOf(expected);
    if (kind === "function") return "The value is a function. Write only its name, without parentheses and without quotation marks.";
    if (kind === "Path") return "The value is a path. Write it as a text, with / between the parts.";
    if (kind === "Counter" && !/^\{/.test(t)) return "Write the pairs of the Counter between curly brackets, as in {'N': 2}.";
    if (kind === "Counter") return "Count again. Each different item is a key, and its value is how many there are.";
    if (kind === "deque" && !/^\[/.test(t)) return "Write the items of the deque between square brackets, as in [7, 8].";
    if (kind === "deque" && !step.change) return "Write the items in order, from the left end to the right end.";
    if (step.star) return `The other names are served first, from the two sides. ${step.name} receives a list with what is left. It may be empty.`;
    if (step.unpacks && `'${t}'` !== expected) return `The line gives one value to each name, from the left to the right. Which one goes to ${step.name}?`;
    if (step.collects === "*") return `The star collects, in a tuple, the arguments that no other parameter received. Look at the call, in line ${step.caller}. How many arguments does it have?`;
    if (step.collects) return `The two stars collect, in a dictionary, the names and the values of the call, in line ${step.caller}. Leave out the ones of the other parameters.`;
    if (kind === "dictionary") {
      if (kindOf(t) !== kind) return "The value is a dictionary. Write all its pairs between curly brackets, as in {'N': 5}. An empty one is {}.";
      if (t.replace(/'/g, "") === normalize(expected).replace(/'/g, "")) return "Look at the quotation marks: which keys and values are texts?";
      if (unordered(t) === unordered(expected)) return "The pairs are right. Write them in the order in which the keys entered.";
    }
    if (kind === "set") {
      if (expected === "set()") return "The set has nothing inside. Python writes an empty set as set().";
      if (kindOf(t) !== kind) return "The value is a set. Write its items between curly brackets, in any order.";
      const items = normalize(t).slice(1, -1).split(", ");
      if (new Set(items).size < items.length) return "A set has each item only once.";
    }
    const target = step.change && (kindOf(step.names[step.name]) || "list");
    if (step.change && step.lists) return `This line changes a list or a dictionary. Look at the letters. Is it also the ${target} of ${step.name}, or is it inside it?`;
    if (step.change && kind === "deque") return `Which end does this line change? Begin with the value that ${step.name} has now. A deque with maxlen loses an item at the other end when it is full.`;
    if (step.change) return `This line changes the ${target}. Begin with the value that ${step.name} has now, and change only what the line says.`;
    if (step.default && step.lists) return "The call has no argument for this parameter. The default is one list, created at the line of the def. Did somebody already change it?";
    if (step.default) return "The call has no argument for this parameter, so look at the line of the def. The default was calculated when that line was executed.";
    if (step.param && !/^'/.test(expected)) return `Look at the call, in line ${step.caller}. Which argument goes to ${step.name}?`;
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
    if (/^'/.test(expected) && /^'/.test(t)) {
      if (t.replace(/ /g, "") === expected.replace(/ /g, "")) return "Look at the spaces: there are too many, or too few.";
      if (t.toLowerCase() === expected.toLowerCase()) return "Look at the uppercase and lowercase letters.";
    }
    if (step.returns) return "Calculate the expression of the return with the names of this call.";
    if (step.param) return `Look at the call, in line ${step.caller}. Which argument goes to ${step.name}?`;
    return "Calculate the right side with the values that the names have now.";
  }

  function told(step) {
    if (step.raises) {
      const text = step.message ? ` Its message is: ${step.message}.` : "";
      return step.explicit ? `Line ${step.line}: raise creates a ${step.raises}. The next line does not run.${text}`
        : `Line ${step.line}: Python cannot finish this line, and raises a ${step.raises}.${text}${step.name ? ` Nothing was assigned to ${step.name}.` : ""}`;
    }
    if (step.leaves) return `The call of ${step.leaves} ended without a result. The ${step.error} goes to line ${step.line}, which made the call.`;
    if (step.stops) return `Nobody accepted the ${step.stops}, so the program stops and shows the traceback.`;
    if (step.expects) {
      return `Line ${step.line}: this except expects ${step.expects}, and the error is a ${step.error}. ${step.value === "True" ? "Python enters the block." : "Python goes on looking."}`;
    }
    if (step.jump) {
      return `Line ${step.line}: ${step.jump} ${step.jump === "break" ? "leaves" : "goes back to the top of"} the loop of line ${step.loop}.`;
    }
    if (step.defines) return `Line ${step.line}: Python stored the function ${step.defines}. Its block did not run.`;
    if (step.whole) return `Line ${step.line}: ${step.imports} is now the name of the whole module ${step.whole}.`;
    if (step.imports) return `Line ${step.line}: Python brought ${step.imports} from the module ${step.module}.`;
    if (step.collects) {
      const call = step.first ? `Line ${step.caller} calls ${step.param}. ` : "";
      return `${call}Line ${step.line}: ${step.name} collected ${result(step)}.`;
    }
    if (step.param) {
      const call = step.first ? `Line ${step.caller} calls ${step.param}. ` : "";
      return `${call}Line ${step.line}: ${step.name} received ${result(step)}${step.default ? ", its default value" : ""}.`;
    }
    if (step.implicit) return `Line ${step.line}: the block of ${step.function} ended without a return, so the call gives None.`;
    if (step.returns) return `Line ${step.line}: ${step.function} returns ${step.returns}, and this call ends.`;
    if (step.effect) return `Line ${step.line}: the call gave ${step.lost}, and nobody kept it. But the function changed a list of the program.`;
    if (step.change) {
      const names = [step.name, ...(step.also || [])];
      return `Line ${step.line}: ${step.change} ${names.length > 1 ? `changed what ${joined(names)} show` : `changed ${step.name}`}. No name received a new value.`;
    }
    if (step.also) return `Line ${step.line}: ${step.name} received ${result(step)}. ${joined(step.also)} changed too.`;
    if (step.lost) return `Line ${step.line}: the call gave ${step.lost}, and nobody kept it. No name changed.`;
    if (step.over) return `Line ${step.line}: there are no more values for ${step.over}, so the loop ends.`;
    if (step.groups) return `Line ${step.line}: the loop gives ${step.unpacks}. ${step.name} received ${result(step)}. Iteration ${step.iteration} begins.`;
    if (step.unpacks) return `Line ${step.line}: ${step.name} received ${result(step)}${step.star ? ", the rest" : ""}, from ${step.unpacks}.`;
    if (isFor(step)) return `Line ${step.line}: ${step.name} received ${result(step)}. Iteration ${step.iteration} begins.`;
    if (step.last) {
      return `Line ${step.line}: ${step.test} is ${step.value}, so ${step.value === "True" ? `iteration ${step.iteration} begins` : "the loop ends"}.`;
    }
    if (!step.test) return `Line ${step.line}: ${step.name} received ${result(step)}.`;
    return `Line ${step.line}: ${step.test} is ${step.value}, so Python ${step.value === "True" ? "enters" : "skips"} the block.`;
  }

  // The lines that ran, counted from 0. Each iteration of a loop begins with a clean block,
  // so the lines that it skips become pale even if an earlier iteration ran them. When the
  // loop ends, the lines that ran in any of its iterations return. A call also begins with
  // a clean block. If a function called itself, the lines of the first call return at the end.
  function linesThatRan(steps) {
    const ran = new Set();
    const calls = [];
    steps.forEach((step, i) => {
      if (steps[i - 1] && (steps[i - 1].returns || steps[i - 1].leaves)) {
        const ended = calls.pop();
        if (calls.length && calls[calls.length - 1].line === ended.line) {
          for (let line = ended.line; line < ended.end; line++) ran.delete(line);
          ended.before.forEach((line) => ran.add(line));
        }
      }
      if (step.first) {
        const before = [...ran].filter((line) => line >= step.line && line < step.end);
        calls.push({ line: step.line, end: step.end, before });
        before.forEach((line) => ran.delete(line));
      }
      if (step.last) {
        const inBlock = (line) => line > step.line && line <= step.last;
        if (step.over || step.value === "False") {
          for (let j = i - 1; step.iteration > 1 && j >= 0; j--) {
            if (inBlock(steps[j].line)) ran.add(steps[j].line - 1);
            if (steps[j].line === step.line && steps[j].iteration === 1) break;
          }
        } else {
          for (let line = step.line + 1; line <= step.last; line++) ran.delete(line - 1);
        }
      }
      ran.add(step.line - 1);
    });
    return ran;
  }

  // One table with the names, or one for the program and one for each call that did not end.
  function tablesOf(step) {
    const frames = step && step.frames ? step.frames : [{ names: step ? step.names : {}, lists: step && step.lists }];
    return frames.map((frame, i) => {
      const isNow = i === frames.length - 1;
      const table = make("table", `sim-names${frames.length > 1 ? (isNow ? " sim-frame sim-active" : " sim-frame") : ""}`);
      const rows = Object.entries(frame.names).map(([name, value]) => {
        const hasChanged = isNow && (name === step.name || (step.also || []).includes(name));
        const row = make("tr", hasChanged ? "sim-changed" : "");
        const head = make("th", "", name);
        head.scope = "row";
        const cell = make("td");
        cell.append(make("code", "", value));
        const letters = frame.lists && frame.lists[name];
        if (letters) {
          const [own, ...inside] = letters;
          cell.append(make("span", "sim-list", `${kindOf(value)} ${own}${inside.length ? `, with ${joined(inside)} inside` : ""}`));
        }
        row.append(head, cell);
        return row;
      });
      const title = frames.length === 1 ? "" : isNow ? frame.title : `${frame.title}, waiting at line ${frame.line}`;
      if (title) table.append(make("caption", "", title));
      else if (!rows.length) table.append(make("caption", "", "None yet"));
      table.append(...rows);
      return table;
    });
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
    const names = make("div");
    const side = make("div");
    side.append(make("div", "sim-title", "Names that exist now"), names);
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
      const visited = linesThatRan(steps.slice(0, done));
      // A line above the current one that did not run was skipped. An else, a try and a finally
      // have no step of their own: they were used if the line after them ran.
      const hasNoStep = (i) => /^(else|try|finally):$/.test(lines[i].trim());
      const skipped = (i) => lines[i].trim() && !visited.has(i) && !(hasNoStep(i) && visited.has(i + 1))
        && (i < now || done === steps.length);
      code.replaceChildren(...lines.map((text, i) => {
        const li = make("li", i === now ? "sim-now" : skipped(i) ? "sim-skipped" : "");
        li.append(make("code", "", text));
        if (i === now) li.setAttribute("aria-current", "step");
        if (skipped(i)) li.append(make("span", "visually-hidden", " (skipped)"));
        return li;
      }));

      names.replaceChildren(...tablesOf(step));

      const next = steps[done];
      // In a program with errors, every question must allow for one.
      const orError = steps.some((s) => s.raises) ? " If the line stops with an error, type its type." : "";
      if (!next) {
        message.textContent = !predict ? `${told(step)} End of the program.`
          : mistakes ? `End of the program. You missed ${mistakes} of ${steps.filter((s) => !isSilent(s)).length} steps. Restart and try again.`
          : "End of the program, without any mistake. Well done!";
      } else if (predict && next.jump) {
        message.textContent = `Line ${next.line}: ${next.jump}. There is no value here. Watch where Python goes.`;
      } else if (predict && next.explicit) {
        message.textContent = `Line ${next.line}: a raise. There is no value here. Watch where the error goes.`;
      } else if (predict && next.leaves) {
        message.textContent = `The function ${next.leaves} has no except for this ${next.error}. Watch where it goes.`;
      } else if (predict && next.stops) {
        message.textContent = `There is no other except for this ${next.stops}. Watch what happens to the program.`;
      } else if (predict && next.expects) {
        message.textContent = `Line ${next.line}: does this except accept the ${next.error}? Type True or False.`;
      } else if (predict && next.raises) {
        message.textContent = `Line ${next.line}: ${next.name ? `which value will ${next.name} receive?` : "which value does it return?"}${orError}`;
      } else if (predict && next.lost) {
        message.textContent = `Line ${next.line}: a call without a name to receive its result. Watch what changes.`;
      } else if (predict && next.imports) {
        message.textContent = `Line ${next.line}: an import. There is no value here. It brings a name to the program.`;
      } else if (predict && next.defines) {
        message.textContent = `Line ${next.line}: a definition. There is no value here. Watch which lines run.`;
      } else if (predict && next.param) {
        message.textContent = `${next.first ? `Line ${next.caller} calls ${next.param}. ` : ""}Line ${next.line}: which value will ${next.name} receive?`;
      } else if (predict && next.returns) {
        message.textContent = next.implicit ? `The block of ${next.function} ended. Which value does the call give?`
          : `Line ${next.line}: which value does it return?${orError}`;
      } else if (predict && next.change) {
        message.textContent = `Line ${next.line}: ${next.change}. What will ${next.name} be after this line?`;
      } else if (predict && isFor(next)) {
        message.textContent = `Line ${next.line}: which value will ${next.name || next.over} receive? If there are no more values, type end.`;
      } else if (predict) {
        message.textContent = next.test ? `Line ${next.line}: is ${next.test} True or False?`
          : `Line ${next.line}: which value will ${next.name} receive?${orError}`;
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
      if (next && predict && !isSilent(next)) {
        const input = make("input");
        input.id = id;
        input.autocomplete = "off";
        input.spellcheck = false;
        input.setAttribute("autocapitalize", "off");
        input.setAttribute("aria-label", `Value of ${next.test || next.name || next.over || next.function}`);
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
      if (predict && !isSilent(next)) {
        const typed = controls.querySelector("input").value;
        if (!typed.trim()) return;
        if (!isRight(typed, next)) {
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
