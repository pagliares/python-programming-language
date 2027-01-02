"""Verifies the short problems of Module 9.

uv run check.py       all the problems
uv run check.py 3     only the third one
"""

import contextlib
import hashlib
import importlib
import io
import subprocess
import sys
import tomllib
from pathlib import Path

HERE = Path(__file__).resolve().parent

def load(name):
    """Import a file of this folder, and say what is wrong with it, if anything."""
    if not (HERE / f"{name}.py").exists():
        print(f"  {name}.py: this file does not exist here yet.")
        return None
    screen = io.StringIO()
    try:
        with contextlib.redirect_stdout(screen):
            module = importlib.import_module(name)
    except Exception as error:
        print(f"  {name}.py: the import stopped with {type(error).__name__}: {error}")
        return None
    if screen.getvalue():
        print(f"  {name}.py: the import shows something on the screen. Only the program may do it.")
        return None
    return module

def text_of(value, exact=False):
    """Return the text that is compared. Without exact, 10 and 10.0 are the same number."""
    if isinstance(value, tuple):
        return "(" + ", ".join(text_of(item, exact) for item in value) + ")"
    if isinstance(value, (int, float)) and not isinstance(value, bool) and not exact:
        return f"{value:.6f}"
    return repr(value)

def check(module, function, *arguments, expected, exact=False):
    """Call a function and compare its result. Return whether it is right."""
    call = f"{function}({', '.join(repr(argument) for argument in arguments)})"
    if not hasattr(module, function):
        print(f"  {module.__name__}.py: there is no function {function}.")
        return False
    try:
        value = getattr(module, function)(*arguments)
    except Exception as error:
        print(f"  {call}: stopped with {type(error).__name__}: {error}")
        return False
    if hashlib.sha256(text_of(value, exact).encode()).hexdigest()[:10] != expected:
        print(f"  {call}: not yet. Your value is {value!r}.")
        return False
    print(f"  {call}: correct!")
    return True

def say(condition, right, wrong):
    """Show one of the two sentences, and return the condition."""
    print(f"  {right if condition else wrong}")
    return condition

def problem_1():
    module = load("circle")
    return module and all([
        check(module, "area", 1, expected="302872179e"),
        check(module, "area", 2.5, expected="25e03ecf7c"),
        check(module, "circumference", 10, expected="f00b95695b"),
    ])

def problem_2():
    module = load("travel")
    return module and all([
        check(module, "trips", 1000, 450, expected="8291fe5714"),
        check(module, "trips", 900, 450, expected="2a05d3b7c7"),
        check(module, "trips", 0, 450, expected="272b954865"),
    ])

def problem_3():
    module = load("temperature")
    if not module:
        return False
    results = all([
        check(module, "to_fahrenheit", 25, expected="5086b8ba7a"),
        check(module, "to_celsius", 212, expected="890bb96bb0"),
        check(module, "to_celsius", -40, expected="591e6e7e28"),
    ])
    done = subprocess.run([sys.executable, "temperature.py"], cwd=HERE, capture_output=True, text=True)
    return say(len(done.stdout.splitlines()) >= 2, "As a program, it shows the examples: correct!",
               "As a program, it should show at least two lines.") and results

def problem_4():
    module = load("weather")
    if not module:
        return False
    results = all([
        check(module, "describe", 25, expected="be0c6e2e92"),
        check(module, "describe", -40, expected="0467613641"),
        check(module, "describe", 36.6, expected="a92211518e"),
    ])
    source = (HERE / "weather.py").read_text(encoding="utf-8")
    return say("temperature" in source and "9" not in source, "It uses your other file: correct!",
               "The calculation must stay only in temperature.py. Import it from there.") and results

def problem_5():
    module = load("cube")
    if not module:
        return False
    results = all([
        check(module, "volume", 3, expected="670671cd97", exact=True),
        check(module, "volume", 10, expected="4051017584", exact=True),
        check(module, "diagonal", 2, expected="23fad14861"),
    ])
    source = (HERE / "cube.py").read_text(encoding="utf-8")
    return say("import *" not in source, "There is no star: correct!", "The import still has a star.") and results

def problem_6():
    module = load("summary")
    return module and all([
        check(module, "summary", [3, 4, 23], expected="38ee9a28ba"),
        check(module, "summary", [1.5, 2.5], expected="99187ad1fc"),
        check(module, "summary", [], expected="dc937b5989"),
    ])

def problem_7():
    module = load("deadline")
    return module and all([
        check(module, "days_left", "2027-02-26", "2027-03-02", expected="b7acc7abf3"),
        check(module, "days_left", "2027-12-31", "2028-01-01", expected="b42a73dade"),
        check(module, "days_left", "2027-05-10", "2027-05-10", expected="272b954865"),
        check(module, "days_left", "2027-05-11", "2027-05-10", expected="272b954865"),
    ])

def problem_8():
    module = load("raffle")
    if not module:
        return False
    if not hasattr(module, "draw_winners"):
        return say(False, "", "raffle.py: there is no function draw_winners.")
    names = ["Rui", "Ana", "Lia", "Davi", "Helena"]
    draws = [module.draw_winners(names, 2, seed) for seed in range(50)]
    if not say(all(isinstance(draw, list) for draw in draws), "It returns a list: correct!", "It must return a list."):
        return False
    return all([
        say(all(len(set(draw)) == len(draw) == 2 and set(draw) <= set(names) for draw in draws),
            "Two different names, always from the list: correct!", "Some draws do not have two different names of the list."),
        say(all(draw == sorted(draw) for draw in draws), "In alphabetical order: correct!", "The names must be in alphabetical order."),
        say(draws == [module.draw_winners(names, 2, seed) for seed in range(50)],
            "The same seed gives the same names: correct!", "The same seed gave different names."),
        say(len({tuple(draw) for draw in draws}) > 1, "Another seed gives other names: correct!", "All the seeds give the same names."),
        say(names == ["Rui", "Ana", "Lia", "Davi", "Helena"], "The original list did not change: correct!", "The function changed the list."),
    ])

def problem_9():
    project = HERE / "colors"
    if not (project / "pyproject.toml").exists():
        return say(False, "", "There is no project in the folder colors, beside this file.")
    data = tomllib.loads((project / "pyproject.toml").read_text(encoding="utf-8"))
    needs = data.get("project", {}).get("dependencies", [])
    return all([
        say(any(need.startswith("rich") for need in needs), "The project asks for rich: correct!", "rich is not in the dependencies of the project."),
        say(len(needs) <= 1, "It asks for nothing else: correct!", "The project asks for more than rich."),
        say((project / "uv.lock").exists(), "It has a uv.lock: correct!", "There is no uv.lock. Which command creates it?"),
        say("rich" in (project / "main.py").read_text(encoding="utf-8") if (project / "main.py").exists() else False,
            "main.py uses rich: correct!", "main.py does not use rich yet."),
    ])

def problem_10():
    project = HERE / "colors"

    def git(*arguments):
        done = subprocess.run(["git", *arguments], cwd=project, capture_output=True, text=True, encoding="utf-8")
        return done.stdout.splitlines()

    if not (project / ".git").exists():
        return say(False, "", "The folder colors has no repository. Do Problem 9 first. If it is done, run git init there.")
    files, messages = git("ls-files"), git("log", "--format=%s")
    return all([
        say(len(messages) >= 2, "There are two commits or more: correct!", f"Commits in the history: {len(messages)}. You need at least 2."),
        say(all(len(message.split()) >= 3 for message in messages), "The messages say something: correct!",
            "There is a message with fewer than three words. Will you understand it next year?"),
        say({"pyproject.toml", "uv.lock", "main.py"} <= set(files), "The important files are in the history: correct!",
            "One of these is not in the history: main.py, pyproject.toml, uv.lock."),
        say(not any(file.startswith(".venv") for file in files), "The environment is not there: correct!", "The folder .venv should not be in the history."),
        say(not git("status", "--short"), "There is nothing left to commit: correct!", "There are changes that are not in a commit. Look at git status."),
    ])

PROBLEMS = [problem_1, problem_2, problem_3, problem_4, problem_5,
            problem_6, problem_7, problem_8, problem_9, problem_10]

def main():
    numbers = [int(text) for text in sys.argv[1:] if text.isdigit() and 1 <= int(text) <= len(PROBLEMS)]
    if sys.argv[1:] and not numbers:
        print("Use a number from 1 to 10, as in: uv run check.py 3")
        return
    solved = 0
    for number in numbers or range(1, len(PROBLEMS) + 1):
        print(f"Problem {number}")
        solved += bool(PROBLEMS[number - 1]())
    print(f"\nSolved: {solved} of {len(numbers or PROBLEMS)}")

if __name__ == "__main__":
    main()
