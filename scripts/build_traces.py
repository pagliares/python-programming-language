"""Runs the programs of the trace simulator and records what happens at each line.

Usage:  python3 scripts/build_traces.py           writes simulators/traces.js
        python3 scripts/build_traces.py --check   only verifies that it is up to date

The steps come from Python itself, so the simulator cannot disagree with it.
Programs may use only assignments, if/elif/else, while, for, break, continue and calls whose
result is lost. PROGRAMS has one group for each section of the book, and the list of a simulator
shows only the programs of its group.
"""
import ast
import json
import sys
from itertools import count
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
}, "while": {
    "dry": ("Drying until 12%", """\
moisture = 20
days = 0
while moisture > 12:
    moisture -= 3
    days += 1
is_dry = moisture <= 12
"""),
    "filling": ("Filling a small truck", """\
load_kg = 0
bags = 0
while load_kg + 60 <= 200:
    load_kg += 60
    bags += 1
free_kg = 200 - load_kg
"""),
    "countdown": ("Counting down", """\
n = 3
total = 0
while n > 0:
    total += n
    n -= 1
is_over = n == 0
"""),
    "digits": ("How many digits?", """\
n = 472
digits = 0
while n > 0:
    n = n // 10
    digits += 1
is_long = digits > 5
"""),
    "speeds": ("Slower at the end", """\
moisture = 20
days = 0
while moisture > 12:
    if moisture > 16:
        moisture -= 4
    else:
        moisture -= 2
    days += 1
"""),
    "already_dry": ("A lot that is already dry", """\
moisture = 11
days = 0
while moisture > 12:
    moisture -= 3
    days += 1
can_store = days == 0
"""),
}, "for": {
    "labels": ("Three bags", """\
used_kg = 0
for bag in range(1, 4):
    used_kg += 60
    left_kg = 200 - used_kg
label = "Done"
"""),
    "steps": ("In steps of 3", """\
double = 0
for n in range(2, 11, 3):
    double = n * 2
total = n + double
"""),
    "down": ("Going down", """\
left = 10
for n in range(3, 0, -1):
    left -= n
is_empty = left == 0
"""),
    "from_zero": ("Only one number", """\
count = 0
for n in range(4):
    count += 1
is_equal = n == count
"""),
    "empty": ("A range without values", """\
count = 0
for n in range(5, 1):
    count += 1
label = "Count: " + str(count)
"""),
    "changed": ("Changing the name of the loop", """\
total = 0
for n in range(1, 4):
    total += n
    n = 100
is_large = total > 100
"""),
}, "patterns": {
    "order_search": ("Bags and boxes for 340 kg", """\
order_kg = 340
found = False
for bags in range(order_kg // 60 + 1):
    left_kg = order_kg - bags * 60
    if left_kg % 25 == 0:
        found = True
        break
boxes = left_kg // 25
"""),
    "weekly_total": ("The total of four days", """\
total_kg = 0
for day in range(1, 5):
    total_kg += day * 100
average_kg = total_kg / 4
"""),
    "forgets": ("A total that forgets", """\
for day in range(1, 4):
    total_kg = 0
    total_kg += day * 100
is_right = total_kg == 600
"""),
    "multiples": ("Counting with a condition", """\
count = 0
for n in range(2, 7):
    if n % 3 == 0:
        count += 1
has_any = count > 0
"""),
    "record": ("The largest value", """\
largest = 0
for n in range(1, 5):
    value = n * (5 - n)
    if value > largest:
        largest = value
"""),
    "divisor": ("Looking for a divisor of 15", """\
found = False
for n in range(2, 15):
    if 15 % n == 0:
        found = True
        break
other = 15 // n
"""),
}, "nested": {
    "yard": ("Two rows with three places", """\
yard_kg = 0
for row in range(1, 3):
    row_kg = 0
    for place in range(1, 4):
        row_kg += place * 10
    yard_kg += row_kg
"""),
    "pairs": ("Pairs of numbers", """\
total = 0
for a in range(1, 3):
    for b in range(2):
        total += a
is_six = total == 6
"""),
    "stairs": ("A staircase", """\
stars = 0
for row in range(1, 4):
    for place in range(row):
        stars += 1
"""),
    "two_counters": ("Two counters", """\
total = 0
for a in range(1, 4):
    count = 0
    for b in range(2):
        count += 1
    total += count
"""),
    "inner_break": ("Leaving the inner loop", """\
count = 0
for a in range(1, 3):
    for b in range(1, 4):
        if b > a:
            break
        count += 1
"""),
}, "text": {
    "no_hyphens": ("Without the hyphens", """\
code = "SC-27"
plain = ""
for character in code:
    if character != "-":
        plain += character
length = len(plain)
"""),
    "swap_letter": ("Exchanging one letter", """\
code = "SC-27-V"
letter = code[6]
year = code[3:5]
code = code[:6] + "N"
last = code[-1]
is_natural = last == "N"
"""),
    "slices": ("Slices of a word", """\
word = "harvest"
start = word[:3]
middle = word[2:5]
end = word[-2:]
size = len(middle)
both = start + end
"""),
    "backwards": ("Backwards", """\
word = "bag"
result = ""
for letter in word:
    result = letter + result
is_same = result == word
"""),
    "position": ("Where is the hyphen?", """\
code = "SC-7"
position = -1
for i in range(len(code)):
    if code[i] == "-":
        position = i
        break
number = code[position + 1:]
"""),
    "digits_only": ("Only the digits", """\
code = "N-08"
digits = ""
for character in code:
    if character in "0123456789":
        digits += character
number = int(digits)
"""),
}, "methods": {
    "clean_code": ("Repairing a code", """\
typed = " sc-27-n-147 "
code = typed.strip()
code = code.upper()
number = code[8:]
number = number.zfill(4)
code = code[:8] + number
"""),
    "first_name": ("The first name", """\
producer = "Ana Prado"
space = producer.find(" ")
first = producer[:space]
last = producer[space + 1:]
label = last.upper() + ", " + first
"""),
    "lost": ("A lost result", """\
code = " n-8 "
code.strip()
length = len(code)
code = code.strip()
length = len(code)
code = code.replace("-", "")
"""),
    "not_found": ("The trap of -1", """\
producer = "Helena"
space = producer.find(" ")
first = producer[:space]
is_right = first == "Helena"
"""),
    "comma": ("A decimal with a comma", """\
typed = "1.250,5"
text = typed.replace(".", "")
text = text.replace(",", ".")
weight_kg = float(text)
label = f"{weight_kg:.2f} kg"
"""),
    "formats": ("Zeros and spaces", """\
number = 32
code = f"{number:04}"
row = f"{number:>5}"
is_text = code == "0032"
is_long = len(row) > len(code)
"""),
}, "unicode": {
    "my_int": ("From a text to a number", """\
value = 0
for character in "307":
    digit = ord(character) - ord("0")
    value = value * 10 + digit
"""),
    "next_letter": ("Three letters ahead", """\
letter = "B"
number = ord(letter)
number += 3
letter = chr(number)
is_uppercase = letter < "a"
"""),
    "alphabet": ("A piece of the alphabet", """\
letters = ""
for n in range(ord("A"), ord("D")):
    letters += chr(n)
size = len(letters)
"""),
    "go_round": ("After Z comes A", """\
position = ord("Z") - ord("A")
position = position + 1
position = position % 26
letter = chr(ord("A") + position)
"""),
    "bytes": ("Characters and bytes", """\
word = "São"
characters = len(word)
size = len(word.encode("utf-8"))
extra = size - characters
"""),
}, "debug": {
    "count_bug": ("Counting the digits", """\
count = 0
for character in "A12":
    if character.isdigit():
        count = 1
is_right = count == 2
"""),
    "first_hyphen": ("The number of the lot", """\
code = "SC-27-08"
position = code.find("-")
number = code[position + 1:]
is_right = number == "08"
"""),
    "zeros": ("Without the zeros at the left", """\
number = "0080"
while number[0] == "0":
    number = number[1:]
is_right = number == "80"
"""),
    "last_missing": ("Joining the letters", """\
word = "bag"
result = ""
for i in range(len(word) - 1):
    result += word[i]
is_right = result == "bag"
"""),
    "all_digits": ("Are there only digits?", """\
answer = True
for character in "2A7":
    answer = character.isdigit()
is_right = answer == False
"""),
}}

MAX_STEPS = 100  # a program that needs more is too long to follow, or never ends


def trace(code):
    """Returns the steps in the order Python runs them, with all names and their values.

    An assignment has the name assigned. An if or elif has its test and the answer.
    The line of a loop has one step for each iteration and one more when the loop ends:
    a while has its test, and a for has the name that receives the value. "last" is the
    last line of the block. A break or continue has the line of its loop. A call whose result
    nobody keeps has the result in "lost".
    """
    names, steps, loops = {}, [], []

    class Jump(Exception):
        """A break or a continue on its way to the loop."""

    def record(node, **what):
        if len(steps) == MAX_STEPS:
            sys.exit(f"This program has more than {MAX_STEPS} steps:\n{code}")
        steps.append({
            "line": node.lineno,
            **what,
            "names": {n: repr(v) for n, v in names.items() if n != "__builtins__"},
        })

    def evaluate(expression):
        return eval(compile(ast.Expression(expression), "<trace>", "eval"), names)

    def run_block(loop):
        """Runs one iteration. Returns whether a break ended the loop."""
        loops.append(loop.lineno)
        try:
            run(loop.body)
        except Jump as jump:
            return jump.args[0] == "break"
        finally:
            loops.pop()
        return False

    def run_while(loop):
        for iteration in count(1):
            answer = bool(evaluate(loop.test))
            record(loop, test=ast.get_source_segment(code, loop.test), value=repr(answer),
                   iteration=iteration, last=loop.end_lineno)
            if not answer or run_block(loop):
                return

    def run_for(loop):
        iteration = 0
        for iteration, names[loop.target.id] in enumerate(evaluate(loop.iter), 1):
            record(loop, name=loop.target.id, iteration=iteration, last=loop.end_lineno)
            if run_block(loop):
                return
        record(loop, over=loop.target.id, iteration=iteration + 1, last=loop.end_lineno)

    def run(statements):
        for statement in statements:
            if isinstance(statement, ast.If):
                answer = bool(evaluate(statement.test))
                record(statement, test=ast.get_source_segment(code, statement.test), value=repr(answer))
                run(statement.body if answer else statement.orelse)
            elif isinstance(statement, ast.While) and not statement.orelse:
                run_while(statement)
            elif isinstance(statement, ast.For) and not statement.orelse:
                run_for(statement)
            elif isinstance(statement, (ast.Break, ast.Continue)):
                jump = "break" if isinstance(statement, ast.Break) else "continue"
                record(statement, jump=jump, loop=loops[-1])
                raise Jump(jump)
            elif isinstance(statement, ast.Expr) and isinstance(statement.value, ast.Call):
                record(statement, lost=repr(evaluate(statement.value)))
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
