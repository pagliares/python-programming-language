// Created by scripts/build_traces.py. Do not edit.
window.TRACES = {
 "delivery": {
  "group": "names",
  "title": "A delivery",
  "code": [
   "weight_kg = 600",
   "price_per_bag = 1850",
   "bags = weight_kg / 60",
   "total_value = bags * price_per_bag",
   "weight_kg = 1200"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weight_kg",
    "names": {
     "weight_kg": "600"
    }
   },
   {
    "line": 2,
    "name": "price_per_bag",
    "names": {
     "weight_kg": "600",
     "price_per_bag": "1850"
    }
   },
   {
    "line": 3,
    "name": "bags",
    "names": {
     "weight_kg": "600",
     "price_per_bag": "1850",
     "bags": "10.0"
    }
   },
   {
    "line": 4,
    "name": "total_value",
    "names": {
     "weight_kg": "600",
     "price_per_bag": "1850",
     "bags": "10.0",
     "total_value": "18500.0"
    }
   },
   {
    "line": 5,
    "name": "weight_kg",
    "names": {
     "weight_kg": "1200",
     "price_per_bag": "1850",
     "bags": "10.0",
     "total_value": "18500.0"
    }
   }
  ]
 },
 "stock": {
  "group": "names",
  "title": "The stock of a day",
  "code": [
   "stock_kg = 5000",
   "delivery_kg = 750",
   "stock_kg = stock_kg + delivery_kg",
   "delivery_kg = 250",
   "stock_kg += delivery_kg",
   "bags = stock_kg // 60"
  ],
  "steps": [
   {
    "line": 1,
    "name": "stock_kg",
    "names": {
     "stock_kg": "5000"
    }
   },
   {
    "line": 2,
    "name": "delivery_kg",
    "names": {
     "stock_kg": "5000",
     "delivery_kg": "750"
    }
   },
   {
    "line": 3,
    "name": "stock_kg",
    "names": {
     "stock_kg": "5750",
     "delivery_kg": "750"
    }
   },
   {
    "line": 4,
    "name": "delivery_kg",
    "names": {
     "stock_kg": "5750",
     "delivery_kg": "250"
    }
   },
   {
    "line": 5,
    "name": "stock_kg",
    "names": {
     "stock_kg": "6000",
     "delivery_kg": "250"
    }
   },
   {
    "line": 6,
    "name": "bags",
    "names": {
     "stock_kg": "6000",
     "delivery_kg": "250",
     "bags": "100"
    }
   }
  ]
 },
 "exchange": {
  "group": "names",
  "title": "Two scales",
  "code": [
   "scale_1 = 750",
   "scale_2 = 900",
   "saved = scale_1",
   "scale_1 = scale_2",
   "scale_2 = saved",
   "total = scale_1 + scale_2"
  ],
  "steps": [
   {
    "line": 1,
    "name": "scale_1",
    "names": {
     "scale_1": "750"
    }
   },
   {
    "line": 2,
    "name": "scale_2",
    "names": {
     "scale_1": "750",
     "scale_2": "900"
    }
   },
   {
    "line": 3,
    "name": "saved",
    "names": {
     "scale_1": "750",
     "scale_2": "900",
     "saved": "750"
    }
   },
   {
    "line": 4,
    "name": "scale_1",
    "names": {
     "scale_1": "900",
     "scale_2": "900",
     "saved": "750"
    }
   },
   {
    "line": 5,
    "name": "scale_2",
    "names": {
     "scale_1": "900",
     "scale_2": "750",
     "saved": "750"
    }
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "scale_1": "900",
     "scale_2": "750",
     "saved": "750",
     "total": "1650"
    }
   }
  ]
 },
 "texts": {
  "group": "names",
  "title": "Numbers and texts",
  "code": [
   "code = \"7\"",
   "lot = \"SC-\" + code",
   "code = code * 2",
   "number = int(code)",
   "number = number + 1",
   "half = number / 2"
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "'7'"
    }
   },
   {
    "line": 2,
    "name": "lot",
    "names": {
     "code": "'7'",
     "lot": "'SC-7'"
    }
   },
   {
    "line": 3,
    "name": "code",
    "names": {
     "code": "'77'",
     "lot": "'SC-7'"
    }
   },
   {
    "line": 4,
    "name": "number",
    "names": {
     "code": "'77'",
     "lot": "'SC-7'",
     "number": "77"
    }
   },
   {
    "line": 5,
    "name": "number",
    "names": {
     "code": "'77'",
     "lot": "'SC-7'",
     "number": "78"
    }
   },
   {
    "line": 6,
    "name": "half",
    "names": {
     "code": "'77'",
     "lot": "'SC-7'",
     "number": "78",
     "half": "39.0"
    }
   }
  ]
 },
 "loading": {
  "group": "names",
  "title": "Loading a truck",
  "code": [
   "weight_kg = 1000",
   "full_bags = weight_kg // 60",
   "left_kg = weight_kg % 60",
   "weight_kg = full_bags * 60",
   "full_bags -= 1",
   "check = weight_kg + left_kg"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weight_kg",
    "names": {
     "weight_kg": "1000"
    }
   },
   {
    "line": 2,
    "name": "full_bags",
    "names": {
     "weight_kg": "1000",
     "full_bags": "16"
    }
   },
   {
    "line": 3,
    "name": "left_kg",
    "names": {
     "weight_kg": "1000",
     "full_bags": "16",
     "left_kg": "40"
    }
   },
   {
    "line": 4,
    "name": "weight_kg",
    "names": {
     "weight_kg": "960",
     "full_bags": "16",
     "left_kg": "40"
    }
   },
   {
    "line": 5,
    "name": "full_bags",
    "names": {
     "weight_kg": "960",
     "full_bags": "15",
     "left_kg": "40"
    }
   },
   {
    "line": 6,
    "name": "check",
    "names": {
     "weight_kg": "960",
     "full_bags": "15",
     "left_kg": "40",
     "check": "1000"
    }
   }
  ]
 },
 "grading": {
  "group": "decisions",
  "title": "The class of a lot",
  "code": [
   "score = 86.5",
   "if score >= 90:",
   "    grade = \"Outstanding\"",
   "elif score >= 85:",
   "    grade = \"Excellent\"",
   "elif score >= 80:",
   "    grade = \"Specialty\"",
   "else:",
   "    grade = \"Commercial\"",
   "label = \"Lot 7: \" + grade"
  ],
  "steps": [
   {
    "line": 1,
    "name": "score",
    "names": {
     "score": "86.5"
    }
   },
   {
    "line": 2,
    "test": "score >= 90",
    "value": "False",
    "names": {
     "score": "86.5"
    }
   },
   {
    "line": 4,
    "test": "score >= 85",
    "value": "True",
    "names": {
     "score": "86.5"
    }
   },
   {
    "line": 5,
    "name": "grade",
    "names": {
     "score": "86.5",
     "grade": "'Excellent'"
    }
   },
   {
    "line": 10,
    "name": "label",
    "names": {
     "score": "86.5",
     "grade": "'Excellent'",
     "label": "'Lot 7: Excellent'"
    }
   }
  ]
 },
 "truck": {
  "group": "decisions",
  "title": "One trip or two",
  "code": [
   "weight_kg = 1000",
   "limit_kg = 900",
   "if weight_kg <= limit_kg:",
   "    trips = 1",
   "    left_kg = 0",
   "else:",
   "    trips = 2",
   "    left_kg = weight_kg - limit_kg",
   "is_done = left_kg == 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weight_kg",
    "names": {
     "weight_kg": "1000"
    }
   },
   {
    "line": 2,
    "name": "limit_kg",
    "names": {
     "weight_kg": "1000",
     "limit_kg": "900"
    }
   },
   {
    "line": 3,
    "test": "weight_kg <= limit_kg",
    "value": "False",
    "names": {
     "weight_kg": "1000",
     "limit_kg": "900"
    }
   },
   {
    "line": 7,
    "name": "trips",
    "names": {
     "weight_kg": "1000",
     "limit_kg": "900",
     "trips": "2"
    }
   },
   {
    "line": 8,
    "name": "left_kg",
    "names": {
     "weight_kg": "1000",
     "limit_kg": "900",
     "trips": "2",
     "left_kg": "100"
    }
   },
   {
    "line": 9,
    "name": "is_done",
    "names": {
     "weight_kg": "1000",
     "limit_kg": "900",
     "trips": "2",
     "left_kg": "100",
     "is_done": "False"
    }
   }
  ]
 },
 "drying": {
  "group": "decisions",
  "title": "Drying time",
  "code": [
   "moisture = 13.5",
   "days = 0",
   "if moisture > 12:",
   "    days += 4",
   "if moisture > 13:",
   "    days += 2",
   "if moisture > 14:",
   "    days += 3",
   "can_store = days == 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "moisture",
    "names": {
     "moisture": "13.5"
    }
   },
   {
    "line": 2,
    "name": "days",
    "names": {
     "moisture": "13.5",
     "days": "0"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "names": {
     "moisture": "13.5",
     "days": "0"
    }
   },
   {
    "line": 4,
    "name": "days",
    "names": {
     "moisture": "13.5",
     "days": "4"
    }
   },
   {
    "line": 5,
    "test": "moisture > 13",
    "value": "True",
    "names": {
     "moisture": "13.5",
     "days": "4"
    }
   },
   {
    "line": 6,
    "name": "days",
    "names": {
     "moisture": "13.5",
     "days": "6"
    }
   },
   {
    "line": 7,
    "test": "moisture > 14",
    "value": "False",
    "names": {
     "moisture": "13.5",
     "days": "6"
    }
   },
   {
    "line": 9,
    "name": "can_store",
    "names": {
     "moisture": "13.5",
     "days": "6",
     "can_store": "False"
    }
   }
  ]
 },
 "sale": {
  "group": "decisions",
  "title": "A price that changes",
  "code": [
   "bags = 20",
   "price = 100",
   "if bags >= 20:",
   "    price -= 10",
   "elif price >= 90:",
   "    price -= 5",
   "total = bags * price"
  ],
  "steps": [
   {
    "line": 1,
    "name": "bags",
    "names": {
     "bags": "20"
    }
   },
   {
    "line": 2,
    "name": "price",
    "names": {
     "bags": "20",
     "price": "100"
    }
   },
   {
    "line": 3,
    "test": "bags >= 20",
    "value": "True",
    "names": {
     "bags": "20",
     "price": "100"
    }
   },
   {
    "line": 4,
    "name": "price",
    "names": {
     "bags": "20",
     "price": "90"
    }
   },
   {
    "line": 7,
    "name": "total",
    "names": {
     "bags": "20",
     "price": "90",
     "total": "1800"
    }
   }
  ]
 },
 "nested": {
  "group": "decisions",
  "title": "Score and moisture",
  "code": [
   "score = 82",
   "moisture = 11.5",
   "if score >= 80:",
   "    if moisture > 12:",
   "        place = \"drying yard\"",
   "    else:",
   "        place = \"store A\"",
   "else:",
   "    place = \"store B\"",
   "is_special = place != \"store B\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "score",
    "names": {
     "score": "82"
    }
   },
   {
    "line": 2,
    "name": "moisture",
    "names": {
     "score": "82",
     "moisture": "11.5"
    }
   },
   {
    "line": 3,
    "test": "score >= 80",
    "value": "True",
    "names": {
     "score": "82",
     "moisture": "11.5"
    }
   },
   {
    "line": 4,
    "test": "moisture > 12",
    "value": "False",
    "names": {
     "score": "82",
     "moisture": "11.5"
    }
   },
   {
    "line": 7,
    "name": "place",
    "names": {
     "score": "82",
     "moisture": "11.5",
     "place": "'store A'"
    }
   },
   {
    "line": 10,
    "name": "is_special",
    "names": {
     "score": "82",
     "moisture": "11.5",
     "place": "'store A'",
     "is_special": "True"
    }
   }
  ]
 },
 "order": {
  "group": "order",
  "title": "A discount in the wrong order",
  "code": [
   "bags = 80",
   "if bags >= 10:",
   "    discount = 2",
   "elif bags >= 50:",
   "    discount = 10",
   "else:",
   "    discount = 0",
   "label = str(discount) + \"%\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "bags",
    "names": {
     "bags": "80"
    }
   },
   {
    "line": 2,
    "test": "bags >= 10",
    "value": "True",
    "names": {
     "bags": "80"
    }
   },
   {
    "line": 3,
    "name": "discount",
    "names": {
     "bags": "80",
     "discount": "2"
    }
   },
   {
    "line": 8,
    "name": "label",
    "names": {
     "bags": "80",
     "discount": "2",
     "label": "'2%'"
    }
   }
  ]
 },
 "dry": {
  "group": "while",
  "title": "Drying until 12%",
  "code": [
   "moisture = 20",
   "days = 0",
   "while moisture > 12:",
   "    moisture -= 3",
   "    days += 1",
   "is_dry = moisture <= 12"
  ],
  "steps": [
   {
    "line": 1,
    "name": "moisture",
    "names": {
     "moisture": "20"
    }
   },
   {
    "line": 2,
    "name": "days",
    "names": {
     "moisture": "20",
     "days": "0"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "iteration": 1,
    "last": 5,
    "names": {
     "moisture": "20",
     "days": "0"
    }
   },
   {
    "line": 4,
    "name": "moisture",
    "names": {
     "moisture": "17",
     "days": "0"
    }
   },
   {
    "line": 5,
    "name": "days",
    "names": {
     "moisture": "17",
     "days": "1"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "iteration": 2,
    "last": 5,
    "names": {
     "moisture": "17",
     "days": "1"
    }
   },
   {
    "line": 4,
    "name": "moisture",
    "names": {
     "moisture": "14",
     "days": "1"
    }
   },
   {
    "line": 5,
    "name": "days",
    "names": {
     "moisture": "14",
     "days": "2"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "iteration": 3,
    "last": 5,
    "names": {
     "moisture": "14",
     "days": "2"
    }
   },
   {
    "line": 4,
    "name": "moisture",
    "names": {
     "moisture": "11",
     "days": "2"
    }
   },
   {
    "line": 5,
    "name": "days",
    "names": {
     "moisture": "11",
     "days": "3"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "False",
    "iteration": 4,
    "last": 5,
    "names": {
     "moisture": "11",
     "days": "3"
    }
   },
   {
    "line": 6,
    "name": "is_dry",
    "names": {
     "moisture": "11",
     "days": "3",
     "is_dry": "True"
    }
   }
  ]
 },
 "filling": {
  "group": "while",
  "title": "Filling a small truck",
  "code": [
   "load_kg = 0",
   "bags = 0",
   "while load_kg + 60 <= 200:",
   "    load_kg += 60",
   "    bags += 1",
   "free_kg = 200 - load_kg"
  ],
  "steps": [
   {
    "line": 1,
    "name": "load_kg",
    "names": {
     "load_kg": "0"
    }
   },
   {
    "line": 2,
    "name": "bags",
    "names": {
     "load_kg": "0",
     "bags": "0"
    }
   },
   {
    "line": 3,
    "test": "load_kg + 60 <= 200",
    "value": "True",
    "iteration": 1,
    "last": 5,
    "names": {
     "load_kg": "0",
     "bags": "0"
    }
   },
   {
    "line": 4,
    "name": "load_kg",
    "names": {
     "load_kg": "60",
     "bags": "0"
    }
   },
   {
    "line": 5,
    "name": "bags",
    "names": {
     "load_kg": "60",
     "bags": "1"
    }
   },
   {
    "line": 3,
    "test": "load_kg + 60 <= 200",
    "value": "True",
    "iteration": 2,
    "last": 5,
    "names": {
     "load_kg": "60",
     "bags": "1"
    }
   },
   {
    "line": 4,
    "name": "load_kg",
    "names": {
     "load_kg": "120",
     "bags": "1"
    }
   },
   {
    "line": 5,
    "name": "bags",
    "names": {
     "load_kg": "120",
     "bags": "2"
    }
   },
   {
    "line": 3,
    "test": "load_kg + 60 <= 200",
    "value": "True",
    "iteration": 3,
    "last": 5,
    "names": {
     "load_kg": "120",
     "bags": "2"
    }
   },
   {
    "line": 4,
    "name": "load_kg",
    "names": {
     "load_kg": "180",
     "bags": "2"
    }
   },
   {
    "line": 5,
    "name": "bags",
    "names": {
     "load_kg": "180",
     "bags": "3"
    }
   },
   {
    "line": 3,
    "test": "load_kg + 60 <= 200",
    "value": "False",
    "iteration": 4,
    "last": 5,
    "names": {
     "load_kg": "180",
     "bags": "3"
    }
   },
   {
    "line": 6,
    "name": "free_kg",
    "names": {
     "load_kg": "180",
     "bags": "3",
     "free_kg": "20"
    }
   }
  ]
 },
 "countdown": {
  "group": "while",
  "title": "Counting down",
  "code": [
   "n = 3",
   "total = 0",
   "while n > 0:",
   "    total += n",
   "    n -= 1",
   "is_over = n == 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "n",
    "names": {
     "n": "3"
    }
   },
   {
    "line": 2,
    "name": "total",
    "names": {
     "n": "3",
     "total": "0"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "True",
    "iteration": 1,
    "last": 5,
    "names": {
     "n": "3",
     "total": "0"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "n": "3",
     "total": "3"
    }
   },
   {
    "line": 5,
    "name": "n",
    "names": {
     "n": "2",
     "total": "3"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "True",
    "iteration": 2,
    "last": 5,
    "names": {
     "n": "2",
     "total": "3"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "n": "2",
     "total": "5"
    }
   },
   {
    "line": 5,
    "name": "n",
    "names": {
     "n": "1",
     "total": "5"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "True",
    "iteration": 3,
    "last": 5,
    "names": {
     "n": "1",
     "total": "5"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "n": "1",
     "total": "6"
    }
   },
   {
    "line": 5,
    "name": "n",
    "names": {
     "n": "0",
     "total": "6"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "False",
    "iteration": 4,
    "last": 5,
    "names": {
     "n": "0",
     "total": "6"
    }
   },
   {
    "line": 6,
    "name": "is_over",
    "names": {
     "n": "0",
     "total": "6",
     "is_over": "True"
    }
   }
  ]
 },
 "digits": {
  "group": "while",
  "title": "How many digits?",
  "code": [
   "n = 472",
   "digits = 0",
   "while n > 0:",
   "    n = n // 10",
   "    digits += 1",
   "is_long = digits > 5"
  ],
  "steps": [
   {
    "line": 1,
    "name": "n",
    "names": {
     "n": "472"
    }
   },
   {
    "line": 2,
    "name": "digits",
    "names": {
     "n": "472",
     "digits": "0"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "True",
    "iteration": 1,
    "last": 5,
    "names": {
     "n": "472",
     "digits": "0"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "n": "47",
     "digits": "0"
    }
   },
   {
    "line": 5,
    "name": "digits",
    "names": {
     "n": "47",
     "digits": "1"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "True",
    "iteration": 2,
    "last": 5,
    "names": {
     "n": "47",
     "digits": "1"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "n": "4",
     "digits": "1"
    }
   },
   {
    "line": 5,
    "name": "digits",
    "names": {
     "n": "4",
     "digits": "2"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "True",
    "iteration": 3,
    "last": 5,
    "names": {
     "n": "4",
     "digits": "2"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "n": "0",
     "digits": "2"
    }
   },
   {
    "line": 5,
    "name": "digits",
    "names": {
     "n": "0",
     "digits": "3"
    }
   },
   {
    "line": 3,
    "test": "n > 0",
    "value": "False",
    "iteration": 4,
    "last": 5,
    "names": {
     "n": "0",
     "digits": "3"
    }
   },
   {
    "line": 6,
    "name": "is_long",
    "names": {
     "n": "0",
     "digits": "3",
     "is_long": "False"
    }
   }
  ]
 },
 "speeds": {
  "group": "while",
  "title": "Slower at the end",
  "code": [
   "moisture = 20",
   "days = 0",
   "while moisture > 12:",
   "    if moisture > 16:",
   "        moisture -= 4",
   "    else:",
   "        moisture -= 2",
   "    days += 1"
  ],
  "steps": [
   {
    "line": 1,
    "name": "moisture",
    "names": {
     "moisture": "20"
    }
   },
   {
    "line": 2,
    "name": "days",
    "names": {
     "moisture": "20",
     "days": "0"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "iteration": 1,
    "last": 8,
    "names": {
     "moisture": "20",
     "days": "0"
    }
   },
   {
    "line": 4,
    "test": "moisture > 16",
    "value": "True",
    "names": {
     "moisture": "20",
     "days": "0"
    }
   },
   {
    "line": 5,
    "name": "moisture",
    "names": {
     "moisture": "16",
     "days": "0"
    }
   },
   {
    "line": 8,
    "name": "days",
    "names": {
     "moisture": "16",
     "days": "1"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "iteration": 2,
    "last": 8,
    "names": {
     "moisture": "16",
     "days": "1"
    }
   },
   {
    "line": 4,
    "test": "moisture > 16",
    "value": "False",
    "names": {
     "moisture": "16",
     "days": "1"
    }
   },
   {
    "line": 7,
    "name": "moisture",
    "names": {
     "moisture": "14",
     "days": "1"
    }
   },
   {
    "line": 8,
    "name": "days",
    "names": {
     "moisture": "14",
     "days": "2"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "True",
    "iteration": 3,
    "last": 8,
    "names": {
     "moisture": "14",
     "days": "2"
    }
   },
   {
    "line": 4,
    "test": "moisture > 16",
    "value": "False",
    "names": {
     "moisture": "14",
     "days": "2"
    }
   },
   {
    "line": 7,
    "name": "moisture",
    "names": {
     "moisture": "12",
     "days": "2"
    }
   },
   {
    "line": 8,
    "name": "days",
    "names": {
     "moisture": "12",
     "days": "3"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "False",
    "iteration": 4,
    "last": 8,
    "names": {
     "moisture": "12",
     "days": "3"
    }
   }
  ]
 },
 "already_dry": {
  "group": "while",
  "title": "A lot that is already dry",
  "code": [
   "moisture = 11",
   "days = 0",
   "while moisture > 12:",
   "    moisture -= 3",
   "    days += 1",
   "can_store = days == 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "moisture",
    "names": {
     "moisture": "11"
    }
   },
   {
    "line": 2,
    "name": "days",
    "names": {
     "moisture": "11",
     "days": "0"
    }
   },
   {
    "line": 3,
    "test": "moisture > 12",
    "value": "False",
    "iteration": 1,
    "last": 5,
    "names": {
     "moisture": "11",
     "days": "0"
    }
   },
   {
    "line": 6,
    "name": "can_store",
    "names": {
     "moisture": "11",
     "days": "0",
     "can_store": "True"
    }
   }
  ]
 },
 "labels": {
  "group": "for",
  "title": "Three bags",
  "code": [
   "used_kg = 0",
   "for bag in range(1, 4):",
   "    used_kg += 60",
   "    left_kg = 200 - used_kg",
   "label = \"Done\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "used_kg",
    "names": {
     "used_kg": "0"
    }
   },
   {
    "line": 2,
    "name": "bag",
    "iteration": 1,
    "last": 4,
    "names": {
     "used_kg": "0",
     "bag": "1"
    }
   },
   {
    "line": 3,
    "name": "used_kg",
    "names": {
     "used_kg": "60",
     "bag": "1"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "used_kg": "60",
     "bag": "1",
     "left_kg": "140"
    }
   },
   {
    "line": 2,
    "name": "bag",
    "iteration": 2,
    "last": 4,
    "names": {
     "used_kg": "60",
     "bag": "2",
     "left_kg": "140"
    }
   },
   {
    "line": 3,
    "name": "used_kg",
    "names": {
     "used_kg": "120",
     "bag": "2",
     "left_kg": "140"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "used_kg": "120",
     "bag": "2",
     "left_kg": "80"
    }
   },
   {
    "line": 2,
    "name": "bag",
    "iteration": 3,
    "last": 4,
    "names": {
     "used_kg": "120",
     "bag": "3",
     "left_kg": "80"
    }
   },
   {
    "line": 3,
    "name": "used_kg",
    "names": {
     "used_kg": "180",
     "bag": "3",
     "left_kg": "80"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "used_kg": "180",
     "bag": "3",
     "left_kg": "20"
    }
   },
   {
    "line": 2,
    "over": "bag",
    "iteration": 4,
    "last": 4,
    "names": {
     "used_kg": "180",
     "bag": "3",
     "left_kg": "20"
    }
   },
   {
    "line": 5,
    "name": "label",
    "names": {
     "used_kg": "180",
     "bag": "3",
     "left_kg": "20",
     "label": "'Done'"
    }
   }
  ]
 },
 "steps": {
  "group": "for",
  "title": "In steps of 3",
  "code": [
   "double = 0",
   "for n in range(2, 11, 3):",
   "    double = n * 2",
   "total = n + double"
  ],
  "steps": [
   {
    "line": 1,
    "name": "double",
    "names": {
     "double": "0"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 3,
    "names": {
     "double": "0",
     "n": "2"
    }
   },
   {
    "line": 3,
    "name": "double",
    "names": {
     "double": "4",
     "n": "2"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 3,
    "names": {
     "double": "4",
     "n": "5"
    }
   },
   {
    "line": 3,
    "name": "double",
    "names": {
     "double": "10",
     "n": "5"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 3,
    "names": {
     "double": "10",
     "n": "8"
    }
   },
   {
    "line": 3,
    "name": "double",
    "names": {
     "double": "16",
     "n": "8"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 4,
    "last": 3,
    "names": {
     "double": "16",
     "n": "8"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "double": "16",
     "n": "8",
     "total": "24"
    }
   }
  ]
 },
 "down": {
  "group": "for",
  "title": "Going down",
  "code": [
   "left = 10",
   "for n in range(3, 0, -1):",
   "    left -= n",
   "is_empty = left == 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "left",
    "names": {
     "left": "10"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 3,
    "names": {
     "left": "10",
     "n": "3"
    }
   },
   {
    "line": 3,
    "name": "left",
    "names": {
     "left": "7",
     "n": "3"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 3,
    "names": {
     "left": "7",
     "n": "2"
    }
   },
   {
    "line": 3,
    "name": "left",
    "names": {
     "left": "5",
     "n": "2"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 3,
    "names": {
     "left": "5",
     "n": "1"
    }
   },
   {
    "line": 3,
    "name": "left",
    "names": {
     "left": "4",
     "n": "1"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 4,
    "last": 3,
    "names": {
     "left": "4",
     "n": "1"
    }
   },
   {
    "line": 4,
    "name": "is_empty",
    "names": {
     "left": "4",
     "n": "1",
     "is_empty": "False"
    }
   }
  ]
 },
 "from_zero": {
  "group": "for",
  "title": "Only one number",
  "code": [
   "count = 0",
   "for n in range(4):",
   "    count += 1",
   "is_equal = n == count"
  ],
  "steps": [
   {
    "line": 1,
    "name": "count",
    "names": {
     "count": "0"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 3,
    "names": {
     "count": "0",
     "n": "0"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "count": "1",
     "n": "0"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 3,
    "names": {
     "count": "1",
     "n": "1"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "count": "2",
     "n": "1"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 3,
    "names": {
     "count": "2",
     "n": "2"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "count": "3",
     "n": "2"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 4,
    "last": 3,
    "names": {
     "count": "3",
     "n": "3"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "count": "4",
     "n": "3"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 5,
    "last": 3,
    "names": {
     "count": "4",
     "n": "3"
    }
   },
   {
    "line": 4,
    "name": "is_equal",
    "names": {
     "count": "4",
     "n": "3",
     "is_equal": "False"
    }
   }
  ]
 },
 "empty": {
  "group": "for",
  "title": "A range without values",
  "code": [
   "count = 0",
   "for n in range(5, 1):",
   "    count += 1",
   "label = \"Count: \" + str(count)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "count",
    "names": {
     "count": "0"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 1,
    "last": 3,
    "names": {
     "count": "0"
    }
   },
   {
    "line": 4,
    "name": "label",
    "names": {
     "count": "0",
     "label": "'Count: 0'"
    }
   }
  ]
 },
 "changed": {
  "group": "for",
  "title": "Changing the name of the loop",
  "code": [
   "total = 0",
   "for n in range(1, 4):",
   "    total += n",
   "    n = 100",
   "is_large = total > 100"
  ],
  "steps": [
   {
    "line": 1,
    "name": "total",
    "names": {
     "total": "0"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 4,
    "names": {
     "total": "0",
     "n": "1"
    }
   },
   {
    "line": 3,
    "name": "total",
    "names": {
     "total": "1",
     "n": "1"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "total": "1",
     "n": "100"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 4,
    "names": {
     "total": "1",
     "n": "2"
    }
   },
   {
    "line": 3,
    "name": "total",
    "names": {
     "total": "3",
     "n": "2"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "total": "3",
     "n": "100"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 4,
    "names": {
     "total": "3",
     "n": "3"
    }
   },
   {
    "line": 3,
    "name": "total",
    "names": {
     "total": "6",
     "n": "3"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "total": "6",
     "n": "100"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 4,
    "last": 4,
    "names": {
     "total": "6",
     "n": "100"
    }
   },
   {
    "line": 5,
    "name": "is_large",
    "names": {
     "total": "6",
     "n": "100",
     "is_large": "False"
    }
   }
  ]
 },
 "order_search": {
  "group": "patterns",
  "title": "Bags and boxes for 340 kg",
  "code": [
   "order_kg = 340",
   "found = False",
   "for bags in range(order_kg // 60 + 1):",
   "    left_kg = order_kg - bags * 60",
   "    if left_kg % 25 == 0:",
   "        found = True",
   "        break",
   "boxes = left_kg // 25"
  ],
  "steps": [
   {
    "line": 1,
    "name": "order_kg",
    "names": {
     "order_kg": "340"
    }
   },
   {
    "line": 2,
    "name": "found",
    "names": {
     "order_kg": "340",
     "found": "False"
    }
   },
   {
    "line": 3,
    "name": "bags",
    "iteration": 1,
    "last": 7,
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "0"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "0",
     "left_kg": "340"
    }
   },
   {
    "line": 5,
    "test": "left_kg % 25 == 0",
    "value": "False",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "0",
     "left_kg": "340"
    }
   },
   {
    "line": 3,
    "name": "bags",
    "iteration": 2,
    "last": 7,
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "1",
     "left_kg": "340"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "1",
     "left_kg": "280"
    }
   },
   {
    "line": 5,
    "test": "left_kg % 25 == 0",
    "value": "False",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "1",
     "left_kg": "280"
    }
   },
   {
    "line": 3,
    "name": "bags",
    "iteration": 3,
    "last": 7,
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "2",
     "left_kg": "280"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "2",
     "left_kg": "220"
    }
   },
   {
    "line": 5,
    "test": "left_kg % 25 == 0",
    "value": "False",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "2",
     "left_kg": "220"
    }
   },
   {
    "line": 3,
    "name": "bags",
    "iteration": 4,
    "last": 7,
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "3",
     "left_kg": "220"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "3",
     "left_kg": "160"
    }
   },
   {
    "line": 5,
    "test": "left_kg % 25 == 0",
    "value": "False",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "3",
     "left_kg": "160"
    }
   },
   {
    "line": 3,
    "name": "bags",
    "iteration": 5,
    "last": 7,
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "4",
     "left_kg": "160"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "4",
     "left_kg": "100"
    }
   },
   {
    "line": 5,
    "test": "left_kg % 25 == 0",
    "value": "True",
    "names": {
     "order_kg": "340",
     "found": "False",
     "bags": "4",
     "left_kg": "100"
    }
   },
   {
    "line": 6,
    "name": "found",
    "names": {
     "order_kg": "340",
     "found": "True",
     "bags": "4",
     "left_kg": "100"
    }
   },
   {
    "line": 7,
    "jump": "break",
    "loop": 3,
    "names": {
     "order_kg": "340",
     "found": "True",
     "bags": "4",
     "left_kg": "100"
    }
   },
   {
    "line": 8,
    "name": "boxes",
    "names": {
     "order_kg": "340",
     "found": "True",
     "bags": "4",
     "left_kg": "100",
     "boxes": "4"
    }
   }
  ]
 },
 "weekly_total": {
  "group": "patterns",
  "title": "The total of four days",
  "code": [
   "total_kg = 0",
   "for day in range(1, 5):",
   "    total_kg += day * 100",
   "average_kg = total_kg / 4"
  ],
  "steps": [
   {
    "line": 1,
    "name": "total_kg",
    "names": {
     "total_kg": "0"
    }
   },
   {
    "line": 2,
    "name": "day",
    "iteration": 1,
    "last": 3,
    "names": {
     "total_kg": "0",
     "day": "1"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "total_kg": "100",
     "day": "1"
    }
   },
   {
    "line": 2,
    "name": "day",
    "iteration": 2,
    "last": 3,
    "names": {
     "total_kg": "100",
     "day": "2"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "total_kg": "300",
     "day": "2"
    }
   },
   {
    "line": 2,
    "name": "day",
    "iteration": 3,
    "last": 3,
    "names": {
     "total_kg": "300",
     "day": "3"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "total_kg": "600",
     "day": "3"
    }
   },
   {
    "line": 2,
    "name": "day",
    "iteration": 4,
    "last": 3,
    "names": {
     "total_kg": "600",
     "day": "4"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "total_kg": "1000",
     "day": "4"
    }
   },
   {
    "line": 2,
    "over": "day",
    "iteration": 5,
    "last": 3,
    "names": {
     "total_kg": "1000",
     "day": "4"
    }
   },
   {
    "line": 4,
    "name": "average_kg",
    "names": {
     "total_kg": "1000",
     "day": "4",
     "average_kg": "250.0"
    }
   }
  ]
 },
 "forgets": {
  "group": "patterns",
  "title": "A total that forgets",
  "code": [
   "for day in range(1, 4):",
   "    total_kg = 0",
   "    total_kg += day * 100",
   "is_right = total_kg == 600"
  ],
  "steps": [
   {
    "line": 1,
    "name": "day",
    "iteration": 1,
    "last": 3,
    "names": {
     "day": "1"
    }
   },
   {
    "line": 2,
    "name": "total_kg",
    "names": {
     "day": "1",
     "total_kg": "0"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "day": "1",
     "total_kg": "100"
    }
   },
   {
    "line": 1,
    "name": "day",
    "iteration": 2,
    "last": 3,
    "names": {
     "day": "2",
     "total_kg": "100"
    }
   },
   {
    "line": 2,
    "name": "total_kg",
    "names": {
     "day": "2",
     "total_kg": "0"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "day": "2",
     "total_kg": "200"
    }
   },
   {
    "line": 1,
    "name": "day",
    "iteration": 3,
    "last": 3,
    "names": {
     "day": "3",
     "total_kg": "200"
    }
   },
   {
    "line": 2,
    "name": "total_kg",
    "names": {
     "day": "3",
     "total_kg": "0"
    }
   },
   {
    "line": 3,
    "name": "total_kg",
    "names": {
     "day": "3",
     "total_kg": "300"
    }
   },
   {
    "line": 1,
    "over": "day",
    "iteration": 4,
    "last": 3,
    "names": {
     "day": "3",
     "total_kg": "300"
    }
   },
   {
    "line": 4,
    "name": "is_right",
    "names": {
     "day": "3",
     "total_kg": "300",
     "is_right": "False"
    }
   }
  ]
 },
 "multiples": {
  "group": "patterns",
  "title": "Counting with a condition",
  "code": [
   "count = 0",
   "for n in range(2, 7):",
   "    if n % 3 == 0:",
   "        count += 1",
   "has_any = count > 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "count",
    "names": {
     "count": "0"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 4,
    "names": {
     "count": "0",
     "n": "2"
    }
   },
   {
    "line": 3,
    "test": "n % 3 == 0",
    "value": "False",
    "names": {
     "count": "0",
     "n": "2"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 4,
    "names": {
     "count": "0",
     "n": "3"
    }
   },
   {
    "line": 3,
    "test": "n % 3 == 0",
    "value": "True",
    "names": {
     "count": "0",
     "n": "3"
    }
   },
   {
    "line": 4,
    "name": "count",
    "names": {
     "count": "1",
     "n": "3"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 4,
    "names": {
     "count": "1",
     "n": "4"
    }
   },
   {
    "line": 3,
    "test": "n % 3 == 0",
    "value": "False",
    "names": {
     "count": "1",
     "n": "4"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 4,
    "last": 4,
    "names": {
     "count": "1",
     "n": "5"
    }
   },
   {
    "line": 3,
    "test": "n % 3 == 0",
    "value": "False",
    "names": {
     "count": "1",
     "n": "5"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 5,
    "last": 4,
    "names": {
     "count": "1",
     "n": "6"
    }
   },
   {
    "line": 3,
    "test": "n % 3 == 0",
    "value": "True",
    "names": {
     "count": "1",
     "n": "6"
    }
   },
   {
    "line": 4,
    "name": "count",
    "names": {
     "count": "2",
     "n": "6"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 6,
    "last": 4,
    "names": {
     "count": "2",
     "n": "6"
    }
   },
   {
    "line": 5,
    "name": "has_any",
    "names": {
     "count": "2",
     "n": "6",
     "has_any": "True"
    }
   }
  ]
 },
 "record": {
  "group": "patterns",
  "title": "The largest value",
  "code": [
   "largest = 0",
   "for n in range(1, 5):",
   "    value = n * (5 - n)",
   "    if value > largest:",
   "        largest = value"
  ],
  "steps": [
   {
    "line": 1,
    "name": "largest",
    "names": {
     "largest": "0"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 5,
    "names": {
     "largest": "0",
     "n": "1"
    }
   },
   {
    "line": 3,
    "name": "value",
    "names": {
     "largest": "0",
     "n": "1",
     "value": "4"
    }
   },
   {
    "line": 4,
    "test": "value > largest",
    "value": "True",
    "names": {
     "largest": "0",
     "n": "1",
     "value": "4"
    }
   },
   {
    "line": 5,
    "name": "largest",
    "names": {
     "largest": "4",
     "n": "1",
     "value": "4"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 5,
    "names": {
     "largest": "4",
     "n": "2",
     "value": "4"
    }
   },
   {
    "line": 3,
    "name": "value",
    "names": {
     "largest": "4",
     "n": "2",
     "value": "6"
    }
   },
   {
    "line": 4,
    "test": "value > largest",
    "value": "True",
    "names": {
     "largest": "4",
     "n": "2",
     "value": "6"
    }
   },
   {
    "line": 5,
    "name": "largest",
    "names": {
     "largest": "6",
     "n": "2",
     "value": "6"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 5,
    "names": {
     "largest": "6",
     "n": "3",
     "value": "6"
    }
   },
   {
    "line": 3,
    "name": "value",
    "names": {
     "largest": "6",
     "n": "3",
     "value": "6"
    }
   },
   {
    "line": 4,
    "test": "value > largest",
    "value": "False",
    "names": {
     "largest": "6",
     "n": "3",
     "value": "6"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 4,
    "last": 5,
    "names": {
     "largest": "6",
     "n": "4",
     "value": "6"
    }
   },
   {
    "line": 3,
    "name": "value",
    "names": {
     "largest": "6",
     "n": "4",
     "value": "4"
    }
   },
   {
    "line": 4,
    "test": "value > largest",
    "value": "False",
    "names": {
     "largest": "6",
     "n": "4",
     "value": "4"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 5,
    "last": 5,
    "names": {
     "largest": "6",
     "n": "4",
     "value": "4"
    }
   }
  ]
 },
 "divisor": {
  "group": "patterns",
  "title": "Looking for a divisor of 15",
  "code": [
   "found = False",
   "for n in range(2, 15):",
   "    if 15 % n == 0:",
   "        found = True",
   "        break",
   "other = 15 // n"
  ],
  "steps": [
   {
    "line": 1,
    "name": "found",
    "names": {
     "found": "False"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 5,
    "names": {
     "found": "False",
     "n": "2"
    }
   },
   {
    "line": 3,
    "test": "15 % n == 0",
    "value": "False",
    "names": {
     "found": "False",
     "n": "2"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 5,
    "names": {
     "found": "False",
     "n": "3"
    }
   },
   {
    "line": 3,
    "test": "15 % n == 0",
    "value": "True",
    "names": {
     "found": "False",
     "n": "3"
    }
   },
   {
    "line": 4,
    "name": "found",
    "names": {
     "found": "True",
     "n": "3"
    }
   },
   {
    "line": 5,
    "jump": "break",
    "loop": 2,
    "names": {
     "found": "True",
     "n": "3"
    }
   },
   {
    "line": 6,
    "name": "other",
    "names": {
     "found": "True",
     "n": "3",
     "other": "5"
    }
   }
  ]
 },
 "yard": {
  "group": "nested",
  "title": "Two rows with three places",
  "code": [
   "yard_kg = 0",
   "for row in range(1, 3):",
   "    row_kg = 0",
   "    for place in range(1, 4):",
   "        row_kg += place * 10",
   "    yard_kg += row_kg"
  ],
  "steps": [
   {
    "line": 1,
    "name": "yard_kg",
    "names": {
     "yard_kg": "0"
    }
   },
   {
    "line": 2,
    "name": "row",
    "iteration": 1,
    "last": 6,
    "names": {
     "yard_kg": "0",
     "row": "1"
    }
   },
   {
    "line": 3,
    "name": "row_kg",
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "0"
    }
   },
   {
    "line": 4,
    "name": "place",
    "iteration": 1,
    "last": 5,
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "0",
     "place": "1"
    }
   },
   {
    "line": 5,
    "name": "row_kg",
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "10",
     "place": "1"
    }
   },
   {
    "line": 4,
    "name": "place",
    "iteration": 2,
    "last": 5,
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "10",
     "place": "2"
    }
   },
   {
    "line": 5,
    "name": "row_kg",
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "30",
     "place": "2"
    }
   },
   {
    "line": 4,
    "name": "place",
    "iteration": 3,
    "last": 5,
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "30",
     "place": "3"
    }
   },
   {
    "line": 5,
    "name": "row_kg",
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 4,
    "over": "place",
    "iteration": 4,
    "last": 5,
    "names": {
     "yard_kg": "0",
     "row": "1",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 6,
    "name": "yard_kg",
    "names": {
     "yard_kg": "60",
     "row": "1",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 2,
    "name": "row",
    "iteration": 2,
    "last": 6,
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 3,
    "name": "row_kg",
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "0",
     "place": "3"
    }
   },
   {
    "line": 4,
    "name": "place",
    "iteration": 1,
    "last": 5,
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "0",
     "place": "1"
    }
   },
   {
    "line": 5,
    "name": "row_kg",
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "10",
     "place": "1"
    }
   },
   {
    "line": 4,
    "name": "place",
    "iteration": 2,
    "last": 5,
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "10",
     "place": "2"
    }
   },
   {
    "line": 5,
    "name": "row_kg",
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "30",
     "place": "2"
    }
   },
   {
    "line": 4,
    "name": "place",
    "iteration": 3,
    "last": 5,
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "30",
     "place": "3"
    }
   },
   {
    "line": 5,
    "name": "row_kg",
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 4,
    "over": "place",
    "iteration": 4,
    "last": 5,
    "names": {
     "yard_kg": "60",
     "row": "2",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 6,
    "name": "yard_kg",
    "names": {
     "yard_kg": "120",
     "row": "2",
     "row_kg": "60",
     "place": "3"
    }
   },
   {
    "line": 2,
    "over": "row",
    "iteration": 3,
    "last": 6,
    "names": {
     "yard_kg": "120",
     "row": "2",
     "row_kg": "60",
     "place": "3"
    }
   }
  ]
 },
 "pairs": {
  "group": "nested",
  "title": "Pairs of numbers",
  "code": [
   "total = 0",
   "for a in range(1, 3):",
   "    for b in range(2):",
   "        total += a",
   "is_six = total == 6"
  ],
  "steps": [
   {
    "line": 1,
    "name": "total",
    "names": {
     "total": "0"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 1,
    "last": 4,
    "names": {
     "total": "0",
     "a": "1"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 1,
    "last": 4,
    "names": {
     "total": "0",
     "a": "1",
     "b": "0"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "total": "1",
     "a": "1",
     "b": "0"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 2,
    "last": 4,
    "names": {
     "total": "1",
     "a": "1",
     "b": "1"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "total": "2",
     "a": "1",
     "b": "1"
    }
   },
   {
    "line": 3,
    "over": "b",
    "iteration": 3,
    "last": 4,
    "names": {
     "total": "2",
     "a": "1",
     "b": "1"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 2,
    "last": 4,
    "names": {
     "total": "2",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 1,
    "last": 4,
    "names": {
     "total": "2",
     "a": "2",
     "b": "0"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "total": "4",
     "a": "2",
     "b": "0"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 2,
    "last": 4,
    "names": {
     "total": "4",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "total": "6",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 3,
    "over": "b",
    "iteration": 3,
    "last": 4,
    "names": {
     "total": "6",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 2,
    "over": "a",
    "iteration": 3,
    "last": 4,
    "names": {
     "total": "6",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 5,
    "name": "is_six",
    "names": {
     "total": "6",
     "a": "2",
     "b": "1",
     "is_six": "True"
    }
   }
  ]
 },
 "stairs": {
  "group": "nested",
  "title": "A staircase",
  "code": [
   "stars = 0",
   "for row in range(1, 4):",
   "    for place in range(row):",
   "        stars += 1"
  ],
  "steps": [
   {
    "line": 1,
    "name": "stars",
    "names": {
     "stars": "0"
    }
   },
   {
    "line": 2,
    "name": "row",
    "iteration": 1,
    "last": 4,
    "names": {
     "stars": "0",
     "row": "1"
    }
   },
   {
    "line": 3,
    "name": "place",
    "iteration": 1,
    "last": 4,
    "names": {
     "stars": "0",
     "row": "1",
     "place": "0"
    }
   },
   {
    "line": 4,
    "name": "stars",
    "names": {
     "stars": "1",
     "row": "1",
     "place": "0"
    }
   },
   {
    "line": 3,
    "over": "place",
    "iteration": 2,
    "last": 4,
    "names": {
     "stars": "1",
     "row": "1",
     "place": "0"
    }
   },
   {
    "line": 2,
    "name": "row",
    "iteration": 2,
    "last": 4,
    "names": {
     "stars": "1",
     "row": "2",
     "place": "0"
    }
   },
   {
    "line": 3,
    "name": "place",
    "iteration": 1,
    "last": 4,
    "names": {
     "stars": "1",
     "row": "2",
     "place": "0"
    }
   },
   {
    "line": 4,
    "name": "stars",
    "names": {
     "stars": "2",
     "row": "2",
     "place": "0"
    }
   },
   {
    "line": 3,
    "name": "place",
    "iteration": 2,
    "last": 4,
    "names": {
     "stars": "2",
     "row": "2",
     "place": "1"
    }
   },
   {
    "line": 4,
    "name": "stars",
    "names": {
     "stars": "3",
     "row": "2",
     "place": "1"
    }
   },
   {
    "line": 3,
    "over": "place",
    "iteration": 3,
    "last": 4,
    "names": {
     "stars": "3",
     "row": "2",
     "place": "1"
    }
   },
   {
    "line": 2,
    "name": "row",
    "iteration": 3,
    "last": 4,
    "names": {
     "stars": "3",
     "row": "3",
     "place": "1"
    }
   },
   {
    "line": 3,
    "name": "place",
    "iteration": 1,
    "last": 4,
    "names": {
     "stars": "3",
     "row": "3",
     "place": "0"
    }
   },
   {
    "line": 4,
    "name": "stars",
    "names": {
     "stars": "4",
     "row": "3",
     "place": "0"
    }
   },
   {
    "line": 3,
    "name": "place",
    "iteration": 2,
    "last": 4,
    "names": {
     "stars": "4",
     "row": "3",
     "place": "1"
    }
   },
   {
    "line": 4,
    "name": "stars",
    "names": {
     "stars": "5",
     "row": "3",
     "place": "1"
    }
   },
   {
    "line": 3,
    "name": "place",
    "iteration": 3,
    "last": 4,
    "names": {
     "stars": "5",
     "row": "3",
     "place": "2"
    }
   },
   {
    "line": 4,
    "name": "stars",
    "names": {
     "stars": "6",
     "row": "3",
     "place": "2"
    }
   },
   {
    "line": 3,
    "over": "place",
    "iteration": 4,
    "last": 4,
    "names": {
     "stars": "6",
     "row": "3",
     "place": "2"
    }
   },
   {
    "line": 2,
    "over": "row",
    "iteration": 4,
    "last": 4,
    "names": {
     "stars": "6",
     "row": "3",
     "place": "2"
    }
   }
  ]
 },
 "two_counters": {
  "group": "nested",
  "title": "Two counters",
  "code": [
   "total = 0",
   "for a in range(1, 4):",
   "    count = 0",
   "    for b in range(2):",
   "        count += 1",
   "    total += count"
  ],
  "steps": [
   {
    "line": 1,
    "name": "total",
    "names": {
     "total": "0"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 1,
    "last": 6,
    "names": {
     "total": "0",
     "a": "1"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "total": "0",
     "a": "1",
     "count": "0"
    }
   },
   {
    "line": 4,
    "name": "b",
    "iteration": 1,
    "last": 5,
    "names": {
     "total": "0",
     "a": "1",
     "count": "0",
     "b": "0"
    }
   },
   {
    "line": 5,
    "name": "count",
    "names": {
     "total": "0",
     "a": "1",
     "count": "1",
     "b": "0"
    }
   },
   {
    "line": 4,
    "name": "b",
    "iteration": 2,
    "last": 5,
    "names": {
     "total": "0",
     "a": "1",
     "count": "1",
     "b": "1"
    }
   },
   {
    "line": 5,
    "name": "count",
    "names": {
     "total": "0",
     "a": "1",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 4,
    "over": "b",
    "iteration": 3,
    "last": 5,
    "names": {
     "total": "0",
     "a": "1",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "total": "2",
     "a": "1",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 2,
    "last": 6,
    "names": {
     "total": "2",
     "a": "2",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "total": "2",
     "a": "2",
     "count": "0",
     "b": "1"
    }
   },
   {
    "line": 4,
    "name": "b",
    "iteration": 1,
    "last": 5,
    "names": {
     "total": "2",
     "a": "2",
     "count": "0",
     "b": "0"
    }
   },
   {
    "line": 5,
    "name": "count",
    "names": {
     "total": "2",
     "a": "2",
     "count": "1",
     "b": "0"
    }
   },
   {
    "line": 4,
    "name": "b",
    "iteration": 2,
    "last": 5,
    "names": {
     "total": "2",
     "a": "2",
     "count": "1",
     "b": "1"
    }
   },
   {
    "line": 5,
    "name": "count",
    "names": {
     "total": "2",
     "a": "2",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 4,
    "over": "b",
    "iteration": 3,
    "last": 5,
    "names": {
     "total": "2",
     "a": "2",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "total": "4",
     "a": "2",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 3,
    "last": 6,
    "names": {
     "total": "4",
     "a": "3",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "total": "4",
     "a": "3",
     "count": "0",
     "b": "1"
    }
   },
   {
    "line": 4,
    "name": "b",
    "iteration": 1,
    "last": 5,
    "names": {
     "total": "4",
     "a": "3",
     "count": "0",
     "b": "0"
    }
   },
   {
    "line": 5,
    "name": "count",
    "names": {
     "total": "4",
     "a": "3",
     "count": "1",
     "b": "0"
    }
   },
   {
    "line": 4,
    "name": "b",
    "iteration": 2,
    "last": 5,
    "names": {
     "total": "4",
     "a": "3",
     "count": "1",
     "b": "1"
    }
   },
   {
    "line": 5,
    "name": "count",
    "names": {
     "total": "4",
     "a": "3",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 4,
    "over": "b",
    "iteration": 3,
    "last": 5,
    "names": {
     "total": "4",
     "a": "3",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "total": "6",
     "a": "3",
     "count": "2",
     "b": "1"
    }
   },
   {
    "line": 2,
    "over": "a",
    "iteration": 4,
    "last": 6,
    "names": {
     "total": "6",
     "a": "3",
     "count": "2",
     "b": "1"
    }
   }
  ]
 },
 "inner_break": {
  "group": "nested",
  "title": "Leaving the inner loop",
  "code": [
   "count = 0",
   "for a in range(1, 3):",
   "    for b in range(1, 4):",
   "        if b > a:",
   "            break",
   "        count += 1"
  ],
  "steps": [
   {
    "line": 1,
    "name": "count",
    "names": {
     "count": "0"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 1,
    "last": 6,
    "names": {
     "count": "0",
     "a": "1"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 1,
    "last": 6,
    "names": {
     "count": "0",
     "a": "1",
     "b": "1"
    }
   },
   {
    "line": 4,
    "test": "b > a",
    "value": "False",
    "names": {
     "count": "0",
     "a": "1",
     "b": "1"
    }
   },
   {
    "line": 6,
    "name": "count",
    "names": {
     "count": "1",
     "a": "1",
     "b": "1"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 2,
    "last": 6,
    "names": {
     "count": "1",
     "a": "1",
     "b": "2"
    }
   },
   {
    "line": 4,
    "test": "b > a",
    "value": "True",
    "names": {
     "count": "1",
     "a": "1",
     "b": "2"
    }
   },
   {
    "line": 5,
    "jump": "break",
    "loop": 3,
    "names": {
     "count": "1",
     "a": "1",
     "b": "2"
    }
   },
   {
    "line": 2,
    "name": "a",
    "iteration": 2,
    "last": 6,
    "names": {
     "count": "1",
     "a": "2",
     "b": "2"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 1,
    "last": 6,
    "names": {
     "count": "1",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 4,
    "test": "b > a",
    "value": "False",
    "names": {
     "count": "1",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 6,
    "name": "count",
    "names": {
     "count": "2",
     "a": "2",
     "b": "1"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 2,
    "last": 6,
    "names": {
     "count": "2",
     "a": "2",
     "b": "2"
    }
   },
   {
    "line": 4,
    "test": "b > a",
    "value": "False",
    "names": {
     "count": "2",
     "a": "2",
     "b": "2"
    }
   },
   {
    "line": 6,
    "name": "count",
    "names": {
     "count": "3",
     "a": "2",
     "b": "2"
    }
   },
   {
    "line": 3,
    "name": "b",
    "iteration": 3,
    "last": 6,
    "names": {
     "count": "3",
     "a": "2",
     "b": "3"
    }
   },
   {
    "line": 4,
    "test": "b > a",
    "value": "True",
    "names": {
     "count": "3",
     "a": "2",
     "b": "3"
    }
   },
   {
    "line": 5,
    "jump": "break",
    "loop": 3,
    "names": {
     "count": "3",
     "a": "2",
     "b": "3"
    }
   },
   {
    "line": 2,
    "over": "a",
    "iteration": 3,
    "last": 6,
    "names": {
     "count": "3",
     "a": "2",
     "b": "3"
    }
   }
  ]
 }
};
