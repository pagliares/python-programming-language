"""Runs the programs of the trace simulator and records what happens at each line.

Usage:  python3 scripts/build_traces.py           writes simulators/traces.js
        python3 scripts/build_traces.py --check   only verifies that it is up to date

The steps come from Python itself, so the simulator cannot disagree with it.
Programs may use only assignments, if/elif/else, while, for, break, continue, calls whose result
is lost, functions, "import module", "from module import name", and instructions that change a list, a dictionary or a
set, such as lots.append(60), lots[0] = 60 and del lots[0], and try, with except, else and finally, and raise. A set may have only small whole numbers:
with texts, the order on the screen would be different each time. A name may receive a function of
the program, but not a lambda. PROGRAMS has one group for each section of the book, and the list of a
simulator shows only the programs of its group.
"""
import ast
import inspect
import json
import sys
from itertools import count
from pathlib import Path, PurePath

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
}, "parameters": {
    "usual_price": ("The usual price", """\
def value(weight_kg, price=1800):
    bags = weight_kg // 60
    return bags * price

usual = value(600)
special = value(120, 2000)
total = usual + special
"""),
    "by_name": ("Position or name?", """\
def difference(a, b):
    return a - b

x = difference(9, 4)
y = difference(b=9, a=4)
z = difference(x, y)
"""),
    "old_default": ("When does the default receive its value?", """\
size = 60
def to_kg(bags, bag_kg=size):
    return bags * bag_kg

size = 50
first = to_kg(2)
second = to_kg(2, size)
"""),
    "two_exits": ("Two exits", """\
def freight(weight_kg, limit_kg=1000):
    if weight_kg > limit_kg:
        return 50
    return 20

small = freight(400)
large = freight(400, limit_kg=300)
total = small + large
"""),
    "no_return": ("Where is the result?", """\
def add_fee(price):
    price += 20

total = 100
result = add_fee(total)
is_lost = result is None
"""),
}, "scope": {
    "same_name": ("Two names called total", """\
def discount(price):
    total = price - 10
    return total

total = 100
other = discount(50)
total = total + other
"""),
    "reads": ("A name from outside", """\
KG_PER_BAG = 60

def to_kg(bags):
    kg = bags * KG_PER_BAG
    return kg

kg = 5
load = to_kg(kg)
is_same = kg == load
"""),
    "crossed": ("Crossed names", """\
def half(b):
    a = b // 2
    return a

a = 20
b = half(a)
a = half(b)
"""),
    "forgets_calls": ("Does it remember?", """\
def count_one(bags):
    count = 0
    count += bags
    return count

count = count_one(3)
count = count_one(4)
is_seven = count == 7
"""),
    "lost_change": ("The change that nobody sees", """\
def receive(stock):
    stock += 100
    return stock

stock = 500
receive(stock)
stock = receive(stock)
"""),
}, "helpers": {
    "chain": ("A function that calls another", """\
def to_bags(weight_kg):
    return weight_kg // 60

def value(weight_kg, price):
    bags = to_bags(weight_kg)
    return bags * price

total = value(300, 1000)
"""),
    "inside_out": ("From the inside to the outside", """\
def double(n):
    return n * 2

def add_one(n):
    return n + 1

a = double(add_one(3))
b = add_one(double(3))
"""),
    "yes_or_no": ("A function that decides", """\
def is_valid(score):
    return 0 <= score <= 100

def grade(score):
    if not is_valid(score):
        return "?"
    if score >= 80:
        return "Specialty"
    return "Commercial"

first = grade(82)
second = grade(820)
"""),
    "in_a_loop": ("One call for each iteration", """\
def fee(bags):
    if bags >= 3:
        return 0
    return 10

total = 0
for bags in range(2, 5):
    total += fee(bags)
"""),
}, "recursion": {
    "halvings": ("How many halves?", """\
def halvings(weight_g):
    if weight_g <= 300:
        return 0
    rest = halvings(weight_g // 2)
    return 1 + rest

times = halvings(1200)
"""),
    "factorial": ("The factorial", """\
def factorial(n):
    if n == 0:
        return 1
    smaller = factorial(n - 1)
    return n * smaller

result = factorial(3)
"""),
    "reverse": ("The end comes first", """\
def reverse(text):
    if text == "":
        return ""
    rest = reverse(text[1:])
    return rest + text[0]

word = reverse("bag")
"""),
    "digits_total": ("The sum of the digits", """\
def digit_sum(n):
    if n < 10:
        return n
    rest = digit_sum(n // 10)
    return rest + n % 10

total = digit_sum(472)
"""),
    "portions": ("Two calls", """\
def portions(weight_g):
    if weight_g <= 300:
        return 1
    half = weight_g // 2
    left = portions(half)
    right = portions(half)
    return left + right

total = portions(600)
"""),
}, "lists": {
    "day": ("The deliveries of a day", """\
weights = [600, 480]
weights.append(720)
first = weights[0]
weights[0] = 610
size = len(weights)
total = sum(weights)
"""),
    "both_ends": ("In and out", """\
queue = ["Ana", "Rui"]
queue.append("Lia")
served = queue.pop(0)
queue.insert(1, "Davi")
last = queue[-1]
size = len(queue)
"""),
    "list_slices": ("Slices of a list", """\
scores = [82, 79, 91, 86]
start = scores[:2]
end = scores[2:]
scores = end + start
size = len(scores[1:3])
"""),
    "filter": ("Only the large ones", """\
weights = [60, 45, 58]
large = []
for kg in weights:
    if kg > 50:
        large.append(kg)
count = len(large)
"""),
    "parts": ("Cut and join", """\
code = "SC-27-N"
parts = code.split("-")
year = parts[1]
parts[2] = "W"
code = "/".join(parts)
"""),
}, "sorting": {
    "two_ways": ("A new list, or the same one", """\
scores = [86, 79, 91]
ranking = sorted(scores)
best = ranking[-1]
scores.sort(reverse=True)
worst = scores[-1]
"""),
    "lost_list": ("The list that disappeared", """\
scores = [86, 79, 91]
ordered = sorted(scores)
scores = scores.sort()
is_lost = scores is None
"""),
    "as_texts": ("Numbers that are texts", """\
typed = "9 10 8"
parts = typed.split()
parts.sort()
first = parts[0]
is_right = int(first) == 8
"""),
    "pairs_of": ("Pairs in order", """\
lots = [(86, "B"), (91, "A"), (86, "A")]
lots.sort()
best = lots[-1]
score = best[0]
code = best[1]
"""),
    "champion": ("The first after sorting", """\
words = ["harvest", "bag", "lot"]
words.sort(key=len)
shortest = words[0]
words.sort()
first = words[0]
is_same = first == shortest
"""),
}, "aliasing": {
    "two_names": ("Two names, one list", """\
morning = [600, 480]
day = morning
day.append(720)
size = len(morning)
day = [100]
is_same = day is morning
"""),
    "a_copy": ("A copy", """\
morning = [600, 480]
day = morning.copy()
day.append(720)
morning[0] = 0
is_same = day is morning
"""),
    "in_function": ("A list as an argument", """\
def receive(weights, kg):
    weights.append(kg)
    kg = 0

day = [600]
bag = 60
receive(day, bag)
receive(day, bag)
"""),
    "new_or_same": ("Change, or create?", """\
a = [1, 2]
b = a
a += [3]
a = a + [4]
a.append(5)
size = len(b)
"""),
    "old_list": ("The default that remembers", """\
def register(kg, weights=[]):
    weights.append(kg)
    return weights

monday = register(600)
tuesday = register(480)
other = register(60, [])
"""),
}, "tables": {
    "yard_places": ("Two rows of the yard", """\
yard = [[0, 0], [0, 0]]
yard[0][1] = 60
row = yard[1]
row[0] = 45
yard.append([30, 30])
size = len(yard)
"""),
    "row_totals": ("The total of each row", """\
yard = [[10, 20], [30, 40]]
totals = []
for row in yard:
    totals.append(sum(row))
last = yard[-1][-1]
"""),
    "same_row": ("The row that appears twice", """\
row = [0, 0]
yard = [row, row]
yard[0][0] = 60
yard[1] = [0, 0]
yard[0][1] = 45
"""),
    "times": ("Three rows, or only one?", """\
yard = [[0] * 2] * 3
yard[0][1] = 60
is_right = yard[2][1] == 0
"""),
    "outer_copy": ("A copy of the outer list", """\
plan = [[1, 2], [3, 4]]
other = plan.copy()
other.append([5, 6])
other[0][0] = 9
other[1] = [0, 0]
"""),
}, "lookup": {
    "stock_book": ("The stock of a store", """\
stock = {"N": 5}
stock["W"] = 2
stock["N"] += 1
bags = stock["N"]
del stock["W"]
size = len(stock)
"""),
    "counting": ("How many of each?", """\
counts = {}
for letter in "aba":
    old = counts.get(letter, 0)
    counts[letter] = old + 1
total = sum(counts.values())
"""),
    "get_or_not": ("With and without get", """\
prices = {"N": 20}
first = prices.get("W")
second = prices.get("W", 0)
is_there = "W" in prices
prices["W"] = 15
third = prices.get("W", 0)
"""),
    "through_keys": ("What does the loop give?", """\
stock = {"N": 5, "W": 2}
total = 0
for kind in stock:
    total += stock[kind]
is_there = 5 in stock
"""),
    "first_place": ("Only the first time", """\
word = "noon"
places = {}
for i in range(len(word)):
    if word[i] not in places:
        places[word[i]] = i
size = len(places)
"""),
}, "grouping": {
    "by_length": ("Words by length", """\
groups = {}
for word in ["bag", "lot", "yard"]:
    size = len(word)
    if size not in groups:
        groups[size] = []
    groups[size].append(word)
"""),
    "group_total": ("A total for each name", """\
lots = [("A", 6), ("B", 3), ("A", 1)]
totals = {}
for lot in lots:
    name = lot[0]
    old = totals.get(name, 0)
    totals[name] = old + lot[1]
"""),
    "group_forgets": ("The group that forgets", """\
groups = {}
for n in [1, 2, 3]:
    rest = n % 2
    groups[rest] = []
    groups[rest].append(n)
is_right = groups[1] == [1, 3]
"""),
    "one_for_all": ("One list for all", """\
empty = []
groups = {"N": empty, "W": empty}
groups["N"].append(7)
groups["W"] = []
groups["W"].append(8)
size = len(empty)
"""),
    "inverted": ("From the lot to the name, and back", """\
owner = {7: "Ana", 8: "Rui", 9: "Ana"}
lots = {}
for number in owner:
    name = owner[number]
    if name not in lots:
        lots[name] = []
    lots[name].append(number)
"""),
}, "records": {
    "one_record": ("A record inside a dictionary", """\
lot = {"kg": 60, "score": 86}
harvest = {7: lot}
harvest[7]["kg"] = 75
weight_kg = lot["kg"]
lot = {"kg": 30, "score": 91}
harvest[8] = lot
size = len(harvest)
"""),
    "lists_inside": ("Lists inside a dictionary", """\
weights = {"Ana": [60, 30]}
weights["Ana"].append(15)
last = weights["Ana"][-1]
weights["Rui"] = []
size = len(weights["Ana"])
"""),
    "record_loop": ("A loop that changes the records", """\
lots = [{"kg": 60}, {"kg": 45}]
total = 0
for lot in lots:
    lot["kg"] -= 5
    total += lot["kg"]
"""),
    "record_copy": ("A copy of the outer dictionary", """\
harvest = {7: {"kg": 60}}
other = harvest.copy()
other[7]["kg"] = 75
other[8] = {"kg": 20}
size = len(harvest)
"""),
}, "sets": {
    "two_days": ("Two days", """\
monday = {1, 2, 3}
tuesday = {3, 4}
both = monday & tuesday
all_lots = monday | tuesday
only_monday = monday - tuesday
only_one = monday ^ tuesday
"""),
    "no_repeats": ("Without repetitions", """\
codes = [5, 3, 5, 3, 5]
unique = set(codes)
size = len(unique)
has_repeats = size < len(codes)
ordered = sorted(unique)
"""),
    "in_out": ("Put, and put again", """\
ready = set()
ready.add(4)
ready.add(4)
ready.add(2)
ready.discard(9)
size = len(ready)
"""),
    "first_repeated": ("The first that repeats", """\
seen = set()
found = None
for n in [2, 5, 2, 7]:
    if n in seen:
        found = n
        break
    seen.add(n)
"""),
    "needed": ("Is anything missing?", """\
needed = {1, 2, 3}
done = {1, 3, 6}
missing = needed - done
is_ready = needed <= done
done |= missing
is_ready = needed <= done
"""),
}, "comprehensions": {
    "one_line": ("The same list, twice", """\
weights = [600, 45, 480]
bags = []
for kg in weights:
    if kg >= 60:
        bags.append(kg // 60)
same = [kg // 60 for kg in weights if kg >= 60]
is_same = bags == same
"""),
    "numbered": ("The places of a letter", """\
places = []
for i, letter in enumerate("NWN"):
    if letter == "N":
        places.append(i)
last = places[-1]
"""),
    "side_by_side": ("Two lists, side by side", """\
names = ["Ana", "Rui", "Lia"]
bags = [5, 2]
total = 0
for name, n in zip(names, bags):
    total += n
stock = dict(zip(names, bags))
"""),
    "choose_or_transform": ("Choose, or transform?", """\
scores = [78, 91, 86]
good = [s for s in scores if s >= 80]
answers = [s >= 80 for s in scores]
limited = [s if s < 90 else 90 for s in scores]
size = len(good)
"""),
    "three_brackets": ("A list, a dictionary and a set", """\
words = ["bag", "yard", "lot"]
first = [w[0] for w in words]
sizes = {w: len(w) for w in words}
different = {len(w) for w in words}
short = [w for w in sizes if sizes[w] == 3]
"""),
}, "stars": {
    "collect": ("Any number of weights", """\
def total_kg(*weights):
    total = 0
    for kg in weights:
        total += kg
    return total

day = total_kg(60, 45)
morning = [30, 30, 20]
other = total_kg(*morning)
"""),
    "first_and_rest": ("The best, and the others", """\
ranking = [91, 86, 83, 78]
best, *others = ranking
first, *middle, last = ranking
size = len(middle)
only, *nothing = [60]
"""),
    "one_or_many": ("One, or many?", """\
def count(*items):
    return len(items)

lots = [7, 8, 9]
a = count(lots)
b = count(*lots)
c = count(*lots, 10)
"""),
    "free_names": ("Names that the function does not know", """\
def record(code, **fields):
    fields["code"] = code
    return fields

lot = record("N-7", kg=60)
other = record("W-2", kg=45, score=80)
"""),
    "last_wins": ("The last one wins", """\
usual = {"fee": 2, "bag": 60}
special = {"fee": 3}
rules = {**usual, **special}
contrary = {**special, **usual}
fee = usual["fee"]
"""),
}, "functions": {
    "apply": ("Twice", """\
def double(n):
    return n * 2

def twice(action, n):
    first = action(n)
    return action(first)

result = twice(double, 5)
"""),
    "a_name": ("Another name for a function", """\
def to_bags(kg):
    return kg // 60

convert = to_bags
bags = convert(180)
other = to_bags(120)
is_same = convert is to_bags
"""),
    "exchange_function": ("The name that changes its function", """\
def double(n):
    return n * 2

def add_ten(n):
    return n + 10

step = double
a = step(5)
step = add_ten
b = step(a)
"""),
    "last_digit": ("In the order of the last digit", """\
numbers = [32, 11, 23]
by_last = sorted(numbers, key=lambda n: n % 10)
largest = max(numbers, key=lambda n: n % 10)
down = sorted(numbers, key=lambda n: -n)
first = down[0]
"""),
    "key_calls": ("Who calls the key?", """\
def size_of(word):
    return len(word)

words = ["yard", "lot"]
f = size_of
ordered = sorted(words, key=f)
"""),
}, "collections": {
    "gate": ("The trucks at the gate", """\
from collections import deque
queue = deque([7, 8])
queue.append(9)
first = queue.popleft()
queue.appendleft(5)
size = len(queue)
"""),
    "counter": ("The letters of a word", """\
from collections import Counter
counts = Counter("noon")
absent = counts["x"]
counts["o"] += 1
best = counts.most_common(1)
total = counts.total()
"""),
    "window": ("Only the last two", """\
from collections import deque
last = deque(maxlen=2)
for n in [14, 13, 11]:
    last.append(n)
average = sum(last) / len(last)
"""),
    "two_mornings": ("Two mornings", """\
from collections import Counter
monday = Counter({"N": 2, "W": 1})
tuesday = Counter({"W": 3})
both = monday + tuesday
best = both.most_common()[0]
"""),
    "around": ("Around the table", """\
from collections import deque
circle = deque(["Ana", "Rui", "Lia"])
for turn in range(2):
    name = circle.popleft()
    circle.append(name)
next_one = circle[0]
"""),
}, "imports": {
    "import_forms": ("Two ways to the same function", """\
import math
from math import sqrt
a = math.sqrt(25)
b = sqrt(16)
sqrt = 7
c = math.sqrt(36)
"""),
    "replaced_pow": ("The same line, two results", """\
a = pow(2, 3)
from math import pow
b = pow(2, 3)
is_equal = a == b
text = str(a) + " " + str(b)
"""),
    "module_alias": ("A module with a short name", """\
import math as m
full = m.floor(1000 / 60)
all_bags = m.ceil(1000 / 60)
left_kg = 1000 - full * 60
needs_box = all_bags > full
"""),
    "name_twice": ("The same name twice", """\
from math import ceil
trips = ceil(10 / 4)
ceil = trips + 1
total = trips * ceil
"""),
}, "library": {
    "extreme": ("One different value", """\
from statistics import mean, median
scores = [80, 82, 84]
a = mean(scores)
scores.append(98)
b = mean(scores)
c = median(scores)
"""),
    "days": ("How many days?", """\
from datetime import date
days = (date(2027, 3, 2) - date(2027, 2, 26)).days
back = (date(2027, 2, 26) - date(2027, 3, 2)).days
place = date(2027, 2, 26).weekday()
is_before = date(2027, 2, 26) < date(2027, 3, 2)
"""),
    "rounding": ("Up, down and nearest", """\
from math import ceil, floor
bags = 1190 / 100
a = ceil(bags)
b = floor(bags)
c = round(bags)
d = floor(-2.5)
"""),
    "modes": ("The most common", """\
from statistics import mode, multimode
classes = ["N", "W", "N"]
a = mode(classes)
classes.append("W")
b = mode(classes)
c = multimode(classes)
"""),
}, "paths": {
    "parts": ("The parts of a path", """\
from pathlib import Path
file = Path("data") / "lots.csv"
name = file.name
base = file.stem
folder = file.parent
copy = file.with_suffix(".txt")
"""),
    "join": ("What is joined?", """\
from pathlib import Path
home = Path("coffee")
report = home / "2027" / "july.txt"
ending = report.suffix
year = report.parent.name
is_same = report == Path("coffee/2027/july.txt")
"""),
    "lines": ("What is in a line?", """\
text = "N-7\\nW-2\\n"
pieces = text.split("\\n")
lines = text.splitlines()
size = len(text)
first = lines[0]
"""),
    "bytes": ("Characters and bytes", """\
name = "José"
data = name.encode("utf-8")
a = len(name)
b = len(data)
last = data[-1]
is_same = data.decode("utf-8") == name
"""),
}, "formats": {
    "there_and_back": ("To JSON, and back", """\
import json
lot = {"kg": 60, "paid": True}
text = json.dumps(lot)
size = len(lot)
copy = json.loads(text)
is_equal = copy == lot
is_same = copy is lot
"""),
    "csv_rows": ("Only texts", """\
import csv
lines = ["code,bags", "N-7,10", "W-2,5"]
rows = list(csv.DictReader(lines))
first = rows[0]["bags"]
wrong = first + rows[1]["bags"]
right = int(first) + int(rows[1]["bags"])
"""),
    "changed_types": ("What changes on the way?", """\
import json
pair = json.loads(json.dumps((7, 8)))
keys = json.loads(json.dumps({7: "N"}))
nothing = json.loads("null")
number = json.loads("60.0")
text = json.loads('"60"')
"""),
    "commas": ("A comma inside a value", """\
import csv
line = '7,"Minas, Brazil"'
parts = line.split(",")
row = list(csv.reader([line]))[0]
a = len(parts)
b = len(row)
"""),
}, "errors": {
    "two_ways": ("With an error, and without", """\
def to_bags(text):
    try:
        kg = int(text)
        bags = kg // 60
    except ValueError:
        bags = 0
    return bags

a = to_bags("120")
b = to_bags("abc")
"""),
    "which_except": ("Which except?", """\
stock = {"N": 5}
try:
    bags = stock["W"]
    half = bags / 2
except ZeroDivisionError:
    bags = -1
except KeyError:
    bags = 0
total = bags + 1
"""),
    "else_finally": ("else and finally", """\
steps = []
for text in ["8", "x"]:
    try:
        n = int(text)
    except ValueError:
        steps.append("no")
    else:
        steps.append("yes")
    finally:
        steps.append("end")
"""),
    "sum_valid": ("Only the good ones", """\
total = 0
refused = []
for text in ["60", "4O", "45"]:
    try:
        total += int(text)
    except ValueError:
        refused.append(text)
size = len(refused)
"""),
    "not_expected": ("An error that nobody expected", """\
lots = [60, 45]
try:
    kg = lots[2]
except ValueError:
    kg = 0
total = sum(lots)
"""),
}, "raising": {
    "refuse": ("A function that refuses", """\
def to_bags(kg):
    if kg < 0:
        raise ValueError("negative")
    return kg // 60

good = to_bags(180)
try:
    bad = to_bags(-5)
except ValueError as error:
    message = str(error)
"""),
    "through": ("Through two functions", """\
def check(score):
    if score > 100:
        raise ValueError("too high")
    return score

def double(score):
    good = check(score)
    return good * 2

try:
    result = double(865)
except ValueError:
    result = None
"""),
    "parent": ("The general type", """\
def choose(items, place):
    if place < 0:
        raise ValueError("negative")
    return items[place]

try:
    lot = choose([7, 8], 5)
except ValueError:
    lot = -1
except LookupError:
    lot = 0
"""),
    "before_change": ("Refuse before the change", """\
def remove(stock, kg):
    if kg > stock[0]:
        raise ValueError("not enough")
    stock[0] -= kg
    return stock[0]

yard = [60]
left = remove(yard, 45)
try:
    left = remove(yard, 30)
except ValueError:
    yard.append(0)
"""),
}}

# In these groups, the simulator shows which names and items are the same list or dictionary.
SHOW_LISTS = {"aliasing", "tables", "grouping", "records"}

MAX_STEPS = 100  # a program that needs more is too long to follow, or never ends


def trace(code, show_lists=False):
    """Returns the steps in the order Python runs them, with all names and their values.

    An assignment has the name assigned. An if or elif has its test and the answer.
    The line of a loop has one step for each iteration and one more when the loop ends:
    a while has its test, and a for has the name that receives the value. "last" is the
    last line of the block. A break or continue has the line of its loop. A call whose result
    nobody keeps has the result in "lost".

    A def has the name of the function in "defines". A call has one step for each parameter,
    in the line of the def, with the function in "param" and the line that called in "caller".
    "first" marks the beginning of the call, and "end" is the last line of the function.
    "default" marks a parameter without an argument. The end of a call has the result in
    "returns", and "implicit" if no return was executed. In a program with functions, "frames"
    has one group of names for the program itself and one for each call that did not end.

    A line that changes a list, a dictionary or a set without an assignment to a name has its code in
    "change", and in "name" one of the names that see the change: if there are several, one that the
    line does not mention. "also" has the other names of the same group that changed. "items" marks a
    for over a list or a tuple, and "keys" a for over a dictionary. With show_lists, "lists" gives a letter
    to the list or dictionary of each name, and to the ones inside it.

    When one line gives values to several names, each name has its own step, and "unpacks" has the value
    that was divided. "star" marks a name that receives what is left. "collects" has the * or the ** of a
    parameter. An import has the names that it brought in "imports", and the module in "module".
    When the whole module comes, it is in "whole", and "imports" has its name in the program.

    A line that stops with an error has its type in "raises" and its text in "message", with "name" if the
    line would give a value to a name, and "explicit" in a raise. Each except that Python tries has the
    type that it expects in "expects", the error in "error", and whether it accepts it in "value". A call
    that ends because of an error has the function in "leaves", and the line that called. If nobody
    accepts the error, the last step has it in "stops".
    """
    program = ast.parse(code)
    names, steps, loops = {}, [], []
    frames = [{"title": "Program", "names": names, "own": set(), "line": 0}]
    letters = []  # the lists that were already shown; the position gives the letter
    has_functions = any(isinstance(node, ast.FunctionDef) for node in program.body)

    class Jump(Exception):
        """A break or a continue on its way to the loop."""

    class Return(Exception):
        """A result on its way to the call."""

    shown_errors = []  # the errors that already have a step

    def show(names):
        """Returns the names and their values, without the functions and classes in their own names."""
        shown = {}
        for name, value in names.items():
            if inspect.isfunction(value):
                if value.__name__ == "<lambda>":
                    sys.exit(f"The simulator cannot show the lambda of {name}:\n{code}")
                if value.__name__ != name:
                    shown[name] = f"function {value.__name__}"
            elif inspect.isbuiltin(value) or inspect.ismodule(value):
                shown[name] = f"{'module' if inspect.ismodule(value) else 'function'} {value.__name__}"
            elif isinstance(value, PurePath):
                shown[name] = f"Path({value.as_posix()!r})"
            elif name != "__builtins__" and not inspect.isclass(value):
                shown[name] = repr(value)
        return shown

    def letter(value):
        for i, known in enumerate(letters):
            if known is value:
                return chr(ord("A") + i)
        letters.append(value)  # this also prevents Python from using its identity again
        return letter(value)

    def lists(names):
        """Returns the letter of the list of each name, followed by the ones of the lists inside it."""
        return {n: [letter(v)] + [letter(item) for item in (v.values() if isinstance(v, dict) else v)
                                  if isinstance(item, (list, dict))]
                for n, v in names.items() if isinstance(v, (list, dict)) and n != "__builtins__"}

    def record(node, **what):
        if len(steps) == MAX_STEPS:
            sys.exit(f"This program has more than {MAX_STEPS} steps:\n{code}")
        steps.append({
            "line": node if isinstance(node, int) else node.lineno,
            **what,
            "names": show(frames[-1]["names"]),
        })
        if show_lists:
            steps[-1]["lists"] = lists(frames[-1]["names"])
        if has_functions:
            steps[-1]["frames"] = [{"title": f["title"], "line": f["line"], "names": show(f["names"]),
                                    **({"lists": lists(f["names"])} if show_lists else {})} for f in frames]

    def changed(before, ignore=None):
        """Returns the names of the current call that had another value before this line."""
        now = show(frames[-1]["names"])
        return [n for n in before if n in now and n != ignore and now[n] != before[n]]

    def record_change(statement, before):
        """Records a line that changed a list. Returns whether some name shows the change."""
        others = changed(before)
        if not others:
            return False
        mentioned = {n.id for n in ast.walk(statement) if isinstance(n, ast.Name)}
        others.sort(key=lambda n: n in mentioned)
        record(statement, name=others[0], change=ast.get_source_segment(code, statement),
               **({"also": others[1:]} if others[1:] else {}))
        return True

    def unpack(target, value):
        """Returns [(name, value, whether it has a star)] for a target with several names."""
        found = {}
        tree = ast.Module([ast.Assign([target], ast.Name("_value", ast.Load()))], [])
        exec(compile(ast.fix_missing_locations(tree), "<trace>", "exec"), {"_value": value}, found)
        stars = {n.value.id for n in ast.walk(target) if isinstance(n, ast.Starred)}
        return [(name, item, name in stars) for name, item in found.items()]

    def execute(tree, mode):
        """Runs a piece of the program with the names of the current call."""
        frame = frames[-1]
        for node in ast.walk(tree):
            if isinstance(node, ast.Name) and node.id in frame["own"] and node.id not in frame["names"] \
                    and not isinstance(node.ctx, ast.Store):
                sys.exit(f"The simulator does not support the UnboundLocalError of {node.id}:\n{code}")
        return (eval if mode == "eval" else exec)(compile(tree, "<trace>", mode), names, frame["names"])

    def evaluate(expression):
        return execute(ast.Expression(expression), "eval")

    def define(node):
        """Creates a function that records its calls."""
        own = {n.id for n in ast.walk(node) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
        header = ast.parse(ast.unparse(node)).body[0]
        header.body = [ast.Pass()]
        execute(ast.Module([ast.fix_missing_locations(header)], []), "exec")
        signature = inspect.signature(names[node.name])  # with the defaults already calculated
        collects = {p.name: "*" if p.kind is p.VAR_POSITIONAL else "**" for p in signature.parameters.values()
                    if p.kind in (p.VAR_POSITIONAL, p.VAR_KEYWORD)}

        def call(*args, **kwargs):
            given = signature.bind(*args, **kwargs)
            values = signature.bind(*args, **kwargs)
            values.apply_defaults()
            frame = {"title": node.name, "names": {}, "own": own, "line": node.lineno}
            caller = frames[-1]["line"]
            frames.append(frame)
            for i, (name, value) in enumerate(values.arguments.items()):
                frame["names"][name] = value
                record(node, name=name, param=node.name, caller=caller, **({} if i else {"first": True}),
                       **({"collects": collects[name]} if name in collects else {}),
                       **({} if name in given.arguments or name in collects else {"default": True}),
                       end=node.end_lineno)
            try:
                run(node.body)
                result = None
                record(node.end_lineno, returns="None", function=node.name, implicit=True)
            except Return as end:
                result = end.args[0]
                record(frame["line"], returns=repr(result), function=node.name)
            except Exception as error:
                frames.pop()
                record(frames[-1]["line"], leaves=node.name, error=type(error).__name__)
                raise
            frames.pop()
            return result

        if not signature.parameters:
            sys.exit(f"The simulator needs at least one parameter in {node.name}:\n{code}")
        call.__name__ = node.name
        names[node.name] = call
        record(node, defines=node.name)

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

    def record_unpacking(statement, value, **what):
        """Records one step for each name. The first one has also what the caller says."""
        target = statement.target if isinstance(statement, ast.For) else statement.targets[0]
        for name, item, star in unpack(target, value):
            frames[-1]["names"][name] = item
            record(statement, name=name, unpacks=repr(value), **({"star": True} if star else {}), **what)
            what = {}

    def run_for(loop):
        iteration = 0
        values = evaluate(loop.iter)
        items = {"items": True} if isinstance(values, (list, tuple)) else {"keys": True} if isinstance(values, dict) else {}
        if isinstance(loop.target, ast.Name):
            first = loop.target.id
        else:
            first, items = next(n.id for n in ast.walk(loop.target) if isinstance(n, ast.Name)), {"groups": True}
        for iteration, value in enumerate(values, 1):
            if isinstance(loop.target, ast.Name):
                frames[-1]["names"][first] = value
                record(loop, name=first, iteration=iteration, last=loop.end_lineno, **items)
            else:
                record_unpacking(loop, value, iteration=iteration, last=loop.end_lineno, **items)
            if run_block(loop):
                return
        record(loop, over=first, iteration=iteration + 1, last=loop.end_lineno, **items)

    def run_try(statement):
        """Runs a try. The lines of the else and of the finally have no step of their own, as in an if."""
        try:
            try:
                run(statement.body)
            except (Jump, Return):
                raise
            except Exception as error:
                for handler in statement.handlers:
                    accepts = isinstance(error, evaluate(handler.type))
                    if accepts and handler.name:
                        frames[-1]["names"][handler.name] = error
                    record(handler, expects=ast.get_source_segment(code, handler.type), value=repr(accepts),
                           error=type(error).__name__)
                    if accepts:
                        run(handler.body)
                        if handler.name:
                            del frames[-1]["names"][handler.name]  # Python does the same
                        break
                else:
                    raise
            else:
                run(statement.orelse)
        finally:
            run(statement.finalbody)

    def run(statements):
        for statement in statements:
            frames[-1]["line"] = statement.lineno
            try:
                run_one(statement)
            except (Jump, Return):
                raise
            except Exception as error:
                if not any(error is known for known in shown_errors):
                    shown_errors.append(error)
                    targets = getattr(statement, "targets", None) or [getattr(statement, "target", None)]
                    record(statement, raises=type(error).__name__, message=str(error),
                           **({"name": targets[0].id} if isinstance(targets[0], ast.Name) else {}),
                           **({"explicit": True} if isinstance(statement, ast.Raise) else {}))
                raise

    def run_one(statement):
        if isinstance(statement, ast.FunctionDef) and len(frames) == 1:
            define(statement)
        elif isinstance(statement, ast.Return) and statement.value:
            raise Return(evaluate(statement.value))
        elif isinstance(statement, ast.Raise):
            raise evaluate(statement.exc)
        elif isinstance(statement, ast.Try):
            run_try(statement)
        elif isinstance(statement, ast.If):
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
            before = show(frames[-1]["names"])
            value = evaluate(statement.value)
            if isinstance(statement.value.func, ast.Name):
                # A function of the program. Its own steps already showed the changes.
                record(statement, lost=repr(value), **({"effect": True} if changed(before) else {}))
            elif not record_change(statement, before):
                record(statement, lost=repr(value))
        elif isinstance(statement, ast.ImportFrom) and len(frames) == 1:
            execute(ast.Module([statement], []), "exec")
            record(statement, imports=", ".join(n.name for n in statement.names), module=statement.module)
        elif isinstance(statement, ast.Import) and len(frames) == 1:
            execute(ast.Module([statement], []), "exec")
            record(statement, imports=statement.names[0].asname or statement.names[0].name,
                   whole=statement.names[0].name)
        elif isinstance(statement, ast.Assign) and isinstance(statement.targets[0], ast.Tuple):
            record_unpacking(statement, evaluate(statement.value))
        elif isinstance(statement, (ast.Assign, ast.AugAssign)):
            target = statement.target if isinstance(statement, ast.AugAssign) else statement.targets[0]
            before = show(frames[-1]["names"])
            execute(ast.Module([statement], []), "exec")
            if isinstance(target, ast.Name):
                also = changed(before, ignore=target.id)
                record(statement, name=target.id, **({"also": also} if also else {}))
            elif not record_change(statement, before):
                sys.exit(f"Line {statement.lineno} changes nothing:\n{code}")
        elif isinstance(statement, ast.Delete):
            before = show(frames[-1]["names"])
            execute(ast.Module([statement], []), "exec")
            if not record_change(statement, before):
                sys.exit(f"The simulator can delete only an item, in line {statement.lineno}:\n{code}")
        else:
            sys.exit(f"The simulator does not support line {statement.lineno}: {ast.unparse(statement)}")

    stopped = None
    try:
        run(program.body)
    except Exception as error:
        stopped = type(error).__name__
        record(frames[-1]["line"], stops=stopped)
    # The same program, without the simulator, must end with the same values.
    real = {}
    try:
        exec(code, real)
    except Exception as error:
        if type(error).__name__ != stopped:
            raise
        stopped = None
    if stopped:
        sys.exit(f"The simulator stops, and Python does not:\n{code}")
    if show(real) != show(names):
        sys.exit(f"The simulator and Python disagree:\n{code}")
    return steps


def build():
    data = {key: {"group": group, "title": title, "code": code.splitlines(), "steps": trace(code, group in SHOW_LISTS)}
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
