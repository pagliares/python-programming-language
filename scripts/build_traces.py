"""Runs the programs of the trace simulator and records the names after each line.

Usage:  python3 scripts/build_traces.py           writes simulators/traces.js
        python3 scripts/build_traces.py --check   only verifies that it is up to date

The steps come from Python itself, so the simulator cannot disagree with it.
Programs may use only assignments and expressions that run from top to bottom.
"""
import ast
import json
import sys
from pathlib import Path

TARGET = Path(__file__).resolve().parent.parent / "simulators" / "traces.js"

PROGRAMS = {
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
}


def trace(code):
    """Returns one step per statement: line, name assigned, and all names with their values."""
    names, steps = {}, []
    for statement in ast.parse(code).body:
        target = statement.target if isinstance(statement, ast.AugAssign) else statement.targets[0]
        exec(compile(ast.Module([statement], []), "<trace>", "exec"), names)
        steps.append({
            "line": statement.lineno,
            "name": target.id,
            "names": {n: repr(v) for n, v in names.items() if n != "__builtins__"},
        })
    return steps


def build():
    data = {key: {"title": title, "code": code.splitlines(), "steps": trace(code)}
            for key, (title, code) in PROGRAMS.items()}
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
