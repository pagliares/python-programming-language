"""Runs the Python code of the book, the exercises and the slides, and compares the output.

Usage: python3 scripts/check_code.py [file.qmd ...]   (default: book, exercises and slides)

A ```python block is followed by its output in a ```{.text .output} block. The
blocks of a page run in order and share their names. A comment immediately
before a block changes how it runs:

  <!-- check: input=750|1850 -->   what the user types, separated by |
  <!-- check: error -->            must stop with an error; the output ends with it
  <!-- check: traceback -->        must stop with an error; the output is the message of a
                                   notebook, and only its line numbers and last line count
  <!-- check: prints=3\\n4 -->      output that the page does not show below the
                                   code, as in the predictions; must come last
  <!-- check: fresh -->            forgets the names of the previous blocks
  <!-- check: skip -->             does not run

Inside a list, leave a blank line between the directive and the code. Without it,
the page shows the code as normal text.

A block that prints something without showing it is reported as an error.
"""
import builtins
import contextlib
import io
import re
import sys
import textwrap
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOCK = re.compile(
    r"^(?P<indent>[ ]*)(?:<!-- check: (?P<how>.*?) -->\n\s*)?```python\n(?P<code>.*?)^[ ]*```[ ]*\n"
    r"(?:\s*?^[ ]*```\{\.text \.output\}\n(?P<output>.*?)^[ ]*```[ ]*\n)?",
    flags=re.S | re.M,
)


def run(code, names, typed):
    """Returns the screen after running the code, and the lines of the traceback, if it stopped."""
    answers = iter(typed)

    def fake_input(prompt=""):
        answer = next(answers)
        print(f"{prompt}{answer}")
        return answer

    screen, stopped = io.StringIO(), []
    names["input"] = fake_input
    with contextlib.redirect_stdout(screen):
        try:
            exec(compile(code, "<page>", "exec"), names)
        except Exception as error:
            stopped = [f.lineno for f in traceback.extract_tb(error.__traceback__) if f.filename == "<page>"]
            stopped = stopped or [error.lineno]  # a syntax error has no traceback in the page
            print(traceback.format_exception(error)[-1].strip())
    if next(answers, None) is not None:
        screen.write("[the program did not read every input]\n")
    return screen.getvalue(), stopped


def clean(text):
    """Ignores the spaces at the end of the lines."""
    return "\n".join(line.rstrip() for line in text.strip("\n").splitlines())


def summarize(message):
    """Reduces the traceback of a notebook to its line numbers and its last line."""
    lines = [int(n) for n in re.findall(r"^Cell In\[\d+\], line (\d+)", message, flags=re.M)]
    return f"lines {lines}\n{clean(message).splitlines()[-1]}"


def check(file):
    text = file.read_text(encoding="utf-8")
    problems, count, names = [], 0, {"__builtins__": builtins}
    for m in BLOCK.finditer(text):
        how, _, hidden = (m["how"] or "").partition("prints=")
        words = re.sub(r"input=.*", "", how).split()
        if "skip" in words:
            continue
        count += 1
        if "fresh" in words:
            names = {"__builtins__": builtins}
        typed = re.search(r"input=(.*?)(?: error)?\s*$", how)
        screen, stopped = run(textwrap.dedent(m["code"]), names, typed[1].split("|") if typed else [])
        if m["output"] is not None:
            # Removes only the indentation of the block: an output may begin with spaces.
            expected = re.sub(rf"^{m['indent']}", "", m["output"], flags=re.M)
        else:
            expected = hidden.replace(r"\n", "\n")
        line = text.count("\n", 0, m.start("code")) + 1
        if "traceback" in words:
            screen, expected = f"lines {stopped}\n{clean(screen).splitlines()[-1]}", summarize(expected)
        should_fail = bool(re.search(r"\b(error|traceback)\b", how))
        if bool(stopped) != should_fail or clean(screen) != clean(expected):
            problems.append(f"{file.relative_to(ROOT)}:{line}\n--- expected\n{clean(expected)}\n"
                            f"--- obtained\n{clean(screen)}\n")
    return count, problems


def main():
    files = [Path(f).resolve() for f in sys.argv[1:]]
    files = files or sorted(f for g in ("book/*.qmd", "exercises/*.qmd", "modules/*/slides-*.qmd") for f in ROOT.glob(g))
    total, problems = 0, []
    for file in files:
        count, found = check(file)
        total += count
        problems += found
    print("\n".join(problems))
    print(f"{total} programs, {len(problems)} with problems")
    sys.exit(bool(problems) or not total)


if __name__ == "__main__":
    main()
