"""Runs the programs of the trace simulator and records what happens at each line.

Usage:  python3 scripts/build_traces.py           writes simulators/traces.js
        python3 scripts/build_traces.py --check   only verifies that it is up to date

The steps come from Python itself, so the simulator cannot disagree with it.
Programs may use only assignments and if/elif/else. PROGRAMS has one group for each
section of the book, and the list of a simulator shows only the programs of its group.
"""
import ast
import json
import sys
from pathlib import Path

TARGET = Path(__file__).resolve().parent.parent / "simulators" / "traces.js"

PROGRAMS = {"names": {
    "delivery": ("A delivery", """\
weight_kg = 600
price_per_bag = 1850
bags = weight_kg / 60
total_value = bags * price_per_bag
weight_kg = 1200
"""),
    "stock": ("The stock of a day", """\
stock_kg = 5000
delivery_kg = 750
stock_kg = stock_kg + delivery_kg
delivery_kg = 250
stock_kg += delivery_kg
bags = stock_kg // 60
"""),
    "exchange": ("Two scales", """\
scale_1 = 750
scale_2 = 900
saved = scale_1
scale_1 = scale_2
scale_2 = saved
total = scale_1 + scale_2
"""),
    "texts": ("Numbers and texts", """\
code = "7"
lot = "SC-" + code
code = code * 2
number = int(code)
number = number + 1
half = number / 2
"""),
    "loading": ("Loading a truck", """\
weight_kg = 1000
full_bags = weight_kg // 60
left_kg = weight_kg % 60
weight_kg = full_bags * 60
full_bags -= 1
check = weight_kg + left_kg
"""),
}, "decisions": {
    "grading": ("The class of a lot", """\
score = 86.5
if score >= 90:
    grade = "Outstanding"
elif score >= 85:
    grade = "Excellent"
elif score >= 80:
    grade = "Specialty"
else:
    grade = "Commercial"
label = "Lot 7: " + grade
"""),
    "truck": ("One trip or two", """\
weight_kg = 1000
limit_kg = 900
if weight_kg <= limit_kg:
    trips = 1
    left_kg = 0
else:
    trips = 2
    left_kg = weight_kg - limit_kg
is_done = left_kg == 0
"""),
    "drying": ("Drying time", """\
moisture = 13.5
days = 0
if moisture > 12:
    days += 4
if moisture > 13:
    days += 2
if moisture > 14:
    days += 3
can_store = days == 0
"""),
    "sale": ("A price that changes", """\
bags = 20
price = 100
if bags >= 20:
    price -= 10
elif price >= 90:
    price -= 5
total = bags * price
"""),
    "nested": ("Score and moisture", """\
score = 82
moisture = 11.5
if score >= 80:
    if moisture > 12:
        place = "drying yard"
    else:
        place = "store A"
else:
    place = "store B"
is_special = place != "store B"
"""),
}, "order": {
    "order": ("A discount in the wrong order", """\
bags = 80
if bags >= 10:
    discount = 2
elif bags >= 50:
    discount = 10
else:
    discount = 0
label = str(discount) + "%"
"""),
}}


def trace(code):
    """Returns the steps in the order Python runs them, with all names and their values.

    An assignment has the name assigned. An if or elif has its test and the answer.
    """
    names, steps = {}, []

    def record(node, **what):
        steps.append({
            "line": node.lineno,
            **what,
            "names": {n: repr(v) for n, v in names.items() if n != "__builtins__"},
        })

    def run(statements):
        for statement in statements:
            if isinstance(statement, ast.If):
                answer = bool(eval(compile(ast.Expression(statement.test), "<trace>", "eval"), names))
                record(statement, test=ast.get_source_segment(code, statement.test), value=repr(answer))
                run(statement.body if answer else statement.orelse)
            elif isinstance(statement, (ast.Assign, ast.AugAssign)):
                target = statement.target if isinstance(statement, ast.AugAssign) else statement.targets[0]
                exec(compile(ast.Module([statement], []), "<trace>", "exec"), names)
                record(statement, name=target.id)
            else:
                sys.exit(f"The simulator does not support line {statement.lineno}: {ast.unparse(statement)}")

    run(ast.parse(code).body)
    return steps


def build():
    data = {key: {"group": group, "title": title, "code": code.splitlines(), "steps": trace(code)}
            for group, programs in PROGRAMS.items()
            for key, (title, code) in programs.items()}
    return ("// Created by scripts/build_traces.py. Do not edit.\n"
            f"window.TRACES = {json.dumps(data, indent=1)};\n")


if __name__ == "__main__":
    if sys.argv[1:] == ["--check"]:
        if TARGET.read_text(encoding="utf-8") != build():
            sys.exit("simulators/traces.js is out of date. Run: python3 scripts/build_traces.py")
        print("simulators/traces.js is up to date")
    else:
        TARGET.write_text(build(), encoding="utf-8")
        print("Created", TARGET.name)
