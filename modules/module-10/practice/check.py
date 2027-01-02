"""Verifies the short problems of Module 10.

uv run check.py       all the problems
uv run check.py 3     only the third one
"""

import contextlib
import hashlib
import importlib
import io
import json
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent

def load(name, *functions):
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
    for function in functions:
        if not hasattr(module, function):
            print(f"  {name}.py: there is no {function}.")
            return None
    return module

def say(condition, right, wrong):
    """Show one of the two sentences, and return the condition."""
    print(f"  {right + ': correct!' if condition else wrong}")
    return condition

def text_of(value):
    """Return the text that is compared. 10 and 10.0 are the same number, and a dictionary has no order."""
    if isinstance(value, dict):
        return "{" + ", ".join(sorted(f"{text_of(key)}: {text_of(item)}" for key, item in value.items())) + "}"
    if isinstance(value, tuple):
        return "(" + ", ".join(text_of(item) for item in value) + ")"
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return f"{value:.6f}"
    if isinstance(value, Path):
        return value.as_posix()
    return repr(value)

def check(case, function, *arguments, expected, **named):
    """Call a function and compare its result. Return whether it is right."""
    try:
        value = function(*arguments, **named)
    except Exception as error:
        print(f"  {case}: stopped with {type(error).__name__}: {error}")
        return False
    if hashlib.sha256(text_of(value).encode()).hexdigest()[:10] != expected:
        print(f"  {case}: not yet. Your value is {value!r}.")
        return False
    print(f"  {case}: correct!")
    return True

def refuses(case, function, *arguments, error_type):
    """Say whether the call raises an exception of this type, and not another one."""
    name = error_type.__name__
    try:
        value = function(*arguments)
    except error_type:
        print(f"  {case}: correct!")
        return True
    except Exception as error:
        print(f"  {case}: it should raise a {name}, and it raised a {type(error).__name__}: {error}")
        return False
    print(f"  {case}: it should raise a {name}, and it returned {value!r}.")
    return False

def write(folder, name, content):
    """Create a file for a test, and return its path."""
    file = folder / name
    if isinstance(content, bytes):
        file.write_bytes(content)
    else:
        file.write_text(content, encoding="utf-8")
    return file

def problem_1(folder):
    module = load("copies", "copy_place")
    return module and all([
        check("data/lots.csv", module.copy_place, Path("data/lots.csv"), expected="2390c66303"),
        check("a file without a folder", module.copy_place, Path("notes.txt"), expected="9740da29bb"),
        check("a name with two points", module.copy_place, Path("a/b/lots.2027.csv"), expected="b7af46515a"),
        say(not Path("data").exists() and not Path("backup").exists(), "It creates nothing",
            "The function created a folder. It should only return the path."),
    ])

def problem_2(folder):
    module = load("lines", "longest_line")
    return module and all([
        check("four lines", module.longest_line, write(folder, "a.txt", "Café\nCoffee\nQahwah\nTea\n"), expected="f512da69a0"),
        check("the last line has no end", module.longest_line, write(folder, "b.txt", "one\nthree"), expected="ee01dfd39b"),
        check("an accent", module.longest_line, write(folder, "c.txt", "éé\nabc\n"), expected="62d9e53962"),
        check("an empty file", module.longest_line, write(folder, "d.txt", ""), expected="6f49cdbd80"),
    ])

def problem_3(folder):
    module = load("notes", "add_note")
    if not module:
        return False
    file = folder / "2027" / "july" / "diary.txt"
    try:
        module.add_note(file, "  José arrived ")
        module.add_note(file, "Rain")
    except Exception as error:
        return say(False, "", f"add_note stopped with {type(error).__name__}: {error}")
    if not say(file.exists(), "It creates the folder and the file", "The file was not created."):
        return False
    lines = file.read_bytes().decode("utf-8", errors="replace").splitlines()
    return all([
        say(len(lines) == 2, "Two notes are two lines", f"After two notes, the file has {len(lines)} line(s)."),
        say(lines[0] == "José arrived", "The text is clean, and in UTF-8", f"The first line is {lines[0]!r}."),
    ])

def problem_4(folder):
    module = load("kinds", "kind_of")
    return module and all([
        check("a PNG", module.kind_of, write(folder, "a.png", b"\x89PNG\r\n\x1a\n123"), expected="1d98fff70f"),
        check("a PDF with another name", module.kind_of, write(folder, "b.txt", b"%PDF-1.7"), expected="d821b0059f"),
        check("a ZIP", module.kind_of, write(folder, "c.docx", b"PK\x03\x04abc"), expected="7ee9a8a78b"),
        check("a text that is called .png", module.kind_of, write(folder, "d.png", "only a text"), expected="551b29bdf8"),
        check("an empty file", module.kind_of, write(folder, "e.pdf", b""), expected="551b29bdf8"),
    ])

def problem_5(folder):
    module = load("sales", "bags_by_city")
    return module and all([
        check("sales.csv", module.bags_by_city, HERE / "sales.csv", expected="4a88a00d50"),
        check("columns in another order", module.bags_by_city,
              write(folder, "a.csv", 'bags,city,customer\n7,"Poços, MG",Ana\n3,"Poços, MG",Rui\n'), expected="161e19b54c"),
        check("only the names of the columns", module.bags_by_city, write(folder, "b.csv", "customer,city,bags\n"),
              expected="44136fa355"),
    ])

def problem_6(folder):
    module = load("preferences", "save_preferences", "load_preferences")
    if not module:
        return False
    file = folder / "preferences.json"
    usual = {"language": "en", "size": 12, "dark": False}
    results = [check("there is no file", module.load_preferences, file, expected="27baa768ab")]
    try:
        module.load_preferences(file)["size"] = 99
        results.append(say(module.load_preferences(file) == usual, "The usual values are protected",
                           "A change in the result changed the usual values too. Return a copy."))
        mine = {"language": "português", "size": 14, "dark": True}
        module.save_preferences(mine, file)
        results.append(say(json.loads(file.read_text(encoding="utf-8")) == mine, "The file is JSON", "The file has other values."))
        results.append(say(module.load_preferences(file) == mine, "What goes in comes out", "What was loaded is not what was saved."))
        write(folder, "preferences.json", '{"size": 20}')
        results.append(say(module.load_preferences(file) == {**usual, "size": 20}, "An absent preference has its usual value",
                           "With only the size in the file, the other two should have their usual values."))
    except Exception as error:
        return say(False, "", f"It stopped with {type(error).__name__}: {error}")
    return all(results)

def problem_7(folder):
    module = load("convert", "to_int")
    return module and all([
        check("' 42 '", module.to_int, " 42 ", expected="b58b7ef48a"),
        check("'4x'", module.to_int, "4x", expected="dc937b5989"),
        check("'' with the default 0", module.to_int, "", default=0, expected="272b954865"),
        check("'-7'", module.to_int, "-7", expected="b793e58e94"),
        refuses("a list is a bug, and the error appears", module.to_int, [7], error_type=TypeError),
    ])

def problem_8(folder):
    module = load("sensor", "average_of")
    return module and all([
        check("two good lines and two bad ones", module.average_of, write(folder, "a.txt", "20.5\nerror\n21.5\n\n"), expected="3cacd55047"),
        check("no good line", module.average_of, write(folder, "b.txt", "error\n"), expected="e2fd0b768f"),
        check("an empty file", module.average_of, write(folder, "c.txt", ""), expected="021190447a"),
        refuses("the absent file is a problem of who called", module.average_of, folder / "nothing.txt",
                error_type=FileNotFoundError),
    ])

def problem_9(folder):
    module = load("transfer", "transfer")
    if not module:
        return False
    accounts = {"Ana": 100, "Rui": 20}
    screen = io.StringIO()
    with contextlib.redirect_stdout(screen):
        try:
            module.transfer(accounts, "Ana", "Rui", 30)
            module.transfer(accounts, "Rui", "Ana", 50)
        except Exception as error:
            accounts = f"{type(error).__name__}: {error}"
    results = [say(accounts == {"Ana": 120, "Rui": 0}, "Two good transfers", f"After two transfers, there is {accounts}.")]
    for case, source, target, value, error_type in [
        ("the second account does not exist", "Ana", "Lia", 30, KeyError),
        ("the first account does not exist", "Lia", "Ana", 30, KeyError),
        ("there is not enough money", "Ana", "Rui", 101, ValueError),
        ("the value is negative", "Ana", "Rui", -5, ValueError),
        ("the value is zero", "Ana", "Rui", 0, ValueError),
    ]:
        accounts = {"Ana": 100, "Rui": 20}
        with contextlib.redirect_stdout(screen):
            try:
                module.transfer(accounts, source, target, value)
                raised = "nothing"
            except Exception as error:
                raised = type(error).__name__
        results.append(say(raised == error_type.__name__ and accounts == {"Ana": 100, "Rui": 20}, f"Refused, {case}",
                           f"{case}: it should raise a {error_type.__name__} and change nothing. "
                           f"It raised {raised}, and the accounts are {accounts}."))
    results.append(say(not screen.getvalue(), "Nothing on the screen", "The function shows something on the screen."))
    return all(results)

def problem_10(folder):
    module = load("recipes", "RecipeError", "load_recipe")
    if not module:
        return False
    error_type = module.RecipeError
    if not say(isinstance(error_type, type) and issubclass(error_type, Exception) and not issubclass(error_type, ValueError),
               "RecipeError is a type of exception", "RecipeError must be a class of the family Exception."):
        return False
    good = {"name": "Pão de queijo", "portions": 20}
    results = [say(load_or_none(module, write(folder, "good.json", json.dumps(good))) == good, "A good recipe",
                   "The dictionary of a good recipe did not come back.")]
    for name, text, case in [("bad.json", "{name}", "it is not JSON"), ("a.json", '{"name": "Cake"}', "there are no portions"),
                             ("b.json", '{"portions": 8}', "there is no name"), ("nothing.json", None, "there is no file")]:
        file = folder / name if text is None else write(folder, name, text)
        results.append(refuses(case, module.load_recipe, file, error_type=error_type))
        try:
            module.load_recipe(file)
        except Exception as error:
            results.append(say(name in str(error), "The message has the name of the file", f"The message should have {name}: {error}"))
    return all(results)

def load_or_none(module, file):
    """Return the recipe, or None if the function stops."""
    try:
        return module.load_recipe(file)
    except Exception:
        return None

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
        with TemporaryDirectory() as folder:
            solved += bool(PROBLEMS[number - 1](Path(folder)))
    print(f"\nSolved: {solved} of {len(numbers or PROBLEMS)}")

if __name__ == "__main__":
    main()
