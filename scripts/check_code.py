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

From Module 11 on, a page may also have files and a terminal:

  ```{.python filename="serra-coffee/pricing.py"}    is saved in a temporary folder, and does not
                                                     run. The next blocks can import it.
                                                     The files with a folder continue in the next
                                                     sections of the book.
  ```{.bash filename="Terminal · serra-coffee"}      if it has only the line "uv run main.py", the
                                                     file runs as a program, in that folder.
                                                     Without a folder, it is the one of the last file.
  ```{.text filename="bags.txt"}                     a file of data: .csv, .json or .txt. It is saved too.
                                                     A name without a folder is in the folder practice.

Any other command of a terminal, such as the ones of git, is not verified here. Two more comments
exist for these blocks. They come before "input=":

  <!-- check: today=2027-07-20 -->  the date that the program receives from date.today()
  <!-- check: needs=rich -->        does not run if this package is not installed

In "input=", ^C is the user who presses Ctrl+C. One more comment exists for the files of data:

  <!-- check: file -->              the programs above created this file, and the page shows its content
"""
import builtins
import contextlib
import importlib.util
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import textwrap
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BLOCK = re.compile(
    r"^(?P<indent>[ ]*)(?:<!-- check: (?P<how>.*?) -->\n\s*)?```"
    r"(?:python|\{\.(?P<language>python|bash|text|json) filename=\"(?P<file>[^\"]+)\"\})\n(?P<code>.*?)^[ ]*```[ ]*\n"
    r"(?:\s*?^[ ]*```\{\.text \.output\}\n(?P<output>.*?)^[ ]*```[ ]*\n)?",
    flags=re.S | re.M,
)

DATA = (".csv", ".json", ".txt")  # the files of data that a page may have

# Tracebacks show the folder of the file. The pages have this one in the place of the temporary folder.
HOME = "/home/ana"

# Runs a file as "python file.py" does, but shows what the user types.
LAUNCHER = """
import builtins, datetime, json, runpy, sys
file, typed, today = json.loads(sys.argv[1])
answers = iter(typed)
def fake_input(prompt=""):
    answer = next(answers)
    print(f"{prompt}{answer}", end="" if answer == "^C" else "\\n")
    if answer == "^C":
        raise KeyboardInterrupt
    return answer
builtins.input = fake_input
if today:
    class date(datetime.date):
        today = classmethod(lambda cls, text=today: cls.fromisoformat(text))
    datetime.date = date
sys.argv = [file]
sys.path[0] = ""
sys.modules.pop("random", None)  # a page has a file with this name
runpy.run_path(file, run_name="__main__")
if next(answers, None) is not None:
    print("[the program did not read every input]")
"""


def run_file(file, folder, typed, today):
    """Returns the screen after running a file of the page as a program, and whether it stopped."""
    done = subprocess.run([sys.executable, "-B", "-c", LAUNCHER, json.dumps([file, typed, today])],
                          cwd=folder, capture_output=True, text=True, encoding="utf-8",
                          env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    screen = done.stdout + (done.stderr.strip().splitlines()[-1] if done.returncode else "")
    return screen.replace(str(folder.resolve().parent), HOME), bool(done.returncode)


def forget_modules(home):
    """Makes the next import read the files of the page again."""
    for name, module in list(sys.modules.items()):
        if str(getattr(module, "__file__", None) or "").startswith(str(home)):
            del sys.modules[name]
    importlib.invalidate_caches()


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
            error.__notes__ = []  # recent versions add a line after the message of some errors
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
    with tempfile.TemporaryDirectory() as home:
        before, place, sys.dont_write_bytecode = list(sys.path), os.getcwd(), True
        try:
            return check_page(file, Path(home).resolve())
        finally:
            sys.path[:] = before
            os.chdir(place)
            forget_modules(Path(home).resolve())


def is_data(block):
    """Says whether a block is a file of data that the reader creates, and not a result."""
    return block["language"] in ("text", "json") and block["file"].endswith(DATA) and block["how"] != "file"


def project_files(until=None):
    """Returns the files with a folder in their name, as they are before a section of the book."""
    order = lambda f: [int(n) for n in f.name.split("-")[:2]]
    found = {}
    for section in sorted(ROOT.glob("book/[0-9]*.qmd"), key=order):
        if until and order(section) >= order(until):
            break
        for m in BLOCK.finditer(section.read_text(encoding="utf-8")):
            if "/" in (m["file"] or "") and (m["language"] == "python" or is_data(m)):
                found[m["file"]] = m["code"]
    return found


def check_page(file, home):
    if file.parent.name == "book":
        for name, code in project_files(until=file).items() if file.name[0].isdigit() else ():
            (home / name).parent.mkdir(parents=True, exist_ok=True)
            (home / name).write_text(code, encoding="utf-8")
    text = file.read_text(encoding="utf-8")
    problems, count, names = [], 0, {"__builtins__": builtins, "__name__": "__main__"}
    folder = home / "practice"
    folder.mkdir(exist_ok=True)
    path = list(sys.path)
    for m in BLOCK.finditer(text):
        how, _, hidden = (m["how"] or "").partition("prints=")
        words = re.sub(r"input=.*", "", how).split()
        settings = dict(word.split("=", 1) for word in words if "=" in word)
        code = textwrap.dedent(m["code"])
        if "skip" in words:
            continue
        if m["language"] in ("python", "text", "json"):
            target = home / "practice" / m["file"] if "/" not in m["file"] else home / m["file"]
            if words == ["file"]:
                count += 1
                found = target.read_text(encoding="utf-8-sig") if target.exists() else "[there is no such file]"
                if clean(found) != clean(code):
                    line = text.count("\n", 0, m.start("code")) + 1
                    problems.append(f"{file.relative_to(ROOT)}:{line}\n--- expected\n{clean(code)}\n--- in the file\n{clean(found)}\n")
                continue
            if m["language"] != "python" and not is_data(m):
                continue
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(code, encoding="utf-8")
            if m["language"] != "python":
                continue
            compile(code, m["file"], "exec")
            folder = target.parent
            sys.path[:] = [str(folder)] + path
            forget_modules(home)
            continue
        if "needs" in settings and not importlib.util.find_spec(settings["needs"]):
            continue
        program = None
        if m["language"] == "bash":
            program = re.fullmatch(r"uv run (\S+\.py)\s*", code)
            if not program:
                continue
            _, _, place = m["file"].partition(" · ")
            folder = home / place if place else folder
        count += 1
        if "fresh" in words:
            names = {"__builtins__": builtins, "__name__": "__main__"}
        typed = re.search(r"input=(.*?)(?: error)?\s*$", how)
        typed = typed[1].split("|") if typed else []
        if program:
            screen, stopped = run_file(program[1], folder, typed, settings.get("today"))
        else:
            os.chdir(folder)
            screen, stopped = run(code, names, typed)
            screen = screen.replace(str(home), HOME)
        if m["output"] is not None:
            # Removes only the indentation of the block: an output may begin with spaces.
            expected = re.sub(rf"^{m['indent']}", "", m["output"], flags=re.M)
        else:
            expected = hidden.replace(r"\n", "\n")
        line = text.count("\n", 0, m.start("code")) + 1
        if "traceback" in words and program:
            screen, expected = clean(screen).splitlines()[-1], clean(expected).splitlines()[-1]
        elif "traceback" in words:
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
