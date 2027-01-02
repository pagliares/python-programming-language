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
 },
 "no_hyphens": {
  "group": "text",
  "title": "Without the hyphens",
  "code": [
   "code = \"SC-27\"",
   "plain = \"\"",
   "for character in code:",
   "    if character != \"-\":",
   "        plain += character",
   "length = len(plain)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "'SC-27'"
    }
   },
   {
    "line": 2,
    "name": "plain",
    "names": {
     "code": "'SC-27'",
     "plain": "''"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 1,
    "last": 5,
    "names": {
     "code": "'SC-27'",
     "plain": "''",
     "character": "'S'"
    }
   },
   {
    "line": 4,
    "test": "character != \"-\"",
    "value": "True",
    "names": {
     "code": "'SC-27'",
     "plain": "''",
     "character": "'S'"
    }
   },
   {
    "line": 5,
    "name": "plain",
    "names": {
     "code": "'SC-27'",
     "plain": "'S'",
     "character": "'S'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 2,
    "last": 5,
    "names": {
     "code": "'SC-27'",
     "plain": "'S'",
     "character": "'C'"
    }
   },
   {
    "line": 4,
    "test": "character != \"-\"",
    "value": "True",
    "names": {
     "code": "'SC-27'",
     "plain": "'S'",
     "character": "'C'"
    }
   },
   {
    "line": 5,
    "name": "plain",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC'",
     "character": "'C'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 3,
    "last": 5,
    "names": {
     "code": "'SC-27'",
     "plain": "'SC'",
     "character": "'-'"
    }
   },
   {
    "line": 4,
    "test": "character != \"-\"",
    "value": "False",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC'",
     "character": "'-'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 4,
    "last": 5,
    "names": {
     "code": "'SC-27'",
     "plain": "'SC'",
     "character": "'2'"
    }
   },
   {
    "line": 4,
    "test": "character != \"-\"",
    "value": "True",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC'",
     "character": "'2'"
    }
   },
   {
    "line": 5,
    "name": "plain",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC2'",
     "character": "'2'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 5,
    "last": 5,
    "names": {
     "code": "'SC-27'",
     "plain": "'SC2'",
     "character": "'7'"
    }
   },
   {
    "line": 4,
    "test": "character != \"-\"",
    "value": "True",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC2'",
     "character": "'7'"
    }
   },
   {
    "line": 5,
    "name": "plain",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC27'",
     "character": "'7'"
    }
   },
   {
    "line": 3,
    "over": "character",
    "iteration": 6,
    "last": 5,
    "names": {
     "code": "'SC-27'",
     "plain": "'SC27'",
     "character": "'7'"
    }
   },
   {
    "line": 6,
    "name": "length",
    "names": {
     "code": "'SC-27'",
     "plain": "'SC27'",
     "character": "'7'",
     "length": "4"
    }
   }
  ]
 },
 "swap_letter": {
  "group": "text",
  "title": "Exchanging one letter",
  "code": [
   "code = \"SC-27-V\"",
   "letter = code[6]",
   "year = code[3:5]",
   "code = code[:6] + \"N\"",
   "last = code[-1]",
   "is_natural = last == \"N\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "'SC-27-V'"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "names": {
     "code": "'SC-27-V'",
     "letter": "'V'"
    }
   },
   {
    "line": 3,
    "name": "year",
    "names": {
     "code": "'SC-27-V'",
     "letter": "'V'",
     "year": "'27'"
    }
   },
   {
    "line": 4,
    "name": "code",
    "names": {
     "code": "'SC-27-N'",
     "letter": "'V'",
     "year": "'27'"
    }
   },
   {
    "line": 5,
    "name": "last",
    "names": {
     "code": "'SC-27-N'",
     "letter": "'V'",
     "year": "'27'",
     "last": "'N'"
    }
   },
   {
    "line": 6,
    "name": "is_natural",
    "names": {
     "code": "'SC-27-N'",
     "letter": "'V'",
     "year": "'27'",
     "last": "'N'",
     "is_natural": "True"
    }
   }
  ]
 },
 "slices": {
  "group": "text",
  "title": "Slices of a word",
  "code": [
   "word = \"harvest\"",
   "start = word[:3]",
   "middle = word[2:5]",
   "end = word[-2:]",
   "size = len(middle)",
   "both = start + end"
  ],
  "steps": [
   {
    "line": 1,
    "name": "word",
    "names": {
     "word": "'harvest'"
    }
   },
   {
    "line": 2,
    "name": "start",
    "names": {
     "word": "'harvest'",
     "start": "'har'"
    }
   },
   {
    "line": 3,
    "name": "middle",
    "names": {
     "word": "'harvest'",
     "start": "'har'",
     "middle": "'rve'"
    }
   },
   {
    "line": 4,
    "name": "end",
    "names": {
     "word": "'harvest'",
     "start": "'har'",
     "middle": "'rve'",
     "end": "'st'"
    }
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "word": "'harvest'",
     "start": "'har'",
     "middle": "'rve'",
     "end": "'st'",
     "size": "3"
    }
   },
   {
    "line": 6,
    "name": "both",
    "names": {
     "word": "'harvest'",
     "start": "'har'",
     "middle": "'rve'",
     "end": "'st'",
     "size": "3",
     "both": "'harst'"
    }
   }
  ]
 },
 "backwards": {
  "group": "text",
  "title": "Backwards",
  "code": [
   "word = \"bag\"",
   "result = \"\"",
   "for letter in word:",
   "    result = letter + result",
   "is_same = result == word"
  ],
  "steps": [
   {
    "line": 1,
    "name": "word",
    "names": {
     "word": "'bag'"
    }
   },
   {
    "line": 2,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "''"
    }
   },
   {
    "line": 3,
    "name": "letter",
    "iteration": 1,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "''",
     "letter": "'b'"
    }
   },
   {
    "line": 4,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "'b'",
     "letter": "'b'"
    }
   },
   {
    "line": 3,
    "name": "letter",
    "iteration": 2,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "'b'",
     "letter": "'a'"
    }
   },
   {
    "line": 4,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "'ab'",
     "letter": "'a'"
    }
   },
   {
    "line": 3,
    "name": "letter",
    "iteration": 3,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "'ab'",
     "letter": "'g'"
    }
   },
   {
    "line": 4,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "'gab'",
     "letter": "'g'"
    }
   },
   {
    "line": 3,
    "over": "letter",
    "iteration": 4,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "'gab'",
     "letter": "'g'"
    }
   },
   {
    "line": 5,
    "name": "is_same",
    "names": {
     "word": "'bag'",
     "result": "'gab'",
     "letter": "'g'",
     "is_same": "False"
    }
   }
  ]
 },
 "position": {
  "group": "text",
  "title": "Where is the hyphen?",
  "code": [
   "code = \"SC-7\"",
   "position = -1",
   "for i in range(len(code)):",
   "    if code[i] == \"-\":",
   "        position = i",
   "        break",
   "number = code[position + 1:]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "'SC-7'"
    }
   },
   {
    "line": 2,
    "name": "position",
    "names": {
     "code": "'SC-7'",
     "position": "-1"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 1,
    "last": 6,
    "names": {
     "code": "'SC-7'",
     "position": "-1",
     "i": "0"
    }
   },
   {
    "line": 4,
    "test": "code[i] == \"-\"",
    "value": "False",
    "names": {
     "code": "'SC-7'",
     "position": "-1",
     "i": "0"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 2,
    "last": 6,
    "names": {
     "code": "'SC-7'",
     "position": "-1",
     "i": "1"
    }
   },
   {
    "line": 4,
    "test": "code[i] == \"-\"",
    "value": "False",
    "names": {
     "code": "'SC-7'",
     "position": "-1",
     "i": "1"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 3,
    "last": 6,
    "names": {
     "code": "'SC-7'",
     "position": "-1",
     "i": "2"
    }
   },
   {
    "line": 4,
    "test": "code[i] == \"-\"",
    "value": "True",
    "names": {
     "code": "'SC-7'",
     "position": "-1",
     "i": "2"
    }
   },
   {
    "line": 5,
    "name": "position",
    "names": {
     "code": "'SC-7'",
     "position": "2",
     "i": "2"
    }
   },
   {
    "line": 6,
    "jump": "break",
    "loop": 3,
    "names": {
     "code": "'SC-7'",
     "position": "2",
     "i": "2"
    }
   },
   {
    "line": 7,
    "name": "number",
    "names": {
     "code": "'SC-7'",
     "position": "2",
     "i": "2",
     "number": "'7'"
    }
   }
  ]
 },
 "digits_only": {
  "group": "text",
  "title": "Only the digits",
  "code": [
   "code = \"N-08\"",
   "digits = \"\"",
   "for character in code:",
   "    if character in \"0123456789\":",
   "        digits += character",
   "number = int(digits)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "'N-08'"
    }
   },
   {
    "line": 2,
    "name": "digits",
    "names": {
     "code": "'N-08'",
     "digits": "''"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 1,
    "last": 5,
    "names": {
     "code": "'N-08'",
     "digits": "''",
     "character": "'N'"
    }
   },
   {
    "line": 4,
    "test": "character in \"0123456789\"",
    "value": "False",
    "names": {
     "code": "'N-08'",
     "digits": "''",
     "character": "'N'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 2,
    "last": 5,
    "names": {
     "code": "'N-08'",
     "digits": "''",
     "character": "'-'"
    }
   },
   {
    "line": 4,
    "test": "character in \"0123456789\"",
    "value": "False",
    "names": {
     "code": "'N-08'",
     "digits": "''",
     "character": "'-'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 3,
    "last": 5,
    "names": {
     "code": "'N-08'",
     "digits": "''",
     "character": "'0'"
    }
   },
   {
    "line": 4,
    "test": "character in \"0123456789\"",
    "value": "True",
    "names": {
     "code": "'N-08'",
     "digits": "''",
     "character": "'0'"
    }
   },
   {
    "line": 5,
    "name": "digits",
    "names": {
     "code": "'N-08'",
     "digits": "'0'",
     "character": "'0'"
    }
   },
   {
    "line": 3,
    "name": "character",
    "iteration": 4,
    "last": 5,
    "names": {
     "code": "'N-08'",
     "digits": "'0'",
     "character": "'8'"
    }
   },
   {
    "line": 4,
    "test": "character in \"0123456789\"",
    "value": "True",
    "names": {
     "code": "'N-08'",
     "digits": "'0'",
     "character": "'8'"
    }
   },
   {
    "line": 5,
    "name": "digits",
    "names": {
     "code": "'N-08'",
     "digits": "'08'",
     "character": "'8'"
    }
   },
   {
    "line": 3,
    "over": "character",
    "iteration": 5,
    "last": 5,
    "names": {
     "code": "'N-08'",
     "digits": "'08'",
     "character": "'8'"
    }
   },
   {
    "line": 6,
    "name": "number",
    "names": {
     "code": "'N-08'",
     "digits": "'08'",
     "character": "'8'",
     "number": "8"
    }
   }
  ]
 },
 "clean_code": {
  "group": "methods",
  "title": "Repairing a code",
  "code": [
   "typed = \" sc-27-n-147 \"",
   "code = typed.strip()",
   "code = code.upper()",
   "number = code[8:]",
   "number = number.zfill(4)",
   "code = code[:8] + number"
  ],
  "steps": [
   {
    "line": 1,
    "name": "typed",
    "names": {
     "typed": "' sc-27-n-147 '"
    }
   },
   {
    "line": 2,
    "name": "code",
    "names": {
     "typed": "' sc-27-n-147 '",
     "code": "'sc-27-n-147'"
    }
   },
   {
    "line": 3,
    "name": "code",
    "names": {
     "typed": "' sc-27-n-147 '",
     "code": "'SC-27-N-147'"
    }
   },
   {
    "line": 4,
    "name": "number",
    "names": {
     "typed": "' sc-27-n-147 '",
     "code": "'SC-27-N-147'",
     "number": "'147'"
    }
   },
   {
    "line": 5,
    "name": "number",
    "names": {
     "typed": "' sc-27-n-147 '",
     "code": "'SC-27-N-147'",
     "number": "'0147'"
    }
   },
   {
    "line": 6,
    "name": "code",
    "names": {
     "typed": "' sc-27-n-147 '",
     "code": "'SC-27-N-0147'",
     "number": "'0147'"
    }
   }
  ]
 },
 "first_name": {
  "group": "methods",
  "title": "The first name",
  "code": [
   "producer = \"Ana Prado\"",
   "space = producer.find(\" \")",
   "first = producer[:space]",
   "last = producer[space + 1:]",
   "label = last.upper() + \", \" + first"
  ],
  "steps": [
   {
    "line": 1,
    "name": "producer",
    "names": {
     "producer": "'Ana Prado'"
    }
   },
   {
    "line": 2,
    "name": "space",
    "names": {
     "producer": "'Ana Prado'",
     "space": "3"
    }
   },
   {
    "line": 3,
    "name": "first",
    "names": {
     "producer": "'Ana Prado'",
     "space": "3",
     "first": "'Ana'"
    }
   },
   {
    "line": 4,
    "name": "last",
    "names": {
     "producer": "'Ana Prado'",
     "space": "3",
     "first": "'Ana'",
     "last": "'Prado'"
    }
   },
   {
    "line": 5,
    "name": "label",
    "names": {
     "producer": "'Ana Prado'",
     "space": "3",
     "first": "'Ana'",
     "last": "'Prado'",
     "label": "'PRADO, Ana'"
    }
   }
  ]
 },
 "lost": {
  "group": "methods",
  "title": "A lost result",
  "code": [
   "code = \" n-8 \"",
   "code.strip()",
   "length = len(code)",
   "code = code.strip()",
   "length = len(code)",
   "code = code.replace(\"-\", \"\")"
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "' n-8 '"
    }
   },
   {
    "line": 2,
    "lost": "'n-8'",
    "names": {
     "code": "' n-8 '"
    }
   },
   {
    "line": 3,
    "name": "length",
    "names": {
     "code": "' n-8 '",
     "length": "5"
    }
   },
   {
    "line": 4,
    "name": "code",
    "names": {
     "code": "'n-8'",
     "length": "5"
    }
   },
   {
    "line": 5,
    "name": "length",
    "names": {
     "code": "'n-8'",
     "length": "3"
    }
   },
   {
    "line": 6,
    "name": "code",
    "names": {
     "code": "'n8'",
     "length": "3"
    }
   }
  ]
 },
 "not_found": {
  "group": "methods",
  "title": "The trap of -1",
  "code": [
   "producer = \"Helena\"",
   "space = producer.find(\" \")",
   "first = producer[:space]",
   "is_right = first == \"Helena\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "producer",
    "names": {
     "producer": "'Helena'"
    }
   },
   {
    "line": 2,
    "name": "space",
    "names": {
     "producer": "'Helena'",
     "space": "-1"
    }
   },
   {
    "line": 3,
    "name": "first",
    "names": {
     "producer": "'Helena'",
     "space": "-1",
     "first": "'Helen'"
    }
   },
   {
    "line": 4,
    "name": "is_right",
    "names": {
     "producer": "'Helena'",
     "space": "-1",
     "first": "'Helen'",
     "is_right": "False"
    }
   }
  ]
 },
 "comma": {
  "group": "methods",
  "title": "A decimal with a comma",
  "code": [
   "typed = \"1.250,5\"",
   "text = typed.replace(\".\", \"\")",
   "text = text.replace(\",\", \".\")",
   "weight_kg = float(text)",
   "label = f\"{weight_kg:.2f} kg\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "typed",
    "names": {
     "typed": "'1.250,5'"
    }
   },
   {
    "line": 2,
    "name": "text",
    "names": {
     "typed": "'1.250,5'",
     "text": "'1250,5'"
    }
   },
   {
    "line": 3,
    "name": "text",
    "names": {
     "typed": "'1.250,5'",
     "text": "'1250.5'"
    }
   },
   {
    "line": 4,
    "name": "weight_kg",
    "names": {
     "typed": "'1.250,5'",
     "text": "'1250.5'",
     "weight_kg": "1250.5"
    }
   },
   {
    "line": 5,
    "name": "label",
    "names": {
     "typed": "'1.250,5'",
     "text": "'1250.5'",
     "weight_kg": "1250.5",
     "label": "'1250.50 kg'"
    }
   }
  ]
 },
 "formats": {
  "group": "methods",
  "title": "Zeros and spaces",
  "code": [
   "number = 32",
   "code = f\"{number:04}\"",
   "row = f\"{number:>5}\"",
   "is_text = code == \"0032\"",
   "is_long = len(row) > len(code)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "number",
    "names": {
     "number": "32"
    }
   },
   {
    "line": 2,
    "name": "code",
    "names": {
     "number": "32",
     "code": "'0032'"
    }
   },
   {
    "line": 3,
    "name": "row",
    "names": {
     "number": "32",
     "code": "'0032'",
     "row": "'   32'"
    }
   },
   {
    "line": 4,
    "name": "is_text",
    "names": {
     "number": "32",
     "code": "'0032'",
     "row": "'   32'",
     "is_text": "True"
    }
   },
   {
    "line": 5,
    "name": "is_long",
    "names": {
     "number": "32",
     "code": "'0032'",
     "row": "'   32'",
     "is_text": "True",
     "is_long": "True"
    }
   }
  ]
 },
 "my_int": {
  "group": "unicode",
  "title": "From a text to a number",
  "code": [
   "value = 0",
   "for character in \"307\":",
   "    digit = ord(character) - ord(\"0\")",
   "    value = value * 10 + digit"
  ],
  "steps": [
   {
    "line": 1,
    "name": "value",
    "names": {
     "value": "0"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 1,
    "last": 4,
    "names": {
     "value": "0",
     "character": "'3'"
    }
   },
   {
    "line": 3,
    "name": "digit",
    "names": {
     "value": "0",
     "character": "'3'",
     "digit": "3"
    }
   },
   {
    "line": 4,
    "name": "value",
    "names": {
     "value": "3",
     "character": "'3'",
     "digit": "3"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 2,
    "last": 4,
    "names": {
     "value": "3",
     "character": "'0'",
     "digit": "3"
    }
   },
   {
    "line": 3,
    "name": "digit",
    "names": {
     "value": "3",
     "character": "'0'",
     "digit": "0"
    }
   },
   {
    "line": 4,
    "name": "value",
    "names": {
     "value": "30",
     "character": "'0'",
     "digit": "0"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 3,
    "last": 4,
    "names": {
     "value": "30",
     "character": "'7'",
     "digit": "0"
    }
   },
   {
    "line": 3,
    "name": "digit",
    "names": {
     "value": "30",
     "character": "'7'",
     "digit": "7"
    }
   },
   {
    "line": 4,
    "name": "value",
    "names": {
     "value": "307",
     "character": "'7'",
     "digit": "7"
    }
   },
   {
    "line": 2,
    "over": "character",
    "iteration": 4,
    "last": 4,
    "names": {
     "value": "307",
     "character": "'7'",
     "digit": "7"
    }
   }
  ]
 },
 "next_letter": {
  "group": "unicode",
  "title": "Three letters ahead",
  "code": [
   "letter = \"B\"",
   "number = ord(letter)",
   "number += 3",
   "letter = chr(number)",
   "is_uppercase = letter < \"a\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "letter",
    "names": {
     "letter": "'B'"
    }
   },
   {
    "line": 2,
    "name": "number",
    "names": {
     "letter": "'B'",
     "number": "66"
    }
   },
   {
    "line": 3,
    "name": "number",
    "names": {
     "letter": "'B'",
     "number": "69"
    }
   },
   {
    "line": 4,
    "name": "letter",
    "names": {
     "letter": "'E'",
     "number": "69"
    }
   },
   {
    "line": 5,
    "name": "is_uppercase",
    "names": {
     "letter": "'E'",
     "number": "69",
     "is_uppercase": "True"
    }
   }
  ]
 },
 "alphabet": {
  "group": "unicode",
  "title": "A piece of the alphabet",
  "code": [
   "letters = \"\"",
   "for n in range(ord(\"A\"), ord(\"D\")):",
   "    letters += chr(n)",
   "size = len(letters)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "letters",
    "names": {
     "letters": "''"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 3,
    "names": {
     "letters": "''",
     "n": "65"
    }
   },
   {
    "line": 3,
    "name": "letters",
    "names": {
     "letters": "'A'",
     "n": "65"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 3,
    "names": {
     "letters": "'A'",
     "n": "66"
    }
   },
   {
    "line": 3,
    "name": "letters",
    "names": {
     "letters": "'AB'",
     "n": "66"
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 3,
    "names": {
     "letters": "'AB'",
     "n": "67"
    }
   },
   {
    "line": 3,
    "name": "letters",
    "names": {
     "letters": "'ABC'",
     "n": "67"
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 4,
    "last": 3,
    "names": {
     "letters": "'ABC'",
     "n": "67"
    }
   },
   {
    "line": 4,
    "name": "size",
    "names": {
     "letters": "'ABC'",
     "n": "67",
     "size": "3"
    }
   }
  ]
 },
 "go_round": {
  "group": "unicode",
  "title": "After Z comes A",
  "code": [
   "position = ord(\"Z\") - ord(\"A\")",
   "position = position + 1",
   "position = position % 26",
   "letter = chr(ord(\"A\") + position)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "position",
    "names": {
     "position": "25"
    }
   },
   {
    "line": 2,
    "name": "position",
    "names": {
     "position": "26"
    }
   },
   {
    "line": 3,
    "name": "position",
    "names": {
     "position": "0"
    }
   },
   {
    "line": 4,
    "name": "letter",
    "names": {
     "position": "0",
     "letter": "'A'"
    }
   }
  ]
 },
 "bytes": {
  "group": "paths",
  "title": "Characters and bytes",
  "code": [
   "name = \"Jos\u00e9\"",
   "data = name.encode(\"utf-8\")",
   "a = len(name)",
   "b = len(data)",
   "last = data[-1]",
   "is_same = data.decode(\"utf-8\") == name"
  ],
  "steps": [
   {
    "line": 1,
    "name": "name",
    "names": {
     "name": "'Jos\u00e9'"
    }
   },
   {
    "line": 2,
    "name": "data",
    "names": {
     "name": "'Jos\u00e9'",
     "data": "b'Jos\\xc3\\xa9'"
    }
   },
   {
    "line": 3,
    "name": "a",
    "names": {
     "name": "'Jos\u00e9'",
     "data": "b'Jos\\xc3\\xa9'",
     "a": "4"
    }
   },
   {
    "line": 4,
    "name": "b",
    "names": {
     "name": "'Jos\u00e9'",
     "data": "b'Jos\\xc3\\xa9'",
     "a": "4",
     "b": "5"
    }
   },
   {
    "line": 5,
    "name": "last",
    "names": {
     "name": "'Jos\u00e9'",
     "data": "b'Jos\\xc3\\xa9'",
     "a": "4",
     "b": "5",
     "last": "169"
    }
   },
   {
    "line": 6,
    "name": "is_same",
    "names": {
     "name": "'Jos\u00e9'",
     "data": "b'Jos\\xc3\\xa9'",
     "a": "4",
     "b": "5",
     "last": "169",
     "is_same": "True"
    }
   }
  ]
 },
 "count_bug": {
  "group": "debug",
  "title": "Counting the digits",
  "code": [
   "count = 0",
   "for character in \"A12\":",
   "    if character.isdigit():",
   "        count = 1",
   "is_right = count == 2"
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
    "name": "character",
    "iteration": 1,
    "last": 4,
    "names": {
     "count": "0",
     "character": "'A'"
    }
   },
   {
    "line": 3,
    "test": "character.isdigit()",
    "value": "False",
    "names": {
     "count": "0",
     "character": "'A'"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 2,
    "last": 4,
    "names": {
     "count": "0",
     "character": "'1'"
    }
   },
   {
    "line": 3,
    "test": "character.isdigit()",
    "value": "True",
    "names": {
     "count": "0",
     "character": "'1'"
    }
   },
   {
    "line": 4,
    "name": "count",
    "names": {
     "count": "1",
     "character": "'1'"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 3,
    "last": 4,
    "names": {
     "count": "1",
     "character": "'2'"
    }
   },
   {
    "line": 3,
    "test": "character.isdigit()",
    "value": "True",
    "names": {
     "count": "1",
     "character": "'2'"
    }
   },
   {
    "line": 4,
    "name": "count",
    "names": {
     "count": "1",
     "character": "'2'"
    }
   },
   {
    "line": 2,
    "over": "character",
    "iteration": 4,
    "last": 4,
    "names": {
     "count": "1",
     "character": "'2'"
    }
   },
   {
    "line": 5,
    "name": "is_right",
    "names": {
     "count": "1",
     "character": "'2'",
     "is_right": "False"
    }
   }
  ]
 },
 "first_hyphen": {
  "group": "debug",
  "title": "The number of the lot",
  "code": [
   "code = \"SC-27-08\"",
   "position = code.find(\"-\")",
   "number = code[position + 1:]",
   "is_right = number == \"08\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "code",
    "names": {
     "code": "'SC-27-08'"
    }
   },
   {
    "line": 2,
    "name": "position",
    "names": {
     "code": "'SC-27-08'",
     "position": "2"
    }
   },
   {
    "line": 3,
    "name": "number",
    "names": {
     "code": "'SC-27-08'",
     "position": "2",
     "number": "'27-08'"
    }
   },
   {
    "line": 4,
    "name": "is_right",
    "names": {
     "code": "'SC-27-08'",
     "position": "2",
     "number": "'27-08'",
     "is_right": "False"
    }
   }
  ]
 },
 "zeros": {
  "group": "debug",
  "title": "Without the zeros at the left",
  "code": [
   "number = \"0080\"",
   "while number[0] == \"0\":",
   "    number = number[1:]",
   "is_right = number == \"80\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "number",
    "names": {
     "number": "'0080'"
    }
   },
   {
    "line": 2,
    "test": "number[0] == \"0\"",
    "value": "True",
    "iteration": 1,
    "last": 3,
    "names": {
     "number": "'0080'"
    }
   },
   {
    "line": 3,
    "name": "number",
    "names": {
     "number": "'080'"
    }
   },
   {
    "line": 2,
    "test": "number[0] == \"0\"",
    "value": "True",
    "iteration": 2,
    "last": 3,
    "names": {
     "number": "'080'"
    }
   },
   {
    "line": 3,
    "name": "number",
    "names": {
     "number": "'80'"
    }
   },
   {
    "line": 2,
    "test": "number[0] == \"0\"",
    "value": "False",
    "iteration": 3,
    "last": 3,
    "names": {
     "number": "'80'"
    }
   },
   {
    "line": 4,
    "name": "is_right",
    "names": {
     "number": "'80'",
     "is_right": "True"
    }
   }
  ]
 },
 "last_missing": {
  "group": "debug",
  "title": "Joining the letters",
  "code": [
   "word = \"bag\"",
   "result = \"\"",
   "for i in range(len(word) - 1):",
   "    result += word[i]",
   "is_right = result == \"bag\""
  ],
  "steps": [
   {
    "line": 1,
    "name": "word",
    "names": {
     "word": "'bag'"
    }
   },
   {
    "line": 2,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "''"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 1,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "''",
     "i": "0"
    }
   },
   {
    "line": 4,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "'b'",
     "i": "0"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 2,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "'b'",
     "i": "1"
    }
   },
   {
    "line": 4,
    "name": "result",
    "names": {
     "word": "'bag'",
     "result": "'ba'",
     "i": "1"
    }
   },
   {
    "line": 3,
    "over": "i",
    "iteration": 3,
    "last": 4,
    "names": {
     "word": "'bag'",
     "result": "'ba'",
     "i": "1"
    }
   },
   {
    "line": 5,
    "name": "is_right",
    "names": {
     "word": "'bag'",
     "result": "'ba'",
     "i": "1",
     "is_right": "False"
    }
   }
  ]
 },
 "all_digits": {
  "group": "debug",
  "title": "Are there only digits?",
  "code": [
   "answer = True",
   "for character in \"2A7\":",
   "    answer = character.isdigit()",
   "is_right = answer == False"
  ],
  "steps": [
   {
    "line": 1,
    "name": "answer",
    "names": {
     "answer": "True"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 1,
    "last": 3,
    "names": {
     "answer": "True",
     "character": "'2'"
    }
   },
   {
    "line": 3,
    "name": "answer",
    "names": {
     "answer": "True",
     "character": "'2'"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 2,
    "last": 3,
    "names": {
     "answer": "True",
     "character": "'A'"
    }
   },
   {
    "line": 3,
    "name": "answer",
    "names": {
     "answer": "False",
     "character": "'A'"
    }
   },
   {
    "line": 2,
    "name": "character",
    "iteration": 3,
    "last": 3,
    "names": {
     "answer": "False",
     "character": "'7'"
    }
   },
   {
    "line": 3,
    "name": "answer",
    "names": {
     "answer": "True",
     "character": "'7'"
    }
   },
   {
    "line": 2,
    "over": "character",
    "iteration": 4,
    "last": 3,
    "names": {
     "answer": "True",
     "character": "'7'"
    }
   },
   {
    "line": 4,
    "name": "is_right",
    "names": {
     "answer": "True",
     "character": "'7'",
     "is_right": "False"
    }
   }
  ]
 },
 "usual_price": {
  "group": "parameters",
  "title": "The usual price",
  "code": [
   "def value(weight_kg, price=1800):",
   "    bags = weight_kg // 60",
   "    return bags * price",
   "",
   "usual = value(600)",
   "special = value(120, 2000)",
   "total = usual + special"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "value",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_kg",
    "param": "value",
    "caller": 5,
    "first": true,
    "end": 3,
    "names": {
     "weight_kg": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "value",
      "line": 1,
      "names": {
       "weight_kg": "600"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "price",
    "param": "value",
    "caller": 5,
    "default": true,
    "end": 3,
    "names": {
     "weight_kg": "600",
     "price": "1800"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "value",
      "line": 1,
      "names": {
       "weight_kg": "600",
       "price": "1800"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "bags",
    "names": {
     "weight_kg": "600",
     "price": "1800",
     "bags": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "value",
      "line": 2,
      "names": {
       "weight_kg": "600",
       "price": "1800",
       "bags": "10"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "18000",
    "function": "value",
    "names": {
     "weight_kg": "600",
     "price": "1800",
     "bags": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "value",
      "line": 3,
      "names": {
       "weight_kg": "600",
       "price": "1800",
       "bags": "10"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "usual",
    "names": {
     "usual": "18000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "usual": "18000"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_kg",
    "param": "value",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "weight_kg": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "usual": "18000"
      }
     },
     {
      "title": "value",
      "line": 1,
      "names": {
       "weight_kg": "120"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "price",
    "param": "value",
    "caller": 6,
    "end": 3,
    "names": {
     "weight_kg": "120",
     "price": "2000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "usual": "18000"
      }
     },
     {
      "title": "value",
      "line": 1,
      "names": {
       "weight_kg": "120",
       "price": "2000"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "bags",
    "names": {
     "weight_kg": "120",
     "price": "2000",
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "usual": "18000"
      }
     },
     {
      "title": "value",
      "line": 2,
      "names": {
       "weight_kg": "120",
       "price": "2000",
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "4000",
    "function": "value",
    "names": {
     "weight_kg": "120",
     "price": "2000",
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "usual": "18000"
      }
     },
     {
      "title": "value",
      "line": 3,
      "names": {
       "weight_kg": "120",
       "price": "2000",
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "special",
    "names": {
     "usual": "18000",
     "special": "4000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "usual": "18000",
       "special": "4000"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "total",
    "names": {
     "usual": "18000",
     "special": "4000",
     "total": "22000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "usual": "18000",
       "special": "4000",
       "total": "22000"
      }
     }
    ]
   }
  ]
 },
 "by_name": {
  "group": "parameters",
  "title": "Position or name?",
  "code": [
   "def difference(a, b):",
   "    return a - b",
   "",
   "x = difference(9, 4)",
   "y = difference(b=9, a=4)",
   "z = difference(x, y)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "difference",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "a",
    "param": "difference",
    "caller": 4,
    "first": true,
    "end": 2,
    "names": {
     "a": "9"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     },
     {
      "title": "difference",
      "line": 1,
      "names": {
       "a": "9"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "b",
    "param": "difference",
    "caller": 4,
    "end": 2,
    "names": {
     "a": "9",
     "b": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     },
     {
      "title": "difference",
      "line": 1,
      "names": {
       "a": "9",
       "b": "4"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "5",
    "function": "difference",
    "names": {
     "a": "9",
     "b": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     },
     {
      "title": "difference",
      "line": 2,
      "names": {
       "a": "9",
       "b": "4"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "x",
    "names": {
     "x": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {
       "x": "5"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "a",
    "param": "difference",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "a": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "x": "5"
      }
     },
     {
      "title": "difference",
      "line": 1,
      "names": {
       "a": "4"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "b",
    "param": "difference",
    "caller": 5,
    "end": 2,
    "names": {
     "a": "4",
     "b": "9"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "x": "5"
      }
     },
     {
      "title": "difference",
      "line": 1,
      "names": {
       "a": "4",
       "b": "9"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "-5",
    "function": "difference",
    "names": {
     "a": "4",
     "b": "9"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "x": "5"
      }
     },
     {
      "title": "difference",
      "line": 2,
      "names": {
       "a": "4",
       "b": "9"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "y",
    "names": {
     "x": "5",
     "y": "-5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "x": "5",
       "y": "-5"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "a",
    "param": "difference",
    "caller": 6,
    "first": true,
    "end": 2,
    "names": {
     "a": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "x": "5",
       "y": "-5"
      }
     },
     {
      "title": "difference",
      "line": 1,
      "names": {
       "a": "5"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "b",
    "param": "difference",
    "caller": 6,
    "end": 2,
    "names": {
     "a": "5",
     "b": "-5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "x": "5",
       "y": "-5"
      }
     },
     {
      "title": "difference",
      "line": 1,
      "names": {
       "a": "5",
       "b": "-5"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "10",
    "function": "difference",
    "names": {
     "a": "5",
     "b": "-5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "x": "5",
       "y": "-5"
      }
     },
     {
      "title": "difference",
      "line": 2,
      "names": {
       "a": "5",
       "b": "-5"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "z",
    "names": {
     "x": "5",
     "y": "-5",
     "z": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "x": "5",
       "y": "-5",
       "z": "10"
      }
     }
    ]
   }
  ]
 },
 "old_default": {
  "group": "parameters",
  "title": "When does the default receive its value?",
  "code": [
   "size = 60",
   "def to_kg(bags, bag_kg=size):",
   "    return bags * bag_kg",
   "",
   "size = 50",
   "first = to_kg(2)",
   "second = to_kg(2, size)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "size",
    "names": {
     "size": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {
       "size": "60"
      }
     }
    ]
   },
   {
    "line": 2,
    "defines": "to_kg",
    "names": {
     "size": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 2,
      "names": {
       "size": "60"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "size": "50"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "size": "50"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "bags",
    "param": "to_kg",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "size": "50"
      }
     },
     {
      "title": "to_kg",
      "line": 2,
      "names": {
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "bag_kg",
    "param": "to_kg",
    "caller": 6,
    "default": true,
    "end": 3,
    "names": {
     "bags": "2",
     "bag_kg": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "size": "50"
      }
     },
     {
      "title": "to_kg",
      "line": 2,
      "names": {
       "bags": "2",
       "bag_kg": "60"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "120",
    "function": "to_kg",
    "names": {
     "bags": "2",
     "bag_kg": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "size": "50"
      }
     },
     {
      "title": "to_kg",
      "line": 3,
      "names": {
       "bags": "2",
       "bag_kg": "60"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "first",
    "names": {
     "size": "50",
     "first": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "size": "50",
       "first": "120"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "bags",
    "param": "to_kg",
    "caller": 7,
    "first": true,
    "end": 3,
    "names": {
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "size": "50",
       "first": "120"
      }
     },
     {
      "title": "to_kg",
      "line": 2,
      "names": {
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "bag_kg",
    "param": "to_kg",
    "caller": 7,
    "end": 3,
    "names": {
     "bags": "2",
     "bag_kg": "50"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "size": "50",
       "first": "120"
      }
     },
     {
      "title": "to_kg",
      "line": 2,
      "names": {
       "bags": "2",
       "bag_kg": "50"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "100",
    "function": "to_kg",
    "names": {
     "bags": "2",
     "bag_kg": "50"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "size": "50",
       "first": "120"
      }
     },
     {
      "title": "to_kg",
      "line": 3,
      "names": {
       "bags": "2",
       "bag_kg": "50"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "second",
    "names": {
     "size": "50",
     "first": "120",
     "second": "100"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "size": "50",
       "first": "120",
       "second": "100"
      }
     }
    ]
   }
  ]
 },
 "two_exits": {
  "group": "parameters",
  "title": "Two exits",
  "code": [
   "def freight(weight_kg, limit_kg=1000):",
   "    if weight_kg > limit_kg:",
   "        return 50",
   "    return 20",
   "",
   "small = freight(400)",
   "large = freight(400, limit_kg=300)",
   "total = small + large"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "freight",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_kg",
    "param": "freight",
    "caller": 6,
    "first": true,
    "end": 4,
    "names": {
     "weight_kg": "400"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "freight",
      "line": 1,
      "names": {
       "weight_kg": "400"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "limit_kg",
    "param": "freight",
    "caller": 6,
    "default": true,
    "end": 4,
    "names": {
     "weight_kg": "400",
     "limit_kg": "1000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "freight",
      "line": 1,
      "names": {
       "weight_kg": "400",
       "limit_kg": "1000"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_kg > limit_kg",
    "value": "False",
    "names": {
     "weight_kg": "400",
     "limit_kg": "1000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "freight",
      "line": 2,
      "names": {
       "weight_kg": "400",
       "limit_kg": "1000"
      }
     }
    ]
   },
   {
    "line": 4,
    "returns": "20",
    "function": "freight",
    "names": {
     "weight_kg": "400",
     "limit_kg": "1000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "freight",
      "line": 4,
      "names": {
       "weight_kg": "400",
       "limit_kg": "1000"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "small",
    "names": {
     "small": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "small": "20"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_kg",
    "param": "freight",
    "caller": 7,
    "first": true,
    "end": 4,
    "names": {
     "weight_kg": "400"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "small": "20"
      }
     },
     {
      "title": "freight",
      "line": 1,
      "names": {
       "weight_kg": "400"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "limit_kg",
    "param": "freight",
    "caller": 7,
    "end": 4,
    "names": {
     "weight_kg": "400",
     "limit_kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "small": "20"
      }
     },
     {
      "title": "freight",
      "line": 1,
      "names": {
       "weight_kg": "400",
       "limit_kg": "300"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_kg > limit_kg",
    "value": "True",
    "names": {
     "weight_kg": "400",
     "limit_kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "small": "20"
      }
     },
     {
      "title": "freight",
      "line": 2,
      "names": {
       "weight_kg": "400",
       "limit_kg": "300"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "50",
    "function": "freight",
    "names": {
     "weight_kg": "400",
     "limit_kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "small": "20"
      }
     },
     {
      "title": "freight",
      "line": 3,
      "names": {
       "weight_kg": "400",
       "limit_kg": "300"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "large",
    "names": {
     "small": "20",
     "large": "50"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "small": "20",
       "large": "50"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "total",
    "names": {
     "small": "20",
     "large": "50",
     "total": "70"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "small": "20",
       "large": "50",
       "total": "70"
      }
     }
    ]
   }
  ]
 },
 "no_return": {
  "group": "parameters",
  "title": "Where is the result?",
  "code": [
   "def add_fee(price):",
   "    price += 20",
   "",
   "total = 100",
   "result = add_fee(total)",
   "is_lost = result is None"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "add_fee",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "total": "100"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {
       "total": "100"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "price",
    "param": "add_fee",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "price": "100"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "total": "100"
      }
     },
     {
      "title": "add_fee",
      "line": 1,
      "names": {
       "price": "100"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "price",
    "names": {
     "price": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "total": "100"
      }
     },
     {
      "title": "add_fee",
      "line": 2,
      "names": {
       "price": "120"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "None",
    "function": "add_fee",
    "implicit": true,
    "names": {
     "price": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "total": "100"
      }
     },
     {
      "title": "add_fee",
      "line": 2,
      "names": {
       "price": "120"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "result",
    "names": {
     "total": "100",
     "result": "None"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "total": "100",
       "result": "None"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "is_lost",
    "names": {
     "total": "100",
     "result": "None",
     "is_lost": "True"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "total": "100",
       "result": "None",
       "is_lost": "True"
      }
     }
    ]
   }
  ]
 },
 "same_name": {
  "group": "scope",
  "title": "Two names called total",
  "code": [
   "def discount(price):",
   "    total = price - 10",
   "    return total",
   "",
   "total = 100",
   "other = discount(50)",
   "total = total + other"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "discount",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "total": "100"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "total": "100"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "price",
    "param": "discount",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "price": "50"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "total": "100"
      }
     },
     {
      "title": "discount",
      "line": 1,
      "names": {
       "price": "50"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "total",
    "names": {
     "price": "50",
     "total": "40"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "total": "100"
      }
     },
     {
      "title": "discount",
      "line": 2,
      "names": {
       "price": "50",
       "total": "40"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "40",
    "function": "discount",
    "names": {
     "price": "50",
     "total": "40"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "total": "100"
      }
     },
     {
      "title": "discount",
      "line": 3,
      "names": {
       "price": "50",
       "total": "40"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "other",
    "names": {
     "total": "100",
     "other": "40"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "total": "100",
       "other": "40"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "total",
    "names": {
     "total": "140",
     "other": "40"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "total": "140",
       "other": "40"
      }
     }
    ]
   }
  ]
 },
 "reads": {
  "group": "scope",
  "title": "A name from outside",
  "code": [
   "KG_PER_BAG = 60",
   "",
   "def to_kg(bags):",
   "    kg = bags * KG_PER_BAG",
   "    return kg",
   "",
   "kg = 5",
   "load = to_kg(kg)",
   "is_same = kg == load"
  ],
  "steps": [
   {
    "line": 1,
    "name": "KG_PER_BAG",
    "names": {
     "KG_PER_BAG": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {
       "KG_PER_BAG": "60"
      }
     }
    ]
   },
   {
    "line": 3,
    "defines": "to_kg",
    "names": {
     "KG_PER_BAG": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 3,
      "names": {
       "KG_PER_BAG": "60"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "kg",
    "names": {
     "KG_PER_BAG": "60",
     "kg": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "KG_PER_BAG": "60",
       "kg": "5"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "bags",
    "param": "to_kg",
    "caller": 8,
    "first": true,
    "end": 5,
    "names": {
     "bags": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "KG_PER_BAG": "60",
       "kg": "5"
      }
     },
     {
      "title": "to_kg",
      "line": 3,
      "names": {
       "bags": "5"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "kg",
    "names": {
     "bags": "5",
     "kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "KG_PER_BAG": "60",
       "kg": "5"
      }
     },
     {
      "title": "to_kg",
      "line": 4,
      "names": {
       "bags": "5",
       "kg": "300"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "300",
    "function": "to_kg",
    "names": {
     "bags": "5",
     "kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "KG_PER_BAG": "60",
       "kg": "5"
      }
     },
     {
      "title": "to_kg",
      "line": 5,
      "names": {
       "bags": "5",
       "kg": "300"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "load",
    "names": {
     "KG_PER_BAG": "60",
     "kg": "5",
     "load": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "KG_PER_BAG": "60",
       "kg": "5",
       "load": "300"
      }
     }
    ]
   },
   {
    "line": 9,
    "name": "is_same",
    "names": {
     "KG_PER_BAG": "60",
     "kg": "5",
     "load": "300",
     "is_same": "False"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "KG_PER_BAG": "60",
       "kg": "5",
       "load": "300",
       "is_same": "False"
      }
     }
    ]
   }
  ]
 },
 "crossed": {
  "group": "scope",
  "title": "Crossed names",
  "code": [
   "def half(b):",
   "    a = b // 2",
   "    return a",
   "",
   "a = 20",
   "b = half(a)",
   "a = half(b)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "half",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 5,
    "name": "a",
    "names": {
     "a": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "a": "20"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "b",
    "param": "half",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "b": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "a": "20"
      }
     },
     {
      "title": "half",
      "line": 1,
      "names": {
       "b": "20"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "a",
    "names": {
     "b": "20",
     "a": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "a": "20"
      }
     },
     {
      "title": "half",
      "line": 2,
      "names": {
       "b": "20",
       "a": "10"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "10",
    "function": "half",
    "names": {
     "b": "20",
     "a": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "a": "20"
      }
     },
     {
      "title": "half",
      "line": 3,
      "names": {
       "b": "20",
       "a": "10"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "b",
    "names": {
     "a": "20",
     "b": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "a": "20",
       "b": "10"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "b",
    "param": "half",
    "caller": 7,
    "first": true,
    "end": 3,
    "names": {
     "b": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "a": "20",
       "b": "10"
      }
     },
     {
      "title": "half",
      "line": 1,
      "names": {
       "b": "10"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "a",
    "names": {
     "b": "10",
     "a": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "a": "20",
       "b": "10"
      }
     },
     {
      "title": "half",
      "line": 2,
      "names": {
       "b": "10",
       "a": "5"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "5",
    "function": "half",
    "names": {
     "b": "10",
     "a": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "a": "20",
       "b": "10"
      }
     },
     {
      "title": "half",
      "line": 3,
      "names": {
       "b": "10",
       "a": "5"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "a",
    "names": {
     "a": "5",
     "b": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "a": "5",
       "b": "10"
      }
     }
    ]
   }
  ]
 },
 "forgets_calls": {
  "group": "scope",
  "title": "Does it remember?",
  "code": [
   "def count_one(bags):",
   "    count = 0",
   "    count += bags",
   "    return count",
   "",
   "count = count_one(3)",
   "count = count_one(4)",
   "is_seven = count == 7"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "count_one",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "bags",
    "param": "count_one",
    "caller": 6,
    "first": true,
    "end": 4,
    "names": {
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "count_one",
      "line": 1,
      "names": {
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "count",
    "names": {
     "bags": "3",
     "count": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "count_one",
      "line": 2,
      "names": {
       "bags": "3",
       "count": "0"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "bags": "3",
     "count": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "count_one",
      "line": 3,
      "names": {
       "bags": "3",
       "count": "3"
      }
     }
    ]
   },
   {
    "line": 4,
    "returns": "3",
    "function": "count_one",
    "names": {
     "bags": "3",
     "count": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "count_one",
      "line": 4,
      "names": {
       "bags": "3",
       "count": "3"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "count",
    "names": {
     "count": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "count": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "bags",
    "param": "count_one",
    "caller": 7,
    "first": true,
    "end": 4,
    "names": {
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "count": "3"
      }
     },
     {
      "title": "count_one",
      "line": 1,
      "names": {
       "bags": "4"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "count",
    "names": {
     "bags": "4",
     "count": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "count": "3"
      }
     },
     {
      "title": "count_one",
      "line": 2,
      "names": {
       "bags": "4",
       "count": "0"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "count",
    "names": {
     "bags": "4",
     "count": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "count": "3"
      }
     },
     {
      "title": "count_one",
      "line": 3,
      "names": {
       "bags": "4",
       "count": "4"
      }
     }
    ]
   },
   {
    "line": 4,
    "returns": "4",
    "function": "count_one",
    "names": {
     "bags": "4",
     "count": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "count": "3"
      }
     },
     {
      "title": "count_one",
      "line": 4,
      "names": {
       "bags": "4",
       "count": "4"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "count",
    "names": {
     "count": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "count": "4"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "is_seven",
    "names": {
     "count": "4",
     "is_seven": "False"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "count": "4",
       "is_seven": "False"
      }
     }
    ]
   }
  ]
 },
 "lost_change": {
  "group": "scope",
  "title": "The change that nobody sees",
  "code": [
   "def receive(stock):",
   "    stock += 100",
   "    return stock",
   "",
   "stock = 500",
   "receive(stock)",
   "stock = receive(stock)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "receive",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 5,
    "name": "stock",
    "names": {
     "stock": "500"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "stock": "500"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "stock",
    "param": "receive",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "stock": "500"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "stock": "500"
      }
     },
     {
      "title": "receive",
      "line": 1,
      "names": {
       "stock": "500"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "stock",
    "names": {
     "stock": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "stock": "500"
      }
     },
     {
      "title": "receive",
      "line": 2,
      "names": {
       "stock": "600"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "600",
    "function": "receive",
    "names": {
     "stock": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "stock": "500"
      }
     },
     {
      "title": "receive",
      "line": 3,
      "names": {
       "stock": "600"
      }
     }
    ]
   },
   {
    "line": 6,
    "lost": "600",
    "names": {
     "stock": "500"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "stock": "500"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "stock",
    "param": "receive",
    "caller": 7,
    "first": true,
    "end": 3,
    "names": {
     "stock": "500"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "stock": "500"
      }
     },
     {
      "title": "receive",
      "line": 1,
      "names": {
       "stock": "500"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "stock",
    "names": {
     "stock": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "stock": "500"
      }
     },
     {
      "title": "receive",
      "line": 2,
      "names": {
       "stock": "600"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "600",
    "function": "receive",
    "names": {
     "stock": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "stock": "500"
      }
     },
     {
      "title": "receive",
      "line": 3,
      "names": {
       "stock": "600"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "stock",
    "names": {
     "stock": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "stock": "600"
      }
     }
    ]
   }
  ]
 },
 "chain": {
  "group": "helpers",
  "title": "A function that calls another",
  "code": [
   "def to_bags(weight_kg):",
   "    return weight_kg // 60",
   "",
   "def value(weight_kg, price):",
   "    bags = to_bags(weight_kg)",
   "    return bags * price",
   "",
   "total = value(300, 1000)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "to_bags",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "defines": "value",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "weight_kg",
    "param": "value",
    "caller": 8,
    "first": true,
    "end": 6,
    "names": {
     "weight_kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "value",
      "line": 4,
      "names": {
       "weight_kg": "300"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "price",
    "param": "value",
    "caller": 8,
    "end": 6,
    "names": {
     "weight_kg": "300",
     "price": "1000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "value",
      "line": 4,
      "names": {
       "weight_kg": "300",
       "price": "1000"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_kg",
    "param": "to_bags",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "weight_kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "value",
      "line": 5,
      "names": {
       "weight_kg": "300",
       "price": "1000"
      }
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "weight_kg": "300"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "5",
    "function": "to_bags",
    "names": {
     "weight_kg": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "value",
      "line": 5,
      "names": {
       "weight_kg": "300",
       "price": "1000"
      }
     },
     {
      "title": "to_bags",
      "line": 2,
      "names": {
       "weight_kg": "300"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "bags",
    "names": {
     "weight_kg": "300",
     "price": "1000",
     "bags": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "value",
      "line": 5,
      "names": {
       "weight_kg": "300",
       "price": "1000",
       "bags": "5"
      }
     }
    ]
   },
   {
    "line": 6,
    "returns": "5000",
    "function": "value",
    "names": {
     "weight_kg": "300",
     "price": "1000",
     "bags": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "value",
      "line": 6,
      "names": {
       "weight_kg": "300",
       "price": "1000",
       "bags": "5"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "total",
    "names": {
     "total": "5000"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "5000"
      }
     }
    ]
   }
  ]
 },
 "inside_out": {
  "group": "helpers",
  "title": "From the inside to the outside",
  "code": [
   "def double(n):",
   "    return n * 2",
   "",
   "def add_one(n):",
   "    return n + 1",
   "",
   "a = double(add_one(3))",
   "b = add_one(double(3))"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "double",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "defines": "add_one",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "n",
    "param": "add_one",
    "caller": 7,
    "first": true,
    "end": 5,
    "names": {
     "n": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "add_one",
      "line": 4,
      "names": {
       "n": "3"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "4",
    "function": "add_one",
    "names": {
     "n": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "add_one",
      "line": 5,
      "names": {
       "n": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "double",
    "caller": 7,
    "first": true,
    "end": 2,
    "names": {
     "n": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "double",
      "line": 1,
      "names": {
       "n": "4"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "8",
    "function": "double",
    "names": {
     "n": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "double",
      "line": 2,
      "names": {
       "n": "4"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "a",
    "names": {
     "a": "8"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "a": "8"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "double",
    "caller": 8,
    "first": true,
    "end": 2,
    "names": {
     "n": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "a": "8"
      }
     },
     {
      "title": "double",
      "line": 1,
      "names": {
       "n": "3"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "6",
    "function": "double",
    "names": {
     "n": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "a": "8"
      }
     },
     {
      "title": "double",
      "line": 2,
      "names": {
       "n": "3"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "n",
    "param": "add_one",
    "caller": 8,
    "first": true,
    "end": 5,
    "names": {
     "n": "6"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "a": "8"
      }
     },
     {
      "title": "add_one",
      "line": 4,
      "names": {
       "n": "6"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "7",
    "function": "add_one",
    "names": {
     "n": "6"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "a": "8"
      }
     },
     {
      "title": "add_one",
      "line": 5,
      "names": {
       "n": "6"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "b",
    "names": {
     "a": "8",
     "b": "7"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "a": "8",
       "b": "7"
      }
     }
    ]
   }
  ]
 },
 "yes_or_no": {
  "group": "helpers",
  "title": "A function that decides",
  "code": [
   "def is_valid(score):",
   "    return 0 <= score <= 100",
   "",
   "def grade(score):",
   "    if not is_valid(score):",
   "        return \"?\"",
   "    if score >= 80:",
   "        return \"Specialty\"",
   "    return \"Commercial\"",
   "",
   "first = grade(82)",
   "second = grade(820)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "is_valid",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "defines": "grade",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "score",
    "param": "grade",
    "caller": 11,
    "first": true,
    "end": 9,
    "names": {
     "score": "82"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "grade",
      "line": 4,
      "names": {
       "score": "82"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "score",
    "param": "is_valid",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "score": "82"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "grade",
      "line": 5,
      "names": {
       "score": "82"
      }
     },
     {
      "title": "is_valid",
      "line": 1,
      "names": {
       "score": "82"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "True",
    "function": "is_valid",
    "names": {
     "score": "82"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "grade",
      "line": 5,
      "names": {
       "score": "82"
      }
     },
     {
      "title": "is_valid",
      "line": 2,
      "names": {
       "score": "82"
      }
     }
    ]
   },
   {
    "line": 5,
    "test": "not is_valid(score)",
    "value": "False",
    "names": {
     "score": "82"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "grade",
      "line": 5,
      "names": {
       "score": "82"
      }
     }
    ]
   },
   {
    "line": 7,
    "test": "score >= 80",
    "value": "True",
    "names": {
     "score": "82"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "grade",
      "line": 7,
      "names": {
       "score": "82"
      }
     }
    ]
   },
   {
    "line": 8,
    "returns": "'Specialty'",
    "function": "grade",
    "names": {
     "score": "82"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "grade",
      "line": 8,
      "names": {
       "score": "82"
      }
     }
    ]
   },
   {
    "line": 11,
    "name": "first",
    "names": {
     "first": "'Specialty'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {
       "first": "'Specialty'"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "score",
    "param": "grade",
    "caller": 12,
    "first": true,
    "end": 9,
    "names": {
     "score": "820"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "first": "'Specialty'"
      }
     },
     {
      "title": "grade",
      "line": 4,
      "names": {
       "score": "820"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "score",
    "param": "is_valid",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "score": "820"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "first": "'Specialty'"
      }
     },
     {
      "title": "grade",
      "line": 5,
      "names": {
       "score": "820"
      }
     },
     {
      "title": "is_valid",
      "line": 1,
      "names": {
       "score": "820"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "False",
    "function": "is_valid",
    "names": {
     "score": "820"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "first": "'Specialty'"
      }
     },
     {
      "title": "grade",
      "line": 5,
      "names": {
       "score": "820"
      }
     },
     {
      "title": "is_valid",
      "line": 2,
      "names": {
       "score": "820"
      }
     }
    ]
   },
   {
    "line": 5,
    "test": "not is_valid(score)",
    "value": "True",
    "names": {
     "score": "820"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "first": "'Specialty'"
      }
     },
     {
      "title": "grade",
      "line": 5,
      "names": {
       "score": "820"
      }
     }
    ]
   },
   {
    "line": 6,
    "returns": "'?'",
    "function": "grade",
    "names": {
     "score": "820"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "first": "'Specialty'"
      }
     },
     {
      "title": "grade",
      "line": 6,
      "names": {
       "score": "820"
      }
     }
    ]
   },
   {
    "line": 12,
    "name": "second",
    "names": {
     "first": "'Specialty'",
     "second": "'?'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "first": "'Specialty'",
       "second": "'?'"
      }
     }
    ]
   }
  ]
 },
 "in_a_loop": {
  "group": "helpers",
  "title": "One call for each iteration",
  "code": [
   "def fee(bags):",
   "    if bags >= 3:",
   "        return 0",
   "    return 10",
   "",
   "total = 0",
   "for bags in range(2, 5):",
   "    total += fee(bags)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "fee",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "total": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "total": "0"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "bags",
    "iteration": 1,
    "last": 8,
    "names": {
     "total": "0",
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "total": "0",
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "bags",
    "param": "fee",
    "caller": 8,
    "first": true,
    "end": 4,
    "names": {
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "0",
       "bags": "2"
      }
     },
     {
      "title": "fee",
      "line": 1,
      "names": {
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "bags >= 3",
    "value": "False",
    "names": {
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "0",
       "bags": "2"
      }
     },
     {
      "title": "fee",
      "line": 2,
      "names": {
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 4,
    "returns": "10",
    "function": "fee",
    "names": {
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "0",
       "bags": "2"
      }
     },
     {
      "title": "fee",
      "line": 4,
      "names": {
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "total",
    "names": {
     "total": "10",
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "bags",
    "iteration": 2,
    "last": 8,
    "names": {
     "total": "10",
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "bags",
    "param": "fee",
    "caller": 8,
    "first": true,
    "end": 4,
    "names": {
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "3"
      }
     },
     {
      "title": "fee",
      "line": 1,
      "names": {
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "bags >= 3",
    "value": "True",
    "names": {
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "3"
      }
     },
     {
      "title": "fee",
      "line": 2,
      "names": {
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "0",
    "function": "fee",
    "names": {
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "3"
      }
     },
     {
      "title": "fee",
      "line": 3,
      "names": {
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "total",
    "names": {
     "total": "10",
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "bags",
    "iteration": 3,
    "last": 8,
    "names": {
     "total": "10",
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "4"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "bags",
    "param": "fee",
    "caller": 8,
    "first": true,
    "end": 4,
    "names": {
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "4"
      }
     },
     {
      "title": "fee",
      "line": 1,
      "names": {
       "bags": "4"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "bags >= 3",
    "value": "True",
    "names": {
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "4"
      }
     },
     {
      "title": "fee",
      "line": 2,
      "names": {
       "bags": "4"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "0",
    "function": "fee",
    "names": {
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "4"
      }
     },
     {
      "title": "fee",
      "line": 3,
      "names": {
       "bags": "4"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "total",
    "names": {
     "total": "10",
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "4"
      }
     }
    ]
   },
   {
    "line": 7,
    "over": "bags",
    "iteration": 4,
    "last": 8,
    "names": {
     "total": "10",
     "bags": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "total": "10",
       "bags": "4"
      }
     }
    ]
   }
  ]
 },
 "halvings": {
  "group": "recursion",
  "title": "How many halves?",
  "code": [
   "def halvings(weight_g):",
   "    if weight_g <= 300:",
   "        return 0",
   "    rest = halvings(weight_g // 2)",
   "    return 1 + rest",
   "",
   "times = halvings(1200)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "halvings",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_g",
    "param": "halvings",
    "caller": 7,
    "first": true,
    "end": 5,
    "names": {
     "weight_g": "1200"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 1,
      "names": {
       "weight_g": "1200"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_g <= 300",
    "value": "False",
    "names": {
     "weight_g": "1200"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 2,
      "names": {
       "weight_g": "1200"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_g",
    "param": "halvings",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "weight_g": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 1,
      "names": {
       "weight_g": "600"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_g <= 300",
    "value": "False",
    "names": {
     "weight_g": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 2,
      "names": {
       "weight_g": "600"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_g",
    "param": "halvings",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "600"
      }
     },
     {
      "title": "halvings",
      "line": 1,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_g <= 300",
    "value": "True",
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "600"
      }
     },
     {
      "title": "halvings",
      "line": 2,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "0",
    "function": "halvings",
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "600"
      }
     },
     {
      "title": "halvings",
      "line": 3,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "weight_g": "600",
     "rest": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "600",
       "rest": "0"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "1",
    "function": "halvings",
    "names": {
     "weight_g": "600",
     "rest": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200"
      }
     },
     {
      "title": "halvings",
      "line": 5,
      "names": {
       "weight_g": "600",
       "rest": "0"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "weight_g": "1200",
     "rest": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 4,
      "names": {
       "weight_g": "1200",
       "rest": "1"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "2",
    "function": "halvings",
    "names": {
     "weight_g": "1200",
     "rest": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "halvings",
      "line": 5,
      "names": {
       "weight_g": "1200",
       "rest": "1"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "times",
    "names": {
     "times": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "times": "2"
      }
     }
    ]
   }
  ]
 },
 "factorial": {
  "group": "recursion",
  "title": "The factorial",
  "code": [
   "def factorial(n):",
   "    if n == 0:",
   "        return 1",
   "    smaller = factorial(n - 1)",
   "    return n * smaller",
   "",
   "result = factorial(3)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "factorial",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "factorial",
    "caller": 7,
    "first": true,
    "end": 5,
    "names": {
     "n": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 1,
      "names": {
       "n": "3"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n == 0",
    "value": "False",
    "names": {
     "n": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 2,
      "names": {
       "n": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "factorial",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "n": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 1,
      "names": {
       "n": "2"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n == 0",
    "value": "False",
    "names": {
     "n": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 2,
      "names": {
       "n": "2"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "factorial",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "n": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 1,
      "names": {
       "n": "1"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n == 0",
    "value": "False",
    "names": {
     "n": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 2,
      "names": {
       "n": "1"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "factorial",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "n": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "1"
      }
     },
     {
      "title": "factorial",
      "line": 1,
      "names": {
       "n": "0"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n == 0",
    "value": "True",
    "names": {
     "n": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "1"
      }
     },
     {
      "title": "factorial",
      "line": 2,
      "names": {
       "n": "0"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "1",
    "function": "factorial",
    "names": {
     "n": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "1"
      }
     },
     {
      "title": "factorial",
      "line": 3,
      "names": {
       "n": "0"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "smaller",
    "names": {
     "n": "1",
     "smaller": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "1",
       "smaller": "1"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "1",
    "function": "factorial",
    "names": {
     "n": "1",
     "smaller": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2"
      }
     },
     {
      "title": "factorial",
      "line": 5,
      "names": {
       "n": "1",
       "smaller": "1"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "smaller",
    "names": {
     "n": "2",
     "smaller": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "2",
       "smaller": "1"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "2",
    "function": "factorial",
    "names": {
     "n": "2",
     "smaller": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3"
      }
     },
     {
      "title": "factorial",
      "line": 5,
      "names": {
       "n": "2",
       "smaller": "1"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "smaller",
    "names": {
     "n": "3",
     "smaller": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 4,
      "names": {
       "n": "3",
       "smaller": "2"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "6",
    "function": "factorial",
    "names": {
     "n": "3",
     "smaller": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "factorial",
      "line": 5,
      "names": {
       "n": "3",
       "smaller": "2"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "result",
    "names": {
     "result": "6"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "result": "6"
      }
     }
    ]
   }
  ]
 },
 "reverse": {
  "group": "recursion",
  "title": "The end comes first",
  "code": [
   "def reverse(text):",
   "    if text == \"\":",
   "        return \"\"",
   "    rest = reverse(text[1:])",
   "    return rest + text[0]",
   "",
   "word = reverse(\"bag\")"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "reverse",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "text",
    "param": "reverse",
    "caller": 7,
    "first": true,
    "end": 5,
    "names": {
     "text": "'bag'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 1,
      "names": {
       "text": "'bag'"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "text == \"\"",
    "value": "False",
    "names": {
     "text": "'bag'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 2,
      "names": {
       "text": "'bag'"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "text",
    "param": "reverse",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "text": "'ag'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 1,
      "names": {
       "text": "'ag'"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "text == \"\"",
    "value": "False",
    "names": {
     "text": "'ag'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 2,
      "names": {
       "text": "'ag'"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "text",
    "param": "reverse",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "text": "'g'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 1,
      "names": {
       "text": "'g'"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "text == \"\"",
    "value": "False",
    "names": {
     "text": "'g'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 2,
      "names": {
       "text": "'g'"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "text",
    "param": "reverse",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "text": "''"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'g'"
      }
     },
     {
      "title": "reverse",
      "line": 1,
      "names": {
       "text": "''"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "text == \"\"",
    "value": "True",
    "names": {
     "text": "''"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'g'"
      }
     },
     {
      "title": "reverse",
      "line": 2,
      "names": {
       "text": "''"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "''",
    "function": "reverse",
    "names": {
     "text": "''"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'g'"
      }
     },
     {
      "title": "reverse",
      "line": 3,
      "names": {
       "text": "''"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "text": "'g'",
     "rest": "''"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'g'",
       "rest": "''"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "'g'",
    "function": "reverse",
    "names": {
     "text": "'g'",
     "rest": "''"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'"
      }
     },
     {
      "title": "reverse",
      "line": 5,
      "names": {
       "text": "'g'",
       "rest": "''"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "text": "'ag'",
     "rest": "'g'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'ag'",
       "rest": "'g'"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "'ga'",
    "function": "reverse",
    "names": {
     "text": "'ag'",
     "rest": "'g'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'"
      }
     },
     {
      "title": "reverse",
      "line": 5,
      "names": {
       "text": "'ag'",
       "rest": "'g'"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "text": "'bag'",
     "rest": "'ga'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 4,
      "names": {
       "text": "'bag'",
       "rest": "'ga'"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "'gab'",
    "function": "reverse",
    "names": {
     "text": "'bag'",
     "rest": "'ga'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "reverse",
      "line": 5,
      "names": {
       "text": "'bag'",
       "rest": "'ga'"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "word",
    "names": {
     "word": "'gab'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "word": "'gab'"
      }
     }
    ]
   }
  ]
 },
 "digits_total": {
  "group": "recursion",
  "title": "The sum of the digits",
  "code": [
   "def digit_sum(n):",
   "    if n < 10:",
   "        return n",
   "    rest = digit_sum(n // 10)",
   "    return rest + n % 10",
   "",
   "total = digit_sum(472)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "digit_sum",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "digit_sum",
    "caller": 7,
    "first": true,
    "end": 5,
    "names": {
     "n": "472"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 1,
      "names": {
       "n": "472"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n < 10",
    "value": "False",
    "names": {
     "n": "472"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 2,
      "names": {
       "n": "472"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "digit_sum",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "n": "47"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 1,
      "names": {
       "n": "47"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n < 10",
    "value": "False",
    "names": {
     "n": "47"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 2,
      "names": {
       "n": "47"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "digit_sum",
    "caller": 4,
    "first": true,
    "end": 5,
    "names": {
     "n": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "47"
      }
     },
     {
      "title": "digit_sum",
      "line": 1,
      "names": {
       "n": "4"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "n < 10",
    "value": "True",
    "names": {
     "n": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "47"
      }
     },
     {
      "title": "digit_sum",
      "line": 2,
      "names": {
       "n": "4"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "4",
    "function": "digit_sum",
    "names": {
     "n": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "47"
      }
     },
     {
      "title": "digit_sum",
      "line": 3,
      "names": {
       "n": "4"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "n": "47",
     "rest": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "47",
       "rest": "4"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "11",
    "function": "digit_sum",
    "names": {
     "n": "47",
     "rest": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472"
      }
     },
     {
      "title": "digit_sum",
      "line": 5,
      "names": {
       "n": "47",
       "rest": "4"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "rest",
    "names": {
     "n": "472",
     "rest": "11"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 4,
      "names": {
       "n": "472",
       "rest": "11"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "13",
    "function": "digit_sum",
    "names": {
     "n": "472",
     "rest": "11"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "digit_sum",
      "line": 5,
      "names": {
       "n": "472",
       "rest": "11"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "total",
    "names": {
     "total": "13"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "total": "13"
      }
     }
    ]
   }
  ]
 },
 "portions": {
  "group": "recursion",
  "title": "Two calls",
  "code": [
   "def portions(weight_g):",
   "    if weight_g <= 300:",
   "        return 1",
   "    half = weight_g // 2",
   "    left = portions(half)",
   "    right = portions(half)",
   "    return left + right",
   "",
   "total = portions(600)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "portions",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_g",
    "param": "portions",
    "caller": 9,
    "first": true,
    "end": 7,
    "names": {
     "weight_g": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 1,
      "names": {
       "weight_g": "600"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_g <= 300",
    "value": "False",
    "names": {
     "weight_g": "600"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 2,
      "names": {
       "weight_g": "600"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "half",
    "names": {
     "weight_g": "600",
     "half": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 4,
      "names": {
       "weight_g": "600",
       "half": "300"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_g",
    "param": "portions",
    "caller": 5,
    "first": true,
    "end": 7,
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 5,
      "names": {
       "weight_g": "600",
       "half": "300"
      }
     },
     {
      "title": "portions",
      "line": 1,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_g <= 300",
    "value": "True",
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 5,
      "names": {
       "weight_g": "600",
       "half": "300"
      }
     },
     {
      "title": "portions",
      "line": 2,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "1",
    "function": "portions",
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 5,
      "names": {
       "weight_g": "600",
       "half": "300"
      }
     },
     {
      "title": "portions",
      "line": 3,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "left",
    "names": {
     "weight_g": "600",
     "half": "300",
     "left": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 5,
      "names": {
       "weight_g": "600",
       "half": "300",
       "left": "1"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weight_g",
    "param": "portions",
    "caller": 6,
    "first": true,
    "end": 7,
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 6,
      "names": {
       "weight_g": "600",
       "half": "300",
       "left": "1"
      }
     },
     {
      "title": "portions",
      "line": 1,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "weight_g <= 300",
    "value": "True",
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 6,
      "names": {
       "weight_g": "600",
       "half": "300",
       "left": "1"
      }
     },
     {
      "title": "portions",
      "line": 2,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "1",
    "function": "portions",
    "names": {
     "weight_g": "300"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 6,
      "names": {
       "weight_g": "600",
       "half": "300",
       "left": "1"
      }
     },
     {
      "title": "portions",
      "line": 3,
      "names": {
       "weight_g": "300"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "right",
    "names": {
     "weight_g": "600",
     "half": "300",
     "left": "1",
     "right": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 6,
      "names": {
       "weight_g": "600",
       "half": "300",
       "left": "1",
       "right": "1"
      }
     }
    ]
   },
   {
    "line": 7,
    "returns": "2",
    "function": "portions",
    "names": {
     "weight_g": "600",
     "half": "300",
     "left": "1",
     "right": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "portions",
      "line": 7,
      "names": {
       "weight_g": "600",
       "half": "300",
       "left": "1",
       "right": "1"
      }
     }
    ]
   },
   {
    "line": 9,
    "name": "total",
    "names": {
     "total": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "total": "2"
      }
     }
    ]
   }
  ]
 },
 "day": {
  "group": "lists",
  "title": "The deliveries of a day",
  "code": [
   "weights = [600, 480]",
   "weights.append(720)",
   "first = weights[0]",
   "weights[0] = 610",
   "size = len(weights)",
   "total = sum(weights)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weights",
    "names": {
     "weights": "[600, 480]"
    }
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights.append(720)",
    "names": {
     "weights": "[600, 480, 720]"
    }
   },
   {
    "line": 3,
    "name": "first",
    "names": {
     "weights": "[600, 480, 720]",
     "first": "600"
    }
   },
   {
    "line": 4,
    "name": "weights",
    "change": "weights[0] = 610",
    "names": {
     "weights": "[610, 480, 720]",
     "first": "600"
    }
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "weights": "[610, 480, 720]",
     "first": "600",
     "size": "3"
    }
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "weights": "[610, 480, 720]",
     "first": "600",
     "size": "3",
     "total": "1810"
    }
   }
  ]
 },
 "both_ends": {
  "group": "lists",
  "title": "In and out",
  "code": [
   "queue = [\"Ana\", \"Rui\"]",
   "queue.append(\"Lia\")",
   "served = queue.pop(0)",
   "queue.insert(1, \"Davi\")",
   "last = queue[-1]",
   "size = len(queue)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "queue",
    "names": {
     "queue": "['Ana', 'Rui']"
    }
   },
   {
    "line": 2,
    "name": "queue",
    "change": "queue.append(\"Lia\")",
    "names": {
     "queue": "['Ana', 'Rui', 'Lia']"
    }
   },
   {
    "line": 3,
    "name": "served",
    "also": [
     "queue"
    ],
    "names": {
     "queue": "['Rui', 'Lia']",
     "served": "'Ana'"
    }
   },
   {
    "line": 4,
    "name": "queue",
    "change": "queue.insert(1, \"Davi\")",
    "names": {
     "queue": "['Rui', 'Davi', 'Lia']",
     "served": "'Ana'"
    }
   },
   {
    "line": 5,
    "name": "last",
    "names": {
     "queue": "['Rui', 'Davi', 'Lia']",
     "served": "'Ana'",
     "last": "'Lia'"
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "queue": "['Rui', 'Davi', 'Lia']",
     "served": "'Ana'",
     "last": "'Lia'",
     "size": "3"
    }
   }
  ]
 },
 "list_slices": {
  "group": "lists",
  "title": "Slices of a list",
  "code": [
   "scores = [82, 79, 91, 86]",
   "start = scores[:2]",
   "end = scores[2:]",
   "scores = end + start",
   "size = len(scores[1:3])"
  ],
  "steps": [
   {
    "line": 1,
    "name": "scores",
    "names": {
     "scores": "[82, 79, 91, 86]"
    }
   },
   {
    "line": 2,
    "name": "start",
    "names": {
     "scores": "[82, 79, 91, 86]",
     "start": "[82, 79]"
    }
   },
   {
    "line": 3,
    "name": "end",
    "names": {
     "scores": "[82, 79, 91, 86]",
     "start": "[82, 79]",
     "end": "[91, 86]"
    }
   },
   {
    "line": 4,
    "name": "scores",
    "names": {
     "scores": "[91, 86, 82, 79]",
     "start": "[82, 79]",
     "end": "[91, 86]"
    }
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "scores": "[91, 86, 82, 79]",
     "start": "[82, 79]",
     "end": "[91, 86]",
     "size": "2"
    }
   }
  ]
 },
 "filter": {
  "group": "lists",
  "title": "Only the large ones",
  "code": [
   "weights = [60, 45, 58]",
   "large = []",
   "for kg in weights:",
   "    if kg > 50:",
   "        large.append(kg)",
   "count = len(large)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weights",
    "names": {
     "weights": "[60, 45, 58]"
    }
   },
   {
    "line": 2,
    "name": "large",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[]"
    }
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 1,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[]",
     "kg": "60"
    }
   },
   {
    "line": 4,
    "test": "kg > 50",
    "value": "True",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[]",
     "kg": "60"
    }
   },
   {
    "line": 5,
    "name": "large",
    "change": "large.append(kg)",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60]",
     "kg": "60"
    }
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 2,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60]",
     "kg": "45"
    }
   },
   {
    "line": 4,
    "test": "kg > 50",
    "value": "False",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60]",
     "kg": "45"
    }
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 3,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60]",
     "kg": "58"
    }
   },
   {
    "line": 4,
    "test": "kg > 50",
    "value": "True",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60]",
     "kg": "58"
    }
   },
   {
    "line": 5,
    "name": "large",
    "change": "large.append(kg)",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60, 58]",
     "kg": "58"
    }
   },
   {
    "line": 3,
    "over": "kg",
    "iteration": 4,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60, 58]",
     "kg": "58"
    }
   },
   {
    "line": 6,
    "name": "count",
    "names": {
     "weights": "[60, 45, 58]",
     "large": "[60, 58]",
     "kg": "58",
     "count": "2"
    }
   }
  ]
 },
 "parts": {
  "group": "paths",
  "title": "The parts of a path",
  "code": [
   "from pathlib import Path",
   "file = Path(\"data\") / \"lots.csv\"",
   "name = file.name",
   "base = file.stem",
   "folder = file.parent",
   "copy = file.with_suffix(\".txt\")"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "Path",
    "module": "pathlib",
    "names": {}
   },
   {
    "line": 2,
    "name": "file",
    "names": {
     "file": "Path('data/lots.csv')"
    }
   },
   {
    "line": 3,
    "name": "name",
    "names": {
     "file": "Path('data/lots.csv')",
     "name": "'lots.csv'"
    }
   },
   {
    "line": 4,
    "name": "base",
    "names": {
     "file": "Path('data/lots.csv')",
     "name": "'lots.csv'",
     "base": "'lots'"
    }
   },
   {
    "line": 5,
    "name": "folder",
    "names": {
     "file": "Path('data/lots.csv')",
     "name": "'lots.csv'",
     "base": "'lots'",
     "folder": "Path('data')"
    }
   },
   {
    "line": 6,
    "name": "copy",
    "names": {
     "file": "Path('data/lots.csv')",
     "name": "'lots.csv'",
     "base": "'lots'",
     "folder": "Path('data')",
     "copy": "Path('data/lots.txt')"
    }
   }
  ]
 },
 "two_ways": {
  "group": "errors",
  "title": "With an error, and without",
  "code": [
   "def to_bags(text):",
   "    try:",
   "        kg = int(text)",
   "        bags = kg // 60",
   "    except ValueError:",
   "        bags = 0",
   "    return bags",
   "",
   "a = to_bags(\"120\")",
   "b = to_bags(\"abc\")"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "to_bags",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "text",
    "param": "to_bags",
    "caller": 9,
    "first": true,
    "end": 7,
    "names": {
     "text": "'120'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "text": "'120'"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "names": {
     "text": "'120'",
     "kg": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 3,
      "names": {
       "text": "'120'",
       "kg": "120"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "bags",
    "names": {
     "text": "'120'",
     "kg": "120",
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 4,
      "names": {
       "text": "'120'",
       "kg": "120",
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 7,
    "returns": "2",
    "function": "to_bags",
    "names": {
     "text": "'120'",
     "kg": "120",
     "bags": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 7,
      "names": {
       "text": "'120'",
       "kg": "120",
       "bags": "2"
      }
     }
    ]
   },
   {
    "line": 9,
    "name": "a",
    "names": {
     "a": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "a": "2"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "text",
    "param": "to_bags",
    "caller": 10,
    "first": true,
    "end": 7,
    "names": {
     "text": "'abc'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "a": "2"
      }
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "text": "'abc'"
      }
     }
    ]
   },
   {
    "line": 3,
    "raises": "ValueError",
    "message": "invalid literal for int() with base 10: 'abc'",
    "name": "kg",
    "names": {
     "text": "'abc'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "a": "2"
      }
     },
     {
      "title": "to_bags",
      "line": 3,
      "names": {
       "text": "'abc'"
      }
     }
    ]
   },
   {
    "line": 5,
    "expects": "ValueError",
    "value": "True",
    "error": "ValueError",
    "names": {
     "text": "'abc'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "a": "2"
      }
     },
     {
      "title": "to_bags",
      "line": 3,
      "names": {
       "text": "'abc'"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "bags",
    "names": {
     "text": "'abc'",
     "bags": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "a": "2"
      }
     },
     {
      "title": "to_bags",
      "line": 6,
      "names": {
       "text": "'abc'",
       "bags": "0"
      }
     }
    ]
   },
   {
    "line": 7,
    "returns": "0",
    "function": "to_bags",
    "names": {
     "text": "'abc'",
     "bags": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "a": "2"
      }
     },
     {
      "title": "to_bags",
      "line": 7,
      "names": {
       "text": "'abc'",
       "bags": "0"
      }
     }
    ]
   },
   {
    "line": 10,
    "name": "b",
    "names": {
     "a": "2",
     "b": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "a": "2",
       "b": "0"
      }
     }
    ]
   }
  ]
 },
 "lost_list": {
  "group": "sorting",
  "title": "The list that disappeared",
  "code": [
   "scores = [86, 79, 91]",
   "ordered = sorted(scores)",
   "scores = scores.sort()",
   "is_lost = scores is None"
  ],
  "steps": [
   {
    "line": 1,
    "name": "scores",
    "names": {
     "scores": "[86, 79, 91]"
    }
   },
   {
    "line": 2,
    "name": "ordered",
    "names": {
     "scores": "[86, 79, 91]",
     "ordered": "[79, 86, 91]"
    }
   },
   {
    "line": 3,
    "name": "scores",
    "names": {
     "scores": "None",
     "ordered": "[79, 86, 91]"
    }
   },
   {
    "line": 4,
    "name": "is_lost",
    "names": {
     "scores": "None",
     "ordered": "[79, 86, 91]",
     "is_lost": "True"
    }
   }
  ]
 },
 "as_texts": {
  "group": "sorting",
  "title": "Numbers that are texts",
  "code": [
   "typed = \"9 10 8\"",
   "parts = typed.split()",
   "parts.sort()",
   "first = parts[0]",
   "is_right = int(first) == 8"
  ],
  "steps": [
   {
    "line": 1,
    "name": "typed",
    "names": {
     "typed": "'9 10 8'"
    }
   },
   {
    "line": 2,
    "name": "parts",
    "names": {
     "typed": "'9 10 8'",
     "parts": "['9', '10', '8']"
    }
   },
   {
    "line": 3,
    "name": "parts",
    "change": "parts.sort()",
    "names": {
     "typed": "'9 10 8'",
     "parts": "['10', '8', '9']"
    }
   },
   {
    "line": 4,
    "name": "first",
    "names": {
     "typed": "'9 10 8'",
     "parts": "['10', '8', '9']",
     "first": "'10'"
    }
   },
   {
    "line": 5,
    "name": "is_right",
    "names": {
     "typed": "'9 10 8'",
     "parts": "['10', '8', '9']",
     "first": "'10'",
     "is_right": "False"
    }
   }
  ]
 },
 "pairs_of": {
  "group": "sorting",
  "title": "Pairs in order",
  "code": [
   "lots = [(86, \"B\"), (91, \"A\"), (86, \"A\")]",
   "lots.sort()",
   "best = lots[-1]",
   "score = best[0]",
   "code = best[1]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "lots",
    "names": {
     "lots": "[(86, 'B'), (91, 'A'), (86, 'A')]"
    }
   },
   {
    "line": 2,
    "name": "lots",
    "change": "lots.sort()",
    "names": {
     "lots": "[(86, 'A'), (86, 'B'), (91, 'A')]"
    }
   },
   {
    "line": 3,
    "name": "best",
    "names": {
     "lots": "[(86, 'A'), (86, 'B'), (91, 'A')]",
     "best": "(91, 'A')"
    }
   },
   {
    "line": 4,
    "name": "score",
    "names": {
     "lots": "[(86, 'A'), (86, 'B'), (91, 'A')]",
     "best": "(91, 'A')",
     "score": "91"
    }
   },
   {
    "line": 5,
    "name": "code",
    "names": {
     "lots": "[(86, 'A'), (86, 'B'), (91, 'A')]",
     "best": "(91, 'A')",
     "score": "91",
     "code": "'A'"
    }
   }
  ]
 },
 "champion": {
  "group": "sorting",
  "title": "The first after sorting",
  "code": [
   "words = [\"harvest\", \"bag\", \"lot\"]",
   "words.sort(key=len)",
   "shortest = words[0]",
   "words.sort()",
   "first = words[0]",
   "is_same = first == shortest"
  ],
  "steps": [
   {
    "line": 1,
    "name": "words",
    "names": {
     "words": "['harvest', 'bag', 'lot']"
    }
   },
   {
    "line": 2,
    "name": "words",
    "change": "words.sort(key=len)",
    "names": {
     "words": "['bag', 'lot', 'harvest']"
    }
   },
   {
    "line": 3,
    "name": "shortest",
    "names": {
     "words": "['bag', 'lot', 'harvest']",
     "shortest": "'bag'"
    }
   },
   {
    "line": 4,
    "name": "words",
    "change": "words.sort()",
    "names": {
     "words": "['bag', 'harvest', 'lot']",
     "shortest": "'bag'"
    }
   },
   {
    "line": 5,
    "name": "first",
    "names": {
     "words": "['bag', 'harvest', 'lot']",
     "shortest": "'bag'",
     "first": "'bag'"
    }
   },
   {
    "line": 6,
    "name": "is_same",
    "names": {
     "words": "['bag', 'harvest', 'lot']",
     "shortest": "'bag'",
     "first": "'bag'",
     "is_same": "True"
    }
   }
  ]
 },
 "two_names": {
  "group": "aliasing",
  "title": "Two names, one list",
  "code": [
   "morning = [600, 480]",
   "day = morning",
   "day.append(720)",
   "size = len(morning)",
   "day = [100]",
   "is_same = day is morning"
  ],
  "steps": [
   {
    "line": 1,
    "name": "morning",
    "names": {
     "morning": "[600, 480]"
    },
    "lists": {
     "morning": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "day",
    "names": {
     "morning": "[600, 480]",
     "day": "[600, 480]"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "morning",
    "change": "day.append(720)",
    "also": [
     "day"
    ],
    "names": {
     "morning": "[600, 480, 720]",
     "day": "[600, 480, 720]"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "A"
     ]
    }
   },
   {
    "line": 4,
    "name": "size",
    "names": {
     "morning": "[600, 480, 720]",
     "day": "[600, 480, 720]",
     "size": "3"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "A"
     ]
    }
   },
   {
    "line": 5,
    "name": "day",
    "names": {
     "morning": "[600, 480, 720]",
     "day": "[100]",
     "size": "3"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "is_same",
    "names": {
     "morning": "[600, 480, 720]",
     "day": "[100]",
     "size": "3",
     "is_same": "False"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "B"
     ]
    }
   }
  ]
 },
 "a_copy": {
  "group": "aliasing",
  "title": "A copy",
  "code": [
   "morning = [600, 480]",
   "day = morning.copy()",
   "day.append(720)",
   "morning[0] = 0",
   "is_same = day is morning"
  ],
  "steps": [
   {
    "line": 1,
    "name": "morning",
    "names": {
     "morning": "[600, 480]"
    },
    "lists": {
     "morning": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "day",
    "names": {
     "morning": "[600, 480]",
     "day": "[600, 480]"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "day",
    "change": "day.append(720)",
    "names": {
     "morning": "[600, 480]",
     "day": "[600, 480, 720]"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "morning",
    "change": "morning[0] = 0",
    "names": {
     "morning": "[0, 480]",
     "day": "[600, 480, 720]"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "is_same",
    "names": {
     "morning": "[0, 480]",
     "day": "[600, 480, 720]",
     "is_same": "False"
    },
    "lists": {
     "morning": [
      "A"
     ],
     "day": [
      "B"
     ]
    }
   }
  ]
 },
 "in_function": {
  "group": "aliasing",
  "title": "A list as an argument",
  "code": [
   "def receive(weights, kg):",
   "    weights.append(kg)",
   "    kg = 0",
   "",
   "day = [600]",
   "bag = 60",
   "receive(day, bag)",
   "receive(day, bag)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "receive",
    "names": {},
    "lists": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {},
      "lists": {}
     }
    ]
   },
   {
    "line": 5,
    "name": "day",
    "names": {
     "day": "[600]"
    },
    "lists": {
     "day": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "day": "[600]"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "bag",
    "names": {
     "day": "[600]",
     "bag": "60"
    },
    "lists": {
     "day": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "day": "[600]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "receive",
    "caller": 7,
    "first": true,
    "end": 3,
    "names": {
     "weights": "[600]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "[600]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 1,
      "names": {
       "weights": "[600]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "receive",
    "caller": 7,
    "end": 3,
    "names": {
     "weights": "[600]",
     "kg": "60"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "[600]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 1,
      "names": {
       "weights": "[600]",
       "kg": "60"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights.append(kg)",
    "names": {
     "weights": "[600, 60]",
     "kg": "60"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "[600, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 2,
      "names": {
       "weights": "[600, 60]",
       "kg": "60"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "names": {
     "weights": "[600, 60]",
     "kg": "0"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "[600, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 3,
      "names": {
       "weights": "[600, 60]",
       "kg": "0"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "None",
    "function": "receive",
    "implicit": true,
    "names": {
     "weights": "[600, 60]",
     "kg": "0"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "[600, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 3,
      "names": {
       "weights": "[600, 60]",
       "kg": "0"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 7,
    "lost": "None",
    "effect": true,
    "names": {
     "day": "[600, 60]",
     "bag": "60"
    },
    "lists": {
     "day": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "[600, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "receive",
    "caller": 8,
    "first": true,
    "end": 3,
    "names": {
     "weights": "[600, 60]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "[600, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 1,
      "names": {
       "weights": "[600, 60]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "receive",
    "caller": 8,
    "end": 3,
    "names": {
     "weights": "[600, 60]",
     "kg": "60"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "[600, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 1,
      "names": {
       "weights": "[600, 60]",
       "kg": "60"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights.append(kg)",
    "names": {
     "weights": "[600, 60, 60]",
     "kg": "60"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "[600, 60, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 2,
      "names": {
       "weights": "[600, 60, 60]",
       "kg": "60"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "names": {
     "weights": "[600, 60, 60]",
     "kg": "0"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "[600, 60, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 3,
      "names": {
       "weights": "[600, 60, 60]",
       "kg": "0"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "None",
    "function": "receive",
    "implicit": true,
    "names": {
     "weights": "[600, 60, 60]",
     "kg": "0"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "[600, 60, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     },
     {
      "title": "receive",
      "line": 3,
      "names": {
       "weights": "[600, 60, 60]",
       "kg": "0"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 8,
    "lost": "None",
    "effect": true,
    "names": {
     "day": "[600, 60, 60]",
     "bag": "60"
    },
    "lists": {
     "day": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "[600, 60, 60]",
       "bag": "60"
      },
      "lists": {
       "day": [
        "A"
       ]
      }
     }
    ]
   }
  ]
 },
 "new_or_same": {
  "group": "aliasing",
  "title": "Change, or create?",
  "code": [
   "a = [1, 2]",
   "b = a",
   "a += [3]",
   "a = a + [4]",
   "a.append(5)",
   "size = len(b)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "a",
    "names": {
     "a": "[1, 2]"
    },
    "lists": {
     "a": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "b",
    "names": {
     "a": "[1, 2]",
     "b": "[1, 2]"
    },
    "lists": {
     "a": [
      "A"
     ],
     "b": [
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "a",
    "also": [
     "b"
    ],
    "names": {
     "a": "[1, 2, 3]",
     "b": "[1, 2, 3]"
    },
    "lists": {
     "a": [
      "A"
     ],
     "b": [
      "A"
     ]
    }
   },
   {
    "line": 4,
    "name": "a",
    "names": {
     "a": "[1, 2, 3, 4]",
     "b": "[1, 2, 3]"
    },
    "lists": {
     "a": [
      "B"
     ],
     "b": [
      "A"
     ]
    }
   },
   {
    "line": 5,
    "name": "a",
    "change": "a.append(5)",
    "names": {
     "a": "[1, 2, 3, 4, 5]",
     "b": "[1, 2, 3]"
    },
    "lists": {
     "a": [
      "B"
     ],
     "b": [
      "A"
     ]
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "a": "[1, 2, 3, 4, 5]",
     "b": "[1, 2, 3]",
     "size": "3"
    },
    "lists": {
     "a": [
      "B"
     ],
     "b": [
      "A"
     ]
    }
   }
  ]
 },
 "old_list": {
  "group": "aliasing",
  "title": "The default that remembers",
  "code": [
   "def register(kg, weights=[]):",
   "    weights.append(kg)",
   "    return weights",
   "",
   "monday = register(600)",
   "tuesday = register(480)",
   "other = register(60, [])"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "register",
    "names": {},
    "lists": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {},
      "lists": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "register",
    "caller": 5,
    "first": true,
    "end": 3,
    "names": {
     "kg": "600"
    },
    "lists": {},
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {},
      "lists": {}
     },
     {
      "title": "register",
      "line": 1,
      "names": {
       "kg": "600"
      },
      "lists": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "register",
    "caller": 5,
    "default": true,
    "end": 3,
    "names": {
     "kg": "600",
     "weights": "[]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {},
      "lists": {}
     },
     {
      "title": "register",
      "line": 1,
      "names": {
       "kg": "600",
       "weights": "[]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights.append(kg)",
    "names": {
     "kg": "600",
     "weights": "[600]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {},
      "lists": {}
     },
     {
      "title": "register",
      "line": 2,
      "names": {
       "kg": "600",
       "weights": "[600]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "[600]",
    "function": "register",
    "names": {
     "kg": "600",
     "weights": "[600]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {},
      "lists": {}
     },
     {
      "title": "register",
      "line": 3,
      "names": {
       "kg": "600",
       "weights": "[600]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "monday",
    "names": {
     "monday": "[600]"
    },
    "lists": {
     "monday": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "monday": "[600]"
      },
      "lists": {
       "monday": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "register",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "kg": "480"
    },
    "lists": {},
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "monday": "[600]"
      },
      "lists": {
       "monday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 1,
      "names": {
       "kg": "480"
      },
      "lists": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "register",
    "caller": 6,
    "default": true,
    "end": 3,
    "names": {
     "kg": "480",
     "weights": "[600]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "monday": "[600]"
      },
      "lists": {
       "monday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 1,
      "names": {
       "kg": "480",
       "weights": "[600]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights.append(kg)",
    "names": {
     "kg": "480",
     "weights": "[600, 480]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "monday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 2,
      "names": {
       "kg": "480",
       "weights": "[600, 480]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "[600, 480]",
    "function": "register",
    "names": {
     "kg": "480",
     "weights": "[600, 480]"
    },
    "lists": {
     "weights": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "monday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 3,
      "names": {
       "kg": "480",
       "weights": "[600, 480]"
      },
      "lists": {
       "weights": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "tuesday",
    "also": [
     "monday"
    ],
    "names": {
     "monday": "[600, 480]",
     "tuesday": "[600, 480]"
    },
    "lists": {
     "monday": [
      "A"
     ],
     "tuesday": [
      "A"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "monday": "[600, 480]",
       "tuesday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ],
       "tuesday": [
        "A"
       ]
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "register",
    "caller": 7,
    "first": true,
    "end": 3,
    "names": {
     "kg": "60"
    },
    "lists": {},
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "monday": "[600, 480]",
       "tuesday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ],
       "tuesday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 1,
      "names": {
       "kg": "60"
      },
      "lists": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "register",
    "caller": 7,
    "end": 3,
    "names": {
     "kg": "60",
     "weights": "[]"
    },
    "lists": {
     "weights": [
      "B"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "monday": "[600, 480]",
       "tuesday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ],
       "tuesday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 1,
      "names": {
       "kg": "60",
       "weights": "[]"
      },
      "lists": {
       "weights": [
        "B"
       ]
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights.append(kg)",
    "names": {
     "kg": "60",
     "weights": "[60]"
    },
    "lists": {
     "weights": [
      "B"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "monday": "[600, 480]",
       "tuesday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ],
       "tuesday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 2,
      "names": {
       "kg": "60",
       "weights": "[60]"
      },
      "lists": {
       "weights": [
        "B"
       ]
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "[60]",
    "function": "register",
    "names": {
     "kg": "60",
     "weights": "[60]"
    },
    "lists": {
     "weights": [
      "B"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "monday": "[600, 480]",
       "tuesday": "[600, 480]"
      },
      "lists": {
       "monday": [
        "A"
       ],
       "tuesday": [
        "A"
       ]
      }
     },
     {
      "title": "register",
      "line": 3,
      "names": {
       "kg": "60",
       "weights": "[60]"
      },
      "lists": {
       "weights": [
        "B"
       ]
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "other",
    "names": {
     "monday": "[600, 480]",
     "tuesday": "[600, 480]",
     "other": "[60]"
    },
    "lists": {
     "monday": [
      "A"
     ],
     "tuesday": [
      "A"
     ],
     "other": [
      "B"
     ]
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "monday": "[600, 480]",
       "tuesday": "[600, 480]",
       "other": "[60]"
      },
      "lists": {
       "monday": [
        "A"
       ],
       "tuesday": [
        "A"
       ],
       "other": [
        "B"
       ]
      }
     }
    ]
   }
  ]
 },
 "yard_places": {
  "group": "tables",
  "title": "Two rows of the yard",
  "code": [
   "yard = [[0, 0], [0, 0]]",
   "yard[0][1] = 60",
   "row = yard[1]",
   "row[0] = 45",
   "yard.append([30, 30])",
   "size = len(yard)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "yard",
    "names": {
     "yard": "[[0, 0], [0, 0]]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "name": "yard",
    "change": "yard[0][1] = 60",
    "names": {
     "yard": "[[0, 60], [0, 0]]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 3,
    "name": "row",
    "names": {
     "yard": "[[0, 60], [0, 0]]",
     "row": "[0, 0]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "row": [
      "C"
     ]
    }
   },
   {
    "line": 4,
    "name": "yard",
    "change": "row[0] = 45",
    "also": [
     "row"
    ],
    "names": {
     "yard": "[[0, 60], [45, 0]]",
     "row": "[45, 0]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "row": [
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "yard",
    "change": "yard.append([30, 30])",
    "names": {
     "yard": "[[0, 60], [45, 0], [30, 30]]",
     "row": "[45, 0]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C",
      "D"
     ],
     "row": [
      "C"
     ]
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "yard": "[[0, 60], [45, 0], [30, 30]]",
     "row": "[45, 0]",
     "size": "3"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C",
      "D"
     ],
     "row": [
      "C"
     ]
    }
   }
  ]
 },
 "row_totals": {
  "group": "tables",
  "title": "The total of each row",
  "code": [
   "yard = [[10, 20], [30, 40]]",
   "totals = []",
   "for row in yard:",
   "    totals.append(sum(row))",
   "last = yard[-1][-1]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "yard",
    "names": {
     "yard": "[[10, 20], [30, 40]]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "name": "totals",
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ]
    }
   },
   {
    "line": 3,
    "name": "row",
    "iteration": 1,
    "last": 4,
    "items": true,
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[]",
     "row": "[10, 20]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ],
     "row": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "totals",
    "change": "totals.append(sum(row))",
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[30]",
     "row": "[10, 20]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ],
     "row": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "row",
    "iteration": 2,
    "last": 4,
    "items": true,
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[30]",
     "row": "[30, 40]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ],
     "row": [
      "C"
     ]
    }
   },
   {
    "line": 4,
    "name": "totals",
    "change": "totals.append(sum(row))",
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[30, 70]",
     "row": "[30, 40]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ],
     "row": [
      "C"
     ]
    }
   },
   {
    "line": 3,
    "over": "row",
    "iteration": 3,
    "last": 4,
    "items": true,
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[30, 70]",
     "row": "[30, 40]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ],
     "row": [
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "last",
    "names": {
     "yard": "[[10, 20], [30, 40]]",
     "totals": "[30, 70]",
     "row": "[30, 40]",
     "last": "40"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "C"
     ],
     "totals": [
      "D"
     ],
     "row": [
      "C"
     ]
    }
   }
  ]
 },
 "same_row": {
  "group": "tables",
  "title": "The row that appears twice",
  "code": [
   "row = [0, 0]",
   "yard = [row, row]",
   "yard[0][0] = 60",
   "yard[1] = [0, 0]",
   "yard[0][1] = 45"
  ],
  "steps": [
   {
    "line": 1,
    "name": "row",
    "names": {
     "row": "[0, 0]"
    },
    "lists": {
     "row": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "yard",
    "names": {
     "row": "[0, 0]",
     "yard": "[[0, 0], [0, 0]]"
    },
    "lists": {
     "row": [
      "A"
     ],
     "yard": [
      "B",
      "A",
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "row",
    "change": "yard[0][0] = 60",
    "also": [
     "yard"
    ],
    "names": {
     "row": "[60, 0]",
     "yard": "[[60, 0], [60, 0]]"
    },
    "lists": {
     "row": [
      "A"
     ],
     "yard": [
      "B",
      "A",
      "A"
     ]
    }
   },
   {
    "line": 4,
    "name": "yard",
    "change": "yard[1] = [0, 0]",
    "names": {
     "row": "[60, 0]",
     "yard": "[[60, 0], [0, 0]]"
    },
    "lists": {
     "row": [
      "A"
     ],
     "yard": [
      "B",
      "A",
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "row",
    "change": "yard[0][1] = 45",
    "also": [
     "yard"
    ],
    "names": {
     "row": "[60, 45]",
     "yard": "[[60, 45], [0, 0]]"
    },
    "lists": {
     "row": [
      "A"
     ],
     "yard": [
      "B",
      "A",
      "C"
     ]
    }
   }
  ]
 },
 "times": {
  "group": "tables",
  "title": "Three rows, or only one?",
  "code": [
   "yard = [[0] * 2] * 3",
   "yard[0][1] = 60",
   "is_right = yard[2][1] == 0"
  ],
  "steps": [
   {
    "line": 1,
    "name": "yard",
    "names": {
     "yard": "[[0, 0], [0, 0], [0, 0]]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "B",
      "B"
     ]
    }
   },
   {
    "line": 2,
    "name": "yard",
    "change": "yard[0][1] = 60",
    "names": {
     "yard": "[[0, 60], [0, 60], [0, 60]]"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "B",
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "is_right",
    "names": {
     "yard": "[[0, 60], [0, 60], [0, 60]]",
     "is_right": "False"
    },
    "lists": {
     "yard": [
      "A",
      "B",
      "B",
      "B"
     ]
    }
   }
  ]
 },
 "outer_copy": {
  "group": "tables",
  "title": "A copy of the outer list",
  "code": [
   "plan = [[1, 2], [3, 4]]",
   "other = plan.copy()",
   "other.append([5, 6])",
   "other[0][0] = 9",
   "other[1] = [0, 0]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "plan",
    "names": {
     "plan": "[[1, 2], [3, 4]]"
    },
    "lists": {
     "plan": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "name": "other",
    "names": {
     "plan": "[[1, 2], [3, 4]]",
     "other": "[[1, 2], [3, 4]]"
    },
    "lists": {
     "plan": [
      "A",
      "B",
      "C"
     ],
     "other": [
      "D",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 3,
    "name": "other",
    "change": "other.append([5, 6])",
    "names": {
     "plan": "[[1, 2], [3, 4]]",
     "other": "[[1, 2], [3, 4], [5, 6]]"
    },
    "lists": {
     "plan": [
      "A",
      "B",
      "C"
     ],
     "other": [
      "D",
      "B",
      "C",
      "E"
     ]
    }
   },
   {
    "line": 4,
    "name": "plan",
    "change": "other[0][0] = 9",
    "also": [
     "other"
    ],
    "names": {
     "plan": "[[9, 2], [3, 4]]",
     "other": "[[9, 2], [3, 4], [5, 6]]"
    },
    "lists": {
     "plan": [
      "A",
      "B",
      "C"
     ],
     "other": [
      "D",
      "B",
      "C",
      "E"
     ]
    }
   },
   {
    "line": 5,
    "name": "other",
    "change": "other[1] = [0, 0]",
    "names": {
     "plan": "[[9, 2], [3, 4]]",
     "other": "[[9, 2], [0, 0], [5, 6]]"
    },
    "lists": {
     "plan": [
      "A",
      "B",
      "C"
     ],
     "other": [
      "D",
      "B",
      "F",
      "E"
     ]
    }
   }
  ]
 },
 "stock_book": {
  "group": "lookup",
  "title": "The stock of a store",
  "code": [
   "stock = {\"N\": 5}",
   "stock[\"W\"] = 2",
   "stock[\"N\"] += 1",
   "bags = stock[\"N\"]",
   "del stock[\"W\"]",
   "size = len(stock)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "stock",
    "names": {
     "stock": "{'N': 5}"
    }
   },
   {
    "line": 2,
    "name": "stock",
    "change": "stock[\"W\"] = 2",
    "names": {
     "stock": "{'N': 5, 'W': 2}"
    }
   },
   {
    "line": 3,
    "name": "stock",
    "change": "stock[\"N\"] += 1",
    "names": {
     "stock": "{'N': 6, 'W': 2}"
    }
   },
   {
    "line": 4,
    "name": "bags",
    "names": {
     "stock": "{'N': 6, 'W': 2}",
     "bags": "6"
    }
   },
   {
    "line": 5,
    "name": "stock",
    "change": "del stock[\"W\"]",
    "names": {
     "stock": "{'N': 6}",
     "bags": "6"
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "stock": "{'N': 6}",
     "bags": "6",
     "size": "1"
    }
   }
  ]
 },
 "counting": {
  "group": "lookup",
  "title": "How many of each?",
  "code": [
   "counts = {}",
   "for letter in \"aba\":",
   "    old = counts.get(letter, 0)",
   "    counts[letter] = old + 1",
   "total = sum(counts.values())"
  ],
  "steps": [
   {
    "line": 1,
    "name": "counts",
    "names": {
     "counts": "{}"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "iteration": 1,
    "last": 4,
    "names": {
     "counts": "{}",
     "letter": "'a'"
    }
   },
   {
    "line": 3,
    "name": "old",
    "names": {
     "counts": "{}",
     "letter": "'a'",
     "old": "0"
    }
   },
   {
    "line": 4,
    "name": "counts",
    "change": "counts[letter] = old + 1",
    "names": {
     "counts": "{'a': 1}",
     "letter": "'a'",
     "old": "0"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "iteration": 2,
    "last": 4,
    "names": {
     "counts": "{'a': 1}",
     "letter": "'b'",
     "old": "0"
    }
   },
   {
    "line": 3,
    "name": "old",
    "names": {
     "counts": "{'a': 1}",
     "letter": "'b'",
     "old": "0"
    }
   },
   {
    "line": 4,
    "name": "counts",
    "change": "counts[letter] = old + 1",
    "names": {
     "counts": "{'a': 1, 'b': 1}",
     "letter": "'b'",
     "old": "0"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "iteration": 3,
    "last": 4,
    "names": {
     "counts": "{'a': 1, 'b': 1}",
     "letter": "'a'",
     "old": "0"
    }
   },
   {
    "line": 3,
    "name": "old",
    "names": {
     "counts": "{'a': 1, 'b': 1}",
     "letter": "'a'",
     "old": "1"
    }
   },
   {
    "line": 4,
    "name": "counts",
    "change": "counts[letter] = old + 1",
    "names": {
     "counts": "{'a': 2, 'b': 1}",
     "letter": "'a'",
     "old": "1"
    }
   },
   {
    "line": 2,
    "over": "letter",
    "iteration": 4,
    "last": 4,
    "names": {
     "counts": "{'a': 2, 'b': 1}",
     "letter": "'a'",
     "old": "1"
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "counts": "{'a': 2, 'b': 1}",
     "letter": "'a'",
     "old": "1",
     "total": "3"
    }
   }
  ]
 },
 "get_or_not": {
  "group": "lookup",
  "title": "With and without get",
  "code": [
   "prices = {\"N\": 20}",
   "first = prices.get(\"W\")",
   "second = prices.get(\"W\", 0)",
   "is_there = \"W\" in prices",
   "prices[\"W\"] = 15",
   "third = prices.get(\"W\", 0)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "prices",
    "names": {
     "prices": "{'N': 20}"
    }
   },
   {
    "line": 2,
    "name": "first",
    "names": {
     "prices": "{'N': 20}",
     "first": "None"
    }
   },
   {
    "line": 3,
    "name": "second",
    "names": {
     "prices": "{'N': 20}",
     "first": "None",
     "second": "0"
    }
   },
   {
    "line": 4,
    "name": "is_there",
    "names": {
     "prices": "{'N': 20}",
     "first": "None",
     "second": "0",
     "is_there": "False"
    }
   },
   {
    "line": 5,
    "name": "prices",
    "change": "prices[\"W\"] = 15",
    "names": {
     "prices": "{'N': 20, 'W': 15}",
     "first": "None",
     "second": "0",
     "is_there": "False"
    }
   },
   {
    "line": 6,
    "name": "third",
    "names": {
     "prices": "{'N': 20, 'W': 15}",
     "first": "None",
     "second": "0",
     "is_there": "False",
     "third": "15"
    }
   }
  ]
 },
 "through_keys": {
  "group": "lookup",
  "title": "What does the loop give?",
  "code": [
   "stock = {\"N\": 5, \"W\": 2}",
   "total = 0",
   "for kind in stock:",
   "    total += stock[kind]",
   "is_there = 5 in stock"
  ],
  "steps": [
   {
    "line": 1,
    "name": "stock",
    "names": {
     "stock": "{'N': 5, 'W': 2}"
    }
   },
   {
    "line": 2,
    "name": "total",
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "0"
    }
   },
   {
    "line": 3,
    "name": "kind",
    "iteration": 1,
    "last": 4,
    "keys": true,
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "0",
     "kind": "'N'"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "5",
     "kind": "'N'"
    }
   },
   {
    "line": 3,
    "name": "kind",
    "iteration": 2,
    "last": 4,
    "keys": true,
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "5",
     "kind": "'W'"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "7",
     "kind": "'W'"
    }
   },
   {
    "line": 3,
    "over": "kind",
    "iteration": 3,
    "last": 4,
    "keys": true,
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "7",
     "kind": "'W'"
    }
   },
   {
    "line": 5,
    "name": "is_there",
    "names": {
     "stock": "{'N': 5, 'W': 2}",
     "total": "7",
     "kind": "'W'",
     "is_there": "False"
    }
   }
  ]
 },
 "first_place": {
  "group": "lookup",
  "title": "Only the first time",
  "code": [
   "word = \"noon\"",
   "places = {}",
   "for i in range(len(word)):",
   "    if word[i] not in places:",
   "        places[word[i]] = i",
   "size = len(places)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "word",
    "names": {
     "word": "'noon'"
    }
   },
   {
    "line": 2,
    "name": "places",
    "names": {
     "word": "'noon'",
     "places": "{}"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 1,
    "last": 5,
    "names": {
     "word": "'noon'",
     "places": "{}",
     "i": "0"
    }
   },
   {
    "line": 4,
    "test": "word[i] not in places",
    "value": "True",
    "names": {
     "word": "'noon'",
     "places": "{}",
     "i": "0"
    }
   },
   {
    "line": 5,
    "name": "places",
    "change": "places[word[i]] = i",
    "names": {
     "word": "'noon'",
     "places": "{'n': 0}",
     "i": "0"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 2,
    "last": 5,
    "names": {
     "word": "'noon'",
     "places": "{'n': 0}",
     "i": "1"
    }
   },
   {
    "line": 4,
    "test": "word[i] not in places",
    "value": "True",
    "names": {
     "word": "'noon'",
     "places": "{'n': 0}",
     "i": "1"
    }
   },
   {
    "line": 5,
    "name": "places",
    "change": "places[word[i]] = i",
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "1"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 3,
    "last": 5,
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "2"
    }
   },
   {
    "line": 4,
    "test": "word[i] not in places",
    "value": "False",
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "2"
    }
   },
   {
    "line": 3,
    "name": "i",
    "iteration": 4,
    "last": 5,
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "3"
    }
   },
   {
    "line": 4,
    "test": "word[i] not in places",
    "value": "False",
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "3"
    }
   },
   {
    "line": 3,
    "over": "i",
    "iteration": 5,
    "last": 5,
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "3"
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "word": "'noon'",
     "places": "{'n': 0, 'o': 1}",
     "i": "3",
     "size": "2"
    }
   }
  ]
 },
 "by_length": {
  "group": "grouping",
  "title": "Words by length",
  "code": [
   "groups = {}",
   "for word in [\"bag\", \"lot\", \"yard\"]:",
   "    size = len(word)",
   "    if size not in groups:",
   "        groups[size] = []",
   "    groups[size].append(word)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "groups",
    "names": {
     "groups": "{}"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "word",
    "iteration": 1,
    "last": 6,
    "items": true,
    "names": {
     "groups": "{}",
     "word": "'bag'"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "size",
    "names": {
     "groups": "{}",
     "word": "'bag'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 4,
    "test": "size not in groups",
    "value": "True",
    "names": {
     "groups": "{}",
     "word": "'bag'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 5,
    "name": "groups",
    "change": "groups[size] = []",
    "names": {
     "groups": "{3: []}",
     "word": "'bag'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "groups",
    "change": "groups[size].append(word)",
    "names": {
     "groups": "{3: ['bag']}",
     "word": "'bag'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 2,
    "name": "word",
    "iteration": 2,
    "last": 6,
    "items": true,
    "names": {
     "groups": "{3: ['bag']}",
     "word": "'lot'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "size",
    "names": {
     "groups": "{3: ['bag']}",
     "word": "'lot'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 4,
    "test": "size not in groups",
    "value": "False",
    "names": {
     "groups": "{3: ['bag']}",
     "word": "'lot'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "groups",
    "change": "groups[size].append(word)",
    "names": {
     "groups": "{3: ['bag', 'lot']}",
     "word": "'lot'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 2,
    "name": "word",
    "iteration": 3,
    "last": 6,
    "items": true,
    "names": {
     "groups": "{3: ['bag', 'lot']}",
     "word": "'yard'",
     "size": "3"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "size",
    "names": {
     "groups": "{3: ['bag', 'lot']}",
     "word": "'yard'",
     "size": "4"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 4,
    "test": "size not in groups",
    "value": "True",
    "names": {
     "groups": "{3: ['bag', 'lot']}",
     "word": "'yard'",
     "size": "4"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "groups",
    "change": "groups[size] = []",
    "names": {
     "groups": "{3: ['bag', 'lot'], 4: []}",
     "word": "'yard'",
     "size": "4"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 6,
    "name": "groups",
    "change": "groups[size].append(word)",
    "names": {
     "groups": "{3: ['bag', 'lot'], 4: ['yard']}",
     "word": "'yard'",
     "size": "4"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "over": "word",
    "iteration": 4,
    "last": 6,
    "items": true,
    "names": {
     "groups": "{3: ['bag', 'lot'], 4: ['yard']}",
     "word": "'yard'",
     "size": "4"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   }
  ]
 },
 "group_total": {
  "group": "grouping",
  "title": "A total for each name",
  "code": [
   "lots = [(\"A\", 6), (\"B\", 3), (\"A\", 1)]",
   "totals = {}",
   "for lot in lots:",
   "    name = lot[0]",
   "    old = totals.get(name, 0)",
   "    totals[name] = old + lot[1]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "lots",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]"
    },
    "lists": {
     "lots": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "totals",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{}"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "lot",
    "iteration": 1,
    "last": 6,
    "items": true,
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{}",
     "lot": "('A', 6)"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "name",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{}",
     "lot": "('A', 6)",
     "name": "'A'"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "old",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{}",
     "lot": "('A', 6)",
     "name": "'A'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "totals",
    "change": "totals[name] = old + lot[1]",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6}",
     "lot": "('A', 6)",
     "name": "'A'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "lot",
    "iteration": 2,
    "last": 6,
    "items": true,
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6}",
     "lot": "('B', 3)",
     "name": "'A'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "name",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6}",
     "lot": "('B', 3)",
     "name": "'B'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "old",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6}",
     "lot": "('B', 3)",
     "name": "'B'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "totals",
    "change": "totals[name] = old + lot[1]",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6, 'B': 3}",
     "lot": "('B', 3)",
     "name": "'B'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "lot",
    "iteration": 3,
    "last": 6,
    "items": true,
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6, 'B': 3}",
     "lot": "('A', 1)",
     "name": "'B'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "name",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6, 'B': 3}",
     "lot": "('A', 1)",
     "name": "'A'",
     "old": "0"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "old",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 6, 'B': 3}",
     "lot": "('A', 1)",
     "name": "'A'",
     "old": "6"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "totals",
    "change": "totals[name] = old + lot[1]",
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 7, 'B': 3}",
     "lot": "('A', 1)",
     "name": "'A'",
     "old": "6"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "over": "lot",
    "iteration": 4,
    "last": 6,
    "items": true,
    "names": {
     "lots": "[('A', 6), ('B', 3), ('A', 1)]",
     "totals": "{'A': 7, 'B': 3}",
     "lot": "('A', 1)",
     "name": "'A'",
     "old": "6"
    },
    "lists": {
     "lots": [
      "A"
     ],
     "totals": [
      "B"
     ]
    }
   }
  ]
 },
 "group_forgets": {
  "group": "grouping",
  "title": "The group that forgets",
  "code": [
   "groups = {}",
   "for n in [1, 2, 3]:",
   "    rest = n % 2",
   "    groups[rest] = []",
   "    groups[rest].append(n)",
   "is_right = groups[1] == [1, 3]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "groups",
    "names": {
     "groups": "{}"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 1,
    "last": 5,
    "items": true,
    "names": {
     "groups": "{}",
     "n": "1"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "rest",
    "names": {
     "groups": "{}",
     "n": "1",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A"
     ]
    }
   },
   {
    "line": 4,
    "name": "groups",
    "change": "groups[rest] = []",
    "names": {
     "groups": "{1: []}",
     "n": "1",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "groups",
    "change": "groups[rest].append(n)",
    "names": {
     "groups": "{1: [1]}",
     "n": "1",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 2,
    "last": 5,
    "items": true,
    "names": {
     "groups": "{1: [1]}",
     "n": "2",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "rest",
    "names": {
     "groups": "{1: [1]}",
     "n": "2",
     "rest": "0"
    },
    "lists": {
     "groups": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "groups",
    "change": "groups[rest] = []",
    "names": {
     "groups": "{1: [1], 0: []}",
     "n": "2",
     "rest": "0"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "groups",
    "change": "groups[rest].append(n)",
    "names": {
     "groups": "{1: [1], 0: [2]}",
     "n": "2",
     "rest": "0"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "name": "n",
    "iteration": 3,
    "last": 5,
    "items": true,
    "names": {
     "groups": "{1: [1], 0: [2]}",
     "n": "3",
     "rest": "0"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 3,
    "name": "rest",
    "names": {
     "groups": "{1: [1], 0: [2]}",
     "n": "3",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 4,
    "name": "groups",
    "change": "groups[rest] = []",
    "names": {
     "groups": "{1: [], 0: [2]}",
     "n": "3",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "D",
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "groups",
    "change": "groups[rest].append(n)",
    "names": {
     "groups": "{1: [3], 0: [2]}",
     "n": "3",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "D",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "over": "n",
    "iteration": 4,
    "last": 5,
    "items": true,
    "names": {
     "groups": "{1: [3], 0: [2]}",
     "n": "3",
     "rest": "1"
    },
    "lists": {
     "groups": [
      "A",
      "D",
      "C"
     ]
    }
   },
   {
    "line": 6,
    "name": "is_right",
    "names": {
     "groups": "{1: [3], 0: [2]}",
     "n": "3",
     "rest": "1",
     "is_right": "False"
    },
    "lists": {
     "groups": [
      "A",
      "D",
      "C"
     ]
    }
   }
  ]
 },
 "one_for_all": {
  "group": "grouping",
  "title": "One list for all",
  "code": [
   "empty = []",
   "groups = {\"N\": empty, \"W\": empty}",
   "groups[\"N\"].append(7)",
   "groups[\"W\"] = []",
   "groups[\"W\"].append(8)",
   "size = len(empty)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "empty",
    "names": {
     "empty": "[]"
    },
    "lists": {
     "empty": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "groups",
    "names": {
     "empty": "[]",
     "groups": "{'N': [], 'W': []}"
    },
    "lists": {
     "empty": [
      "A"
     ],
     "groups": [
      "B",
      "A",
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "empty",
    "change": "groups[\"N\"].append(7)",
    "also": [
     "groups"
    ],
    "names": {
     "empty": "[7]",
     "groups": "{'N': [7], 'W': [7]}"
    },
    "lists": {
     "empty": [
      "A"
     ],
     "groups": [
      "B",
      "A",
      "A"
     ]
    }
   },
   {
    "line": 4,
    "name": "groups",
    "change": "groups[\"W\"] = []",
    "names": {
     "empty": "[7]",
     "groups": "{'N': [7], 'W': []}"
    },
    "lists": {
     "empty": [
      "A"
     ],
     "groups": [
      "B",
      "A",
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "groups",
    "change": "groups[\"W\"].append(8)",
    "names": {
     "empty": "[7]",
     "groups": "{'N': [7], 'W': [8]}"
    },
    "lists": {
     "empty": [
      "A"
     ],
     "groups": [
      "B",
      "A",
      "C"
     ]
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "empty": "[7]",
     "groups": "{'N': [7], 'W': [8]}",
     "size": "1"
    },
    "lists": {
     "empty": [
      "A"
     ],
     "groups": [
      "B",
      "A",
      "C"
     ]
    }
   }
  ]
 },
 "inverted": {
  "group": "grouping",
  "title": "From the lot to the name, and back",
  "code": [
   "owner = {7: \"Ana\", 8: \"Rui\", 9: \"Ana\"}",
   "lots = {}",
   "for number in owner:",
   "    name = owner[number]",
   "    if name not in lots:",
   "        lots[name] = []",
   "    lots[name].append(number)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "owner",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}"
    },
    "lists": {
     "owner": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "lots",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{}"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "number",
    "iteration": 1,
    "last": 7,
    "keys": true,
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{}",
     "number": "7"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "name",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{}",
     "number": "7",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B"
     ]
    }
   },
   {
    "line": 5,
    "test": "name not in lots",
    "value": "True",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{}",
     "number": "7",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B"
     ]
    }
   },
   {
    "line": 6,
    "name": "lots",
    "change": "lots[name] = []",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': []}",
     "number": "7",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C"
     ]
    }
   },
   {
    "line": 7,
    "name": "lots",
    "change": "lots[name].append(number)",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7]}",
     "number": "7",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C"
     ]
    }
   },
   {
    "line": 3,
    "name": "number",
    "iteration": 2,
    "last": 7,
    "keys": true,
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7]}",
     "number": "8",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C"
     ]
    }
   },
   {
    "line": 4,
    "name": "name",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7]}",
     "number": "8",
     "name": "'Rui'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C"
     ]
    }
   },
   {
    "line": 5,
    "test": "name not in lots",
    "value": "True",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7]}",
     "number": "8",
     "name": "'Rui'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C"
     ]
    }
   },
   {
    "line": 6,
    "name": "lots",
    "change": "lots[name] = []",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7], 'Rui': []}",
     "number": "8",
     "name": "'Rui'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   },
   {
    "line": 7,
    "name": "lots",
    "change": "lots[name].append(number)",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7], 'Rui': [8]}",
     "number": "8",
     "name": "'Rui'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   },
   {
    "line": 3,
    "name": "number",
    "iteration": 3,
    "last": 7,
    "keys": true,
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7], 'Rui': [8]}",
     "number": "9",
     "name": "'Rui'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   },
   {
    "line": 4,
    "name": "name",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7], 'Rui': [8]}",
     "number": "9",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   },
   {
    "line": 5,
    "test": "name not in lots",
    "value": "False",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7], 'Rui': [8]}",
     "number": "9",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   },
   {
    "line": 7,
    "name": "lots",
    "change": "lots[name].append(number)",
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7, 9], 'Rui': [8]}",
     "number": "9",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   },
   {
    "line": 3,
    "over": "number",
    "iteration": 4,
    "last": 7,
    "keys": true,
    "names": {
     "owner": "{7: 'Ana', 8: 'Rui', 9: 'Ana'}",
     "lots": "{'Ana': [7, 9], 'Rui': [8]}",
     "number": "9",
     "name": "'Ana'"
    },
    "lists": {
     "owner": [
      "A"
     ],
     "lots": [
      "B",
      "C",
      "D"
     ]
    }
   }
  ]
 },
 "one_record": {
  "group": "records",
  "title": "A record inside a dictionary",
  "code": [
   "lot = {\"kg\": 60, \"score\": 86}",
   "harvest = {7: lot}",
   "harvest[7][\"kg\"] = 75",
   "weight_kg = lot[\"kg\"]",
   "lot = {\"kg\": 30, \"score\": 91}",
   "harvest[8] = lot",
   "size = len(harvest)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "lot",
    "names": {
     "lot": "{'kg': 60, 'score': 86}"
    },
    "lists": {
     "lot": [
      "A"
     ]
    }
   },
   {
    "line": 2,
    "name": "harvest",
    "names": {
     "lot": "{'kg': 60, 'score': 86}",
     "harvest": "{7: {'kg': 60, 'score': 86}}"
    },
    "lists": {
     "lot": [
      "A"
     ],
     "harvest": [
      "B",
      "A"
     ]
    }
   },
   {
    "line": 3,
    "name": "lot",
    "change": "harvest[7][\"kg\"] = 75",
    "also": [
     "harvest"
    ],
    "names": {
     "lot": "{'kg': 75, 'score': 86}",
     "harvest": "{7: {'kg': 75, 'score': 86}}"
    },
    "lists": {
     "lot": [
      "A"
     ],
     "harvest": [
      "B",
      "A"
     ]
    }
   },
   {
    "line": 4,
    "name": "weight_kg",
    "names": {
     "lot": "{'kg': 75, 'score': 86}",
     "harvest": "{7: {'kg': 75, 'score': 86}}",
     "weight_kg": "75"
    },
    "lists": {
     "lot": [
      "A"
     ],
     "harvest": [
      "B",
      "A"
     ]
    }
   },
   {
    "line": 5,
    "name": "lot",
    "names": {
     "lot": "{'kg': 30, 'score': 91}",
     "harvest": "{7: {'kg': 75, 'score': 86}}",
     "weight_kg": "75"
    },
    "lists": {
     "lot": [
      "C"
     ],
     "harvest": [
      "B",
      "A"
     ]
    }
   },
   {
    "line": 6,
    "name": "harvest",
    "change": "harvest[8] = lot",
    "names": {
     "lot": "{'kg': 30, 'score': 91}",
     "harvest": "{7: {'kg': 75, 'score': 86}, 8: {'kg': 30, 'score': 91}}",
     "weight_kg": "75"
    },
    "lists": {
     "lot": [
      "C"
     ],
     "harvest": [
      "B",
      "A",
      "C"
     ]
    }
   },
   {
    "line": 7,
    "name": "size",
    "names": {
     "lot": "{'kg': 30, 'score': 91}",
     "harvest": "{7: {'kg': 75, 'score': 86}, 8: {'kg': 30, 'score': 91}}",
     "weight_kg": "75",
     "size": "2"
    },
    "lists": {
     "lot": [
      "C"
     ],
     "harvest": [
      "B",
      "A",
      "C"
     ]
    }
   }
  ]
 },
 "lists_inside": {
  "group": "records",
  "title": "Lists inside a dictionary",
  "code": [
   "weights = {\"Ana\": [60, 30]}",
   "weights[\"Ana\"].append(15)",
   "last = weights[\"Ana\"][-1]",
   "weights[\"Rui\"] = []",
   "size = len(weights[\"Ana\"])"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weights",
    "names": {
     "weights": "{'Ana': [60, 30]}"
    },
    "lists": {
     "weights": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 2,
    "name": "weights",
    "change": "weights[\"Ana\"].append(15)",
    "names": {
     "weights": "{'Ana': [60, 30, 15]}"
    },
    "lists": {
     "weights": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "last",
    "names": {
     "weights": "{'Ana': [60, 30, 15]}",
     "last": "15"
    },
    "lists": {
     "weights": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "weights",
    "change": "weights[\"Rui\"] = []",
    "names": {
     "weights": "{'Ana': [60, 30, 15], 'Rui': []}",
     "last": "15"
    },
    "lists": {
     "weights": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "weights": "{'Ana': [60, 30, 15], 'Rui': []}",
     "last": "15",
     "size": "3"
    },
    "lists": {
     "weights": [
      "A",
      "B",
      "C"
     ]
    }
   }
  ]
 },
 "record_loop": {
  "group": "records",
  "title": "A loop that changes the records",
  "code": [
   "lots = [{\"kg\": 60}, {\"kg\": 45}]",
   "total = 0",
   "for lot in lots:",
   "    lot[\"kg\"] -= 5",
   "    total += lot[\"kg\"]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "lots",
    "names": {
     "lots": "[{'kg': 60}, {'kg': 45}]"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 2,
    "name": "total",
    "names": {
     "lots": "[{'kg': 60}, {'kg': 45}]",
     "total": "0"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ]
    }
   },
   {
    "line": 3,
    "name": "lot",
    "iteration": 1,
    "last": 5,
    "items": true,
    "names": {
     "lots": "[{'kg': 60}, {'kg': 45}]",
     "total": "0",
     "lot": "{'kg': 60}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "lots",
    "change": "lot[\"kg\"] -= 5",
    "also": [
     "lot"
    ],
    "names": {
     "lots": "[{'kg': 55}, {'kg': 45}]",
     "total": "0",
     "lot": "{'kg': 55}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "B"
     ]
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "lots": "[{'kg': 55}, {'kg': 45}]",
     "total": "55",
     "lot": "{'kg': 55}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "lot",
    "iteration": 2,
    "last": 5,
    "items": true,
    "names": {
     "lots": "[{'kg': 55}, {'kg': 45}]",
     "total": "55",
     "lot": "{'kg': 45}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "C"
     ]
    }
   },
   {
    "line": 4,
    "name": "lots",
    "change": "lot[\"kg\"] -= 5",
    "also": [
     "lot"
    ],
    "names": {
     "lots": "[{'kg': 55}, {'kg': 40}]",
     "total": "55",
     "lot": "{'kg': 40}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "C"
     ]
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "lots": "[{'kg': 55}, {'kg': 40}]",
     "total": "95",
     "lot": "{'kg': 40}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "C"
     ]
    }
   },
   {
    "line": 3,
    "over": "lot",
    "iteration": 3,
    "last": 5,
    "items": true,
    "names": {
     "lots": "[{'kg': 55}, {'kg': 40}]",
     "total": "95",
     "lot": "{'kg': 40}"
    },
    "lists": {
     "lots": [
      "A",
      "B",
      "C"
     ],
     "lot": [
      "C"
     ]
    }
   }
  ]
 },
 "record_copy": {
  "group": "records",
  "title": "A copy of the outer dictionary",
  "code": [
   "harvest = {7: {\"kg\": 60}}",
   "other = harvest.copy()",
   "other[7][\"kg\"] = 75",
   "other[8] = {\"kg\": 20}",
   "size = len(harvest)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "harvest",
    "names": {
     "harvest": "{7: {'kg': 60}}"
    },
    "lists": {
     "harvest": [
      "A",
      "B"
     ]
    }
   },
   {
    "line": 2,
    "name": "other",
    "names": {
     "harvest": "{7: {'kg': 60}}",
     "other": "{7: {'kg': 60}}"
    },
    "lists": {
     "harvest": [
      "A",
      "B"
     ],
     "other": [
      "C",
      "B"
     ]
    }
   },
   {
    "line": 3,
    "name": "harvest",
    "change": "other[7][\"kg\"] = 75",
    "also": [
     "other"
    ],
    "names": {
     "harvest": "{7: {'kg': 75}}",
     "other": "{7: {'kg': 75}}"
    },
    "lists": {
     "harvest": [
      "A",
      "B"
     ],
     "other": [
      "C",
      "B"
     ]
    }
   },
   {
    "line": 4,
    "name": "other",
    "change": "other[8] = {\"kg\": 20}",
    "names": {
     "harvest": "{7: {'kg': 75}}",
     "other": "{7: {'kg': 75}, 8: {'kg': 20}}"
    },
    "lists": {
     "harvest": [
      "A",
      "B"
     ],
     "other": [
      "C",
      "B",
      "D"
     ]
    }
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "harvest": "{7: {'kg': 75}}",
     "other": "{7: {'kg': 75}, 8: {'kg': 20}}",
     "size": "1"
    },
    "lists": {
     "harvest": [
      "A",
      "B"
     ],
     "other": [
      "C",
      "B",
      "D"
     ]
    }
   }
  ]
 },
 "two_days": {
  "group": "sets",
  "title": "Two days",
  "code": [
   "monday = {1, 2, 3}",
   "tuesday = {3, 4}",
   "both = monday & tuesday",
   "all_lots = monday | tuesday",
   "only_monday = monday - tuesday",
   "only_one = monday ^ tuesday"
  ],
  "steps": [
   {
    "line": 1,
    "name": "monday",
    "names": {
     "monday": "{1, 2, 3}"
    }
   },
   {
    "line": 2,
    "name": "tuesday",
    "names": {
     "monday": "{1, 2, 3}",
     "tuesday": "{3, 4}"
    }
   },
   {
    "line": 3,
    "name": "both",
    "names": {
     "monday": "{1, 2, 3}",
     "tuesday": "{3, 4}",
     "both": "{3}"
    }
   },
   {
    "line": 4,
    "name": "all_lots",
    "names": {
     "monday": "{1, 2, 3}",
     "tuesday": "{3, 4}",
     "both": "{3}",
     "all_lots": "{1, 2, 3, 4}"
    }
   },
   {
    "line": 5,
    "name": "only_monday",
    "names": {
     "monday": "{1, 2, 3}",
     "tuesday": "{3, 4}",
     "both": "{3}",
     "all_lots": "{1, 2, 3, 4}",
     "only_monday": "{1, 2}"
    }
   },
   {
    "line": 6,
    "name": "only_one",
    "names": {
     "monday": "{1, 2, 3}",
     "tuesday": "{3, 4}",
     "both": "{3}",
     "all_lots": "{1, 2, 3, 4}",
     "only_monday": "{1, 2}",
     "only_one": "{1, 2, 4}"
    }
   }
  ]
 },
 "no_repeats": {
  "group": "sets",
  "title": "Without repetitions",
  "code": [
   "codes = [5, 3, 5, 3, 5]",
   "unique = set(codes)",
   "size = len(unique)",
   "has_repeats = size < len(codes)",
   "ordered = sorted(unique)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "codes",
    "names": {
     "codes": "[5, 3, 5, 3, 5]"
    }
   },
   {
    "line": 2,
    "name": "unique",
    "names": {
     "codes": "[5, 3, 5, 3, 5]",
     "unique": "{3, 5}"
    }
   },
   {
    "line": 3,
    "name": "size",
    "names": {
     "codes": "[5, 3, 5, 3, 5]",
     "unique": "{3, 5}",
     "size": "2"
    }
   },
   {
    "line": 4,
    "name": "has_repeats",
    "names": {
     "codes": "[5, 3, 5, 3, 5]",
     "unique": "{3, 5}",
     "size": "2",
     "has_repeats": "True"
    }
   },
   {
    "line": 5,
    "name": "ordered",
    "names": {
     "codes": "[5, 3, 5, 3, 5]",
     "unique": "{3, 5}",
     "size": "2",
     "has_repeats": "True",
     "ordered": "[3, 5]"
    }
   }
  ]
 },
 "in_out": {
  "group": "sets",
  "title": "Put, and put again",
  "code": [
   "ready = set()",
   "ready.add(4)",
   "ready.add(4)",
   "ready.add(2)",
   "ready.discard(9)",
   "size = len(ready)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "ready",
    "names": {
     "ready": "set()"
    }
   },
   {
    "line": 2,
    "name": "ready",
    "change": "ready.add(4)",
    "names": {
     "ready": "{4}"
    }
   },
   {
    "line": 3,
    "lost": "None",
    "names": {
     "ready": "{4}"
    }
   },
   {
    "line": 4,
    "name": "ready",
    "change": "ready.add(2)",
    "names": {
     "ready": "{2, 4}"
    }
   },
   {
    "line": 5,
    "lost": "None",
    "names": {
     "ready": "{2, 4}"
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "ready": "{2, 4}",
     "size": "2"
    }
   }
  ]
 },
 "first_repeated": {
  "group": "sets",
  "title": "The first that repeats",
  "code": [
   "seen = set()",
   "found = None",
   "for n in [2, 5, 2, 7]:",
   "    if n in seen:",
   "        found = n",
   "        break",
   "    seen.add(n)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "seen",
    "names": {
     "seen": "set()"
    }
   },
   {
    "line": 2,
    "name": "found",
    "names": {
     "seen": "set()",
     "found": "None"
    }
   },
   {
    "line": 3,
    "name": "n",
    "iteration": 1,
    "last": 7,
    "items": true,
    "names": {
     "seen": "set()",
     "found": "None",
     "n": "2"
    }
   },
   {
    "line": 4,
    "test": "n in seen",
    "value": "False",
    "names": {
     "seen": "set()",
     "found": "None",
     "n": "2"
    }
   },
   {
    "line": 7,
    "name": "seen",
    "change": "seen.add(n)",
    "names": {
     "seen": "{2}",
     "found": "None",
     "n": "2"
    }
   },
   {
    "line": 3,
    "name": "n",
    "iteration": 2,
    "last": 7,
    "items": true,
    "names": {
     "seen": "{2}",
     "found": "None",
     "n": "5"
    }
   },
   {
    "line": 4,
    "test": "n in seen",
    "value": "False",
    "names": {
     "seen": "{2}",
     "found": "None",
     "n": "5"
    }
   },
   {
    "line": 7,
    "name": "seen",
    "change": "seen.add(n)",
    "names": {
     "seen": "{2, 5}",
     "found": "None",
     "n": "5"
    }
   },
   {
    "line": 3,
    "name": "n",
    "iteration": 3,
    "last": 7,
    "items": true,
    "names": {
     "seen": "{2, 5}",
     "found": "None",
     "n": "2"
    }
   },
   {
    "line": 4,
    "test": "n in seen",
    "value": "True",
    "names": {
     "seen": "{2, 5}",
     "found": "None",
     "n": "2"
    }
   },
   {
    "line": 5,
    "name": "found",
    "names": {
     "seen": "{2, 5}",
     "found": "2",
     "n": "2"
    }
   },
   {
    "line": 6,
    "jump": "break",
    "loop": 3,
    "names": {
     "seen": "{2, 5}",
     "found": "2",
     "n": "2"
    }
   }
  ]
 },
 "needed": {
  "group": "sets",
  "title": "Is anything missing?",
  "code": [
   "needed = {1, 2, 3}",
   "done = {1, 3, 6}",
   "missing = needed - done",
   "is_ready = needed <= done",
   "done |= missing",
   "is_ready = needed <= done"
  ],
  "steps": [
   {
    "line": 1,
    "name": "needed",
    "names": {
     "needed": "{1, 2, 3}"
    }
   },
   {
    "line": 2,
    "name": "done",
    "names": {
     "needed": "{1, 2, 3}",
     "done": "{1, 3, 6}"
    }
   },
   {
    "line": 3,
    "name": "missing",
    "names": {
     "needed": "{1, 2, 3}",
     "done": "{1, 3, 6}",
     "missing": "{2}"
    }
   },
   {
    "line": 4,
    "name": "is_ready",
    "names": {
     "needed": "{1, 2, 3}",
     "done": "{1, 3, 6}",
     "missing": "{2}",
     "is_ready": "False"
    }
   },
   {
    "line": 5,
    "name": "done",
    "names": {
     "needed": "{1, 2, 3}",
     "done": "{1, 2, 3, 6}",
     "missing": "{2}",
     "is_ready": "False"
    }
   },
   {
    "line": 6,
    "name": "is_ready",
    "names": {
     "needed": "{1, 2, 3}",
     "done": "{1, 2, 3, 6}",
     "missing": "{2}",
     "is_ready": "True"
    }
   }
  ]
 },
 "one_line": {
  "group": "comprehensions",
  "title": "The same list, twice",
  "code": [
   "weights = [600, 45, 480]",
   "bags = []",
   "for kg in weights:",
   "    if kg >= 60:",
   "        bags.append(kg // 60)",
   "same = [kg // 60 for kg in weights if kg >= 60]",
   "is_same = bags == same"
  ],
  "steps": [
   {
    "line": 1,
    "name": "weights",
    "names": {
     "weights": "[600, 45, 480]"
    }
   },
   {
    "line": 2,
    "name": "bags",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[]"
    }
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 1,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[]",
     "kg": "600"
    }
   },
   {
    "line": 4,
    "test": "kg >= 60",
    "value": "True",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[]",
     "kg": "600"
    }
   },
   {
    "line": 5,
    "name": "bags",
    "change": "bags.append(kg // 60)",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10]",
     "kg": "600"
    }
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 2,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10]",
     "kg": "45"
    }
   },
   {
    "line": 4,
    "test": "kg >= 60",
    "value": "False",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10]",
     "kg": "45"
    }
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 3,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10]",
     "kg": "480"
    }
   },
   {
    "line": 4,
    "test": "kg >= 60",
    "value": "True",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10]",
     "kg": "480"
    }
   },
   {
    "line": 5,
    "name": "bags",
    "change": "bags.append(kg // 60)",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10, 8]",
     "kg": "480"
    }
   },
   {
    "line": 3,
    "over": "kg",
    "iteration": 4,
    "last": 5,
    "items": true,
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10, 8]",
     "kg": "480"
    }
   },
   {
    "line": 6,
    "name": "same",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10, 8]",
     "kg": "480",
     "same": "[10, 8]"
    }
   },
   {
    "line": 7,
    "name": "is_same",
    "names": {
     "weights": "[600, 45, 480]",
     "bags": "[10, 8]",
     "kg": "480",
     "same": "[10, 8]",
     "is_same": "True"
    }
   }
  ]
 },
 "numbered": {
  "group": "comprehensions",
  "title": "The places of a letter",
  "code": [
   "places = []",
   "for i, letter in enumerate(\"NWN\"):",
   "    if letter == \"N\":",
   "        places.append(i)",
   "last = places[-1]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "places",
    "names": {
     "places": "[]"
    }
   },
   {
    "line": 2,
    "name": "i",
    "unpacks": "(0, 'N')",
    "iteration": 1,
    "last": 4,
    "groups": true,
    "names": {
     "places": "[]",
     "i": "0"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "unpacks": "(0, 'N')",
    "names": {
     "places": "[]",
     "i": "0",
     "letter": "'N'"
    }
   },
   {
    "line": 3,
    "test": "letter == \"N\"",
    "value": "True",
    "names": {
     "places": "[]",
     "i": "0",
     "letter": "'N'"
    }
   },
   {
    "line": 4,
    "name": "places",
    "change": "places.append(i)",
    "names": {
     "places": "[0]",
     "i": "0",
     "letter": "'N'"
    }
   },
   {
    "line": 2,
    "name": "i",
    "unpacks": "(1, 'W')",
    "iteration": 2,
    "last": 4,
    "groups": true,
    "names": {
     "places": "[0]",
     "i": "1",
     "letter": "'N'"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "unpacks": "(1, 'W')",
    "names": {
     "places": "[0]",
     "i": "1",
     "letter": "'W'"
    }
   },
   {
    "line": 3,
    "test": "letter == \"N\"",
    "value": "False",
    "names": {
     "places": "[0]",
     "i": "1",
     "letter": "'W'"
    }
   },
   {
    "line": 2,
    "name": "i",
    "unpacks": "(2, 'N')",
    "iteration": 3,
    "last": 4,
    "groups": true,
    "names": {
     "places": "[0]",
     "i": "2",
     "letter": "'W'"
    }
   },
   {
    "line": 2,
    "name": "letter",
    "unpacks": "(2, 'N')",
    "names": {
     "places": "[0]",
     "i": "2",
     "letter": "'N'"
    }
   },
   {
    "line": 3,
    "test": "letter == \"N\"",
    "value": "True",
    "names": {
     "places": "[0]",
     "i": "2",
     "letter": "'N'"
    }
   },
   {
    "line": 4,
    "name": "places",
    "change": "places.append(i)",
    "names": {
     "places": "[0, 2]",
     "i": "2",
     "letter": "'N'"
    }
   },
   {
    "line": 2,
    "over": "i",
    "iteration": 4,
    "last": 4,
    "groups": true,
    "names": {
     "places": "[0, 2]",
     "i": "2",
     "letter": "'N'"
    }
   },
   {
    "line": 5,
    "name": "last",
    "names": {
     "places": "[0, 2]",
     "i": "2",
     "letter": "'N'",
     "last": "2"
    }
   }
  ]
 },
 "side_by_side": {
  "group": "comprehensions",
  "title": "Two lists, side by side",
  "code": [
   "names = [\"Ana\", \"Rui\", \"Lia\"]",
   "bags = [5, 2]",
   "total = 0",
   "for name, n in zip(names, bags):",
   "    total += n",
   "stock = dict(zip(names, bags))"
  ],
  "steps": [
   {
    "line": 1,
    "name": "names",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']"
    }
   },
   {
    "line": 2,
    "name": "bags",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]"
    }
   },
   {
    "line": 3,
    "name": "total",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "0"
    }
   },
   {
    "line": 4,
    "name": "name",
    "unpacks": "('Ana', 5)",
    "iteration": 1,
    "last": 5,
    "groups": true,
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "0",
     "name": "'Ana'"
    }
   },
   {
    "line": 4,
    "name": "n",
    "unpacks": "('Ana', 5)",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "0",
     "name": "'Ana'",
     "n": "5"
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "5",
     "name": "'Ana'",
     "n": "5"
    }
   },
   {
    "line": 4,
    "name": "name",
    "unpacks": "('Rui', 2)",
    "iteration": 2,
    "last": 5,
    "groups": true,
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "5",
     "name": "'Rui'",
     "n": "5"
    }
   },
   {
    "line": 4,
    "name": "n",
    "unpacks": "('Rui', 2)",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "5",
     "name": "'Rui'",
     "n": "2"
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "7",
     "name": "'Rui'",
     "n": "2"
    }
   },
   {
    "line": 4,
    "over": "name",
    "iteration": 3,
    "last": 5,
    "groups": true,
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "7",
     "name": "'Rui'",
     "n": "2"
    }
   },
   {
    "line": 6,
    "name": "stock",
    "names": {
     "names": "['Ana', 'Rui', 'Lia']",
     "bags": "[5, 2]",
     "total": "7",
     "name": "'Rui'",
     "n": "2",
     "stock": "{'Ana': 5, 'Rui': 2}"
    }
   }
  ]
 },
 "choose_or_transform": {
  "group": "comprehensions",
  "title": "Choose, or transform?",
  "code": [
   "scores = [78, 91, 86]",
   "good = [s for s in scores if s >= 80]",
   "answers = [s >= 80 for s in scores]",
   "limited = [s if s < 90 else 90 for s in scores]",
   "size = len(good)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "scores",
    "names": {
     "scores": "[78, 91, 86]"
    }
   },
   {
    "line": 2,
    "name": "good",
    "names": {
     "scores": "[78, 91, 86]",
     "good": "[91, 86]"
    }
   },
   {
    "line": 3,
    "name": "answers",
    "names": {
     "scores": "[78, 91, 86]",
     "good": "[91, 86]",
     "answers": "[False, True, True]"
    }
   },
   {
    "line": 4,
    "name": "limited",
    "names": {
     "scores": "[78, 91, 86]",
     "good": "[91, 86]",
     "answers": "[False, True, True]",
     "limited": "[78, 90, 86]"
    }
   },
   {
    "line": 5,
    "name": "size",
    "names": {
     "scores": "[78, 91, 86]",
     "good": "[91, 86]",
     "answers": "[False, True, True]",
     "limited": "[78, 90, 86]",
     "size": "2"
    }
   }
  ]
 },
 "three_brackets": {
  "group": "comprehensions",
  "title": "A list, a dictionary and a set",
  "code": [
   "words = [\"bag\", \"yard\", \"lot\"]",
   "first = [w[0] for w in words]",
   "sizes = {w: len(w) for w in words}",
   "different = {len(w) for w in words}",
   "short = [w for w in sizes if sizes[w] == 3]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "words",
    "names": {
     "words": "['bag', 'yard', 'lot']"
    }
   },
   {
    "line": 2,
    "name": "first",
    "names": {
     "words": "['bag', 'yard', 'lot']",
     "first": "['b', 'y', 'l']"
    }
   },
   {
    "line": 3,
    "name": "sizes",
    "names": {
     "words": "['bag', 'yard', 'lot']",
     "first": "['b', 'y', 'l']",
     "sizes": "{'bag': 3, 'yard': 4, 'lot': 3}"
    }
   },
   {
    "line": 4,
    "name": "different",
    "names": {
     "words": "['bag', 'yard', 'lot']",
     "first": "['b', 'y', 'l']",
     "sizes": "{'bag': 3, 'yard': 4, 'lot': 3}",
     "different": "{3, 4}"
    }
   },
   {
    "line": 5,
    "name": "short",
    "names": {
     "words": "['bag', 'yard', 'lot']",
     "first": "['b', 'y', 'l']",
     "sizes": "{'bag': 3, 'yard': 4, 'lot': 3}",
     "different": "{3, 4}",
     "short": "['bag', 'lot']"
    }
   }
  ]
 },
 "collect": {
  "group": "stars",
  "title": "Any number of weights",
  "code": [
   "def total_kg(*weights):",
   "    total = 0",
   "    for kg in weights:",
   "        total += kg",
   "    return total",
   "",
   "day = total_kg(60, 45)",
   "morning = [30, 30, 20]",
   "other = total_kg(*morning)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "total_kg",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "total_kg",
    "caller": 7,
    "first": true,
    "collects": "*",
    "end": 5,
    "names": {
     "weights": "(60, 45)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 1,
      "names": {
       "weights": "(60, 45)"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "total",
    "names": {
     "weights": "(60, 45)",
     "total": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 2,
      "names": {
       "weights": "(60, 45)",
       "total": "0"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 1,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(60, 45)",
     "total": "0",
     "kg": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 3,
      "names": {
       "weights": "(60, 45)",
       "total": "0",
       "kg": "60"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "weights": "(60, 45)",
     "total": "60",
     "kg": "60"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(60, 45)",
       "total": "60",
       "kg": "60"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 2,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(60, 45)",
     "total": "60",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(60, 45)",
       "total": "60",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "weights": "(60, 45)",
     "total": "105",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(60, 45)",
       "total": "105",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 3,
    "over": "kg",
    "iteration": 3,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(60, 45)",
     "total": "105",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(60, 45)",
       "total": "105",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "105",
    "function": "total_kg",
    "names": {
     "weights": "(60, 45)",
     "total": "105",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "total_kg",
      "line": 5,
      "names": {
       "weights": "(60, 45)",
       "total": "105",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "day",
    "names": {
     "day": "105"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "day": "105"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "morning",
    "names": {
     "day": "105",
     "morning": "[30, 30, 20]"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "weights",
    "param": "total_kg",
    "caller": 9,
    "first": true,
    "collects": "*",
    "end": 5,
    "names": {
     "weights": "(30, 30, 20)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 1,
      "names": {
       "weights": "(30, 30, 20)"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "total",
    "names": {
     "weights": "(30, 30, 20)",
     "total": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 2,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "0"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 1,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(30, 30, 20)",
     "total": "0",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 3,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "0",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "weights": "(30, 30, 20)",
     "total": "30",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "30",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 2,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(30, 30, 20)",
     "total": "30",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "30",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "weights": "(30, 30, 20)",
     "total": "60",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "60",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 3,
    "name": "kg",
    "iteration": 3,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(30, 30, 20)",
     "total": "60",
     "kg": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "60",
       "kg": "20"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "weights": "(30, 30, 20)",
     "total": "80",
     "kg": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "80",
       "kg": "20"
      }
     }
    ]
   },
   {
    "line": 3,
    "over": "kg",
    "iteration": 4,
    "last": 4,
    "items": true,
    "names": {
     "weights": "(30, 30, 20)",
     "total": "80",
     "kg": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 4,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "80",
       "kg": "20"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "80",
    "function": "total_kg",
    "names": {
     "weights": "(30, 30, 20)",
     "total": "80",
     "kg": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]"
      }
     },
     {
      "title": "total_kg",
      "line": 5,
      "names": {
       "weights": "(30, 30, 20)",
       "total": "80",
       "kg": "20"
      }
     }
    ]
   },
   {
    "line": 9,
    "name": "other",
    "names": {
     "day": "105",
     "morning": "[30, 30, 20]",
     "other": "80"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "day": "105",
       "morning": "[30, 30, 20]",
       "other": "80"
      }
     }
    ]
   }
  ]
 },
 "first_and_rest": {
  "group": "stars",
  "title": "The best, and the others",
  "code": [
   "ranking = [91, 86, 83, 78]",
   "best, *others = ranking",
   "first, *middle, last = ranking",
   "size = len(middle)",
   "only, *nothing = [60]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "ranking",
    "names": {
     "ranking": "[91, 86, 83, 78]"
    }
   },
   {
    "line": 2,
    "name": "best",
    "unpacks": "[91, 86, 83, 78]",
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91"
    }
   },
   {
    "line": 2,
    "name": "others",
    "unpacks": "[91, 86, 83, 78]",
    "star": true,
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]"
    }
   },
   {
    "line": 3,
    "name": "first",
    "unpacks": "[91, 86, 83, 78]",
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]",
     "first": "91"
    }
   },
   {
    "line": 3,
    "name": "middle",
    "unpacks": "[91, 86, 83, 78]",
    "star": true,
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]",
     "first": "91",
     "middle": "[86, 83]"
    }
   },
   {
    "line": 3,
    "name": "last",
    "unpacks": "[91, 86, 83, 78]",
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]",
     "first": "91",
     "middle": "[86, 83]",
     "last": "78"
    }
   },
   {
    "line": 4,
    "name": "size",
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]",
     "first": "91",
     "middle": "[86, 83]",
     "last": "78",
     "size": "2"
    }
   },
   {
    "line": 5,
    "name": "only",
    "unpacks": "[60]",
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]",
     "first": "91",
     "middle": "[86, 83]",
     "last": "78",
     "size": "2",
     "only": "60"
    }
   },
   {
    "line": 5,
    "name": "nothing",
    "unpacks": "[60]",
    "star": true,
    "names": {
     "ranking": "[91, 86, 83, 78]",
     "best": "91",
     "others": "[86, 83, 78]",
     "first": "91",
     "middle": "[86, 83]",
     "last": "78",
     "size": "2",
     "only": "60",
     "nothing": "[]"
    }
   }
  ]
 },
 "one_or_many": {
  "group": "stars",
  "title": "One, or many?",
  "code": [
   "def count(*items):",
   "    return len(items)",
   "",
   "lots = [7, 8, 9]",
   "a = count(lots)",
   "b = count(*lots)",
   "c = count(*lots, 10)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "count",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "lots",
    "names": {
     "lots": "[7, 8, 9]"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {
       "lots": "[7, 8, 9]"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "items",
    "param": "count",
    "caller": 5,
    "first": true,
    "collects": "*",
    "end": 2,
    "names": {
     "items": "([7, 8, 9],)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "lots": "[7, 8, 9]"
      }
     },
     {
      "title": "count",
      "line": 1,
      "names": {
       "items": "([7, 8, 9],)"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "1",
    "function": "count",
    "names": {
     "items": "([7, 8, 9],)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "lots": "[7, 8, 9]"
      }
     },
     {
      "title": "count",
      "line": 2,
      "names": {
       "items": "([7, 8, 9],)"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "a",
    "names": {
     "lots": "[7, 8, 9]",
     "a": "1"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "items",
    "param": "count",
    "caller": 6,
    "first": true,
    "collects": "*",
    "end": 2,
    "names": {
     "items": "(7, 8, 9)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1"
      }
     },
     {
      "title": "count",
      "line": 1,
      "names": {
       "items": "(7, 8, 9)"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "3",
    "function": "count",
    "names": {
     "items": "(7, 8, 9)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1"
      }
     },
     {
      "title": "count",
      "line": 2,
      "names": {
       "items": "(7, 8, 9)"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "b",
    "names": {
     "lots": "[7, 8, 9]",
     "a": "1",
     "b": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1",
       "b": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "items",
    "param": "count",
    "caller": 7,
    "first": true,
    "collects": "*",
    "end": 2,
    "names": {
     "items": "(7, 8, 9, 10)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1",
       "b": "3"
      }
     },
     {
      "title": "count",
      "line": 1,
      "names": {
       "items": "(7, 8, 9, 10)"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "4",
    "function": "count",
    "names": {
     "items": "(7, 8, 9, 10)"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1",
       "b": "3"
      }
     },
     {
      "title": "count",
      "line": 2,
      "names": {
       "items": "(7, 8, 9, 10)"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "c",
    "names": {
     "lots": "[7, 8, 9]",
     "a": "1",
     "b": "3",
     "c": "4"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "lots": "[7, 8, 9]",
       "a": "1",
       "b": "3",
       "c": "4"
      }
     }
    ]
   }
  ]
 },
 "free_names": {
  "group": "stars",
  "title": "Names that the function does not know",
  "code": [
   "def record(code, **fields):",
   "    fields[\"code\"] = code",
   "    return fields",
   "",
   "lot = record(\"N-7\", kg=60)",
   "other = record(\"W-2\", kg=45, score=80)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "record",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "code",
    "param": "record",
    "caller": 5,
    "first": true,
    "end": 3,
    "names": {
     "code": "'N-7'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "record",
      "line": 1,
      "names": {
       "code": "'N-7'"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "fields",
    "param": "record",
    "caller": 5,
    "collects": "**",
    "end": 3,
    "names": {
     "code": "'N-7'",
     "fields": "{'kg': 60}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "record",
      "line": 1,
      "names": {
       "code": "'N-7'",
       "fields": "{'kg': 60}"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "fields",
    "change": "fields[\"code\"] = code",
    "names": {
     "code": "'N-7'",
     "fields": "{'kg': 60, 'code': 'N-7'}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "record",
      "line": 2,
      "names": {
       "code": "'N-7'",
       "fields": "{'kg': 60, 'code': 'N-7'}"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "{'kg': 60, 'code': 'N-7'}",
    "function": "record",
    "names": {
     "code": "'N-7'",
     "fields": "{'kg': 60, 'code': 'N-7'}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {}
     },
     {
      "title": "record",
      "line": 3,
      "names": {
       "code": "'N-7'",
       "fields": "{'kg': 60, 'code': 'N-7'}"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "lot",
    "names": {
     "lot": "{'kg': 60, 'code': 'N-7'}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "lot": "{'kg': 60, 'code': 'N-7'}"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "code",
    "param": "record",
    "caller": 6,
    "first": true,
    "end": 3,
    "names": {
     "code": "'W-2'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lot": "{'kg': 60, 'code': 'N-7'}"
      }
     },
     {
      "title": "record",
      "line": 1,
      "names": {
       "code": "'W-2'"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "fields",
    "param": "record",
    "caller": 6,
    "collects": "**",
    "end": 3,
    "names": {
     "code": "'W-2'",
     "fields": "{'kg': 45, 'score': 80}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lot": "{'kg': 60, 'code': 'N-7'}"
      }
     },
     {
      "title": "record",
      "line": 1,
      "names": {
       "code": "'W-2'",
       "fields": "{'kg': 45, 'score': 80}"
      }
     }
    ]
   },
   {
    "line": 2,
    "name": "fields",
    "change": "fields[\"code\"] = code",
    "names": {
     "code": "'W-2'",
     "fields": "{'kg': 45, 'score': 80, 'code': 'W-2'}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lot": "{'kg': 60, 'code': 'N-7'}"
      }
     },
     {
      "title": "record",
      "line": 2,
      "names": {
       "code": "'W-2'",
       "fields": "{'kg': 45, 'score': 80, 'code': 'W-2'}"
      }
     }
    ]
   },
   {
    "line": 3,
    "returns": "{'kg': 45, 'score': 80, 'code': 'W-2'}",
    "function": "record",
    "names": {
     "code": "'W-2'",
     "fields": "{'kg': 45, 'score': 80, 'code': 'W-2'}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lot": "{'kg': 60, 'code': 'N-7'}"
      }
     },
     {
      "title": "record",
      "line": 3,
      "names": {
       "code": "'W-2'",
       "fields": "{'kg': 45, 'score': 80, 'code': 'W-2'}"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "other",
    "names": {
     "lot": "{'kg': 60, 'code': 'N-7'}",
     "other": "{'kg': 45, 'score': 80, 'code': 'W-2'}"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "lot": "{'kg': 60, 'code': 'N-7'}",
       "other": "{'kg': 45, 'score': 80, 'code': 'W-2'}"
      }
     }
    ]
   }
  ]
 },
 "last_wins": {
  "group": "stars",
  "title": "The last one wins",
  "code": [
   "usual = {\"fee\": 2, \"bag\": 60}",
   "special = {\"fee\": 3}",
   "rules = {**usual, **special}",
   "contrary = {**special, **usual}",
   "fee = usual[\"fee\"]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "usual",
    "names": {
     "usual": "{'fee': 2, 'bag': 60}"
    }
   },
   {
    "line": 2,
    "name": "special",
    "names": {
     "usual": "{'fee': 2, 'bag': 60}",
     "special": "{'fee': 3}"
    }
   },
   {
    "line": 3,
    "name": "rules",
    "names": {
     "usual": "{'fee': 2, 'bag': 60}",
     "special": "{'fee': 3}",
     "rules": "{'fee': 3, 'bag': 60}"
    }
   },
   {
    "line": 4,
    "name": "contrary",
    "names": {
     "usual": "{'fee': 2, 'bag': 60}",
     "special": "{'fee': 3}",
     "rules": "{'fee': 3, 'bag': 60}",
     "contrary": "{'fee': 2, 'bag': 60}"
    }
   },
   {
    "line": 5,
    "name": "fee",
    "names": {
     "usual": "{'fee': 2, 'bag': 60}",
     "special": "{'fee': 3}",
     "rules": "{'fee': 3, 'bag': 60}",
     "contrary": "{'fee': 2, 'bag': 60}",
     "fee": "2"
    }
   }
  ]
 },
 "apply": {
  "group": "functions",
  "title": "Twice",
  "code": [
   "def double(n):",
   "    return n * 2",
   "",
   "def twice(action, n):",
   "    first = action(n)",
   "    return action(first)",
   "",
   "result = twice(double, 5)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "double",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "defines": "twice",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "action",
    "param": "twice",
    "caller": 8,
    "first": true,
    "end": 6,
    "names": {
     "action": "function double"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 4,
      "names": {
       "action": "function double"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "n",
    "param": "twice",
    "caller": 8,
    "end": 6,
    "names": {
     "action": "function double",
     "n": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 4,
      "names": {
       "action": "function double",
       "n": "5"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "double",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "n": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 5,
      "names": {
       "action": "function double",
       "n": "5"
      }
     },
     {
      "title": "double",
      "line": 1,
      "names": {
       "n": "5"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "10",
    "function": "double",
    "names": {
     "n": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 5,
      "names": {
       "action": "function double",
       "n": "5"
      }
     },
     {
      "title": "double",
      "line": 2,
      "names": {
       "n": "5"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "first",
    "names": {
     "action": "function double",
     "n": "5",
     "first": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 5,
      "names": {
       "action": "function double",
       "n": "5",
       "first": "10"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "double",
    "caller": 6,
    "first": true,
    "end": 2,
    "names": {
     "n": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 6,
      "names": {
       "action": "function double",
       "n": "5",
       "first": "10"
      }
     },
     {
      "title": "double",
      "line": 1,
      "names": {
       "n": "10"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "20",
    "function": "double",
    "names": {
     "n": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 6,
      "names": {
       "action": "function double",
       "n": "5",
       "first": "10"
      }
     },
     {
      "title": "double",
      "line": 2,
      "names": {
       "n": "10"
      }
     }
    ]
   },
   {
    "line": 6,
    "returns": "20",
    "function": "twice",
    "names": {
     "action": "function double",
     "n": "5",
     "first": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {}
     },
     {
      "title": "twice",
      "line": 6,
      "names": {
       "action": "function double",
       "n": "5",
       "first": "10"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "result",
    "names": {
     "result": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "result": "20"
      }
     }
    ]
   }
  ]
 },
 "a_name": {
  "group": "functions",
  "title": "Another name for a function",
  "code": [
   "def to_bags(kg):",
   "    return kg // 60",
   "",
   "convert = to_bags",
   "bags = convert(180)",
   "other = to_bags(120)",
   "is_same = convert is to_bags"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "to_bags",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "convert",
    "names": {
     "convert": "function to_bags"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {
       "convert": "function to_bags"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "to_bags",
    "caller": 5,
    "first": true,
    "end": 2,
    "names": {
     "kg": "180"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "convert": "function to_bags"
      }
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "kg": "180"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "3",
    "function": "to_bags",
    "names": {
     "kg": "180"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "convert": "function to_bags"
      }
     },
     {
      "title": "to_bags",
      "line": 2,
      "names": {
       "kg": "180"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "bags",
    "names": {
     "convert": "function to_bags",
     "bags": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "convert": "function to_bags",
       "bags": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "to_bags",
    "caller": 6,
    "first": true,
    "end": 2,
    "names": {
     "kg": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "convert": "function to_bags",
       "bags": "3"
      }
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "kg": "120"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "2",
    "function": "to_bags",
    "names": {
     "kg": "120"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "convert": "function to_bags",
       "bags": "3"
      }
     },
     {
      "title": "to_bags",
      "line": 2,
      "names": {
       "kg": "120"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "other",
    "names": {
     "convert": "function to_bags",
     "bags": "3",
     "other": "2"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "convert": "function to_bags",
       "bags": "3",
       "other": "2"
      }
     }
    ]
   },
   {
    "line": 7,
    "name": "is_same",
    "names": {
     "convert": "function to_bags",
     "bags": "3",
     "other": "2",
     "is_same": "True"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "convert": "function to_bags",
       "bags": "3",
       "other": "2",
       "is_same": "True"
      }
     }
    ]
   }
  ]
 },
 "exchange_function": {
  "group": "functions",
  "title": "The name that changes its function",
  "code": [
   "def double(n):",
   "    return n * 2",
   "",
   "def add_ten(n):",
   "    return n + 10",
   "",
   "step = double",
   "a = step(5)",
   "step = add_ten",
   "b = step(a)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "double",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "defines": "add_ten",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {}
     }
    ]
   },
   {
    "line": 7,
    "name": "step",
    "names": {
     "step": "function double"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "step": "function double"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "n",
    "param": "double",
    "caller": 8,
    "first": true,
    "end": 2,
    "names": {
     "n": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "step": "function double"
      }
     },
     {
      "title": "double",
      "line": 1,
      "names": {
       "n": "5"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "10",
    "function": "double",
    "names": {
     "n": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "step": "function double"
      }
     },
     {
      "title": "double",
      "line": 2,
      "names": {
       "n": "5"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "a",
    "names": {
     "step": "function double",
     "a": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "step": "function double",
       "a": "10"
      }
     }
    ]
   },
   {
    "line": 9,
    "name": "step",
    "names": {
     "step": "function add_ten",
     "a": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 9,
      "names": {
       "step": "function add_ten",
       "a": "10"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "n",
    "param": "add_ten",
    "caller": 10,
    "first": true,
    "end": 5,
    "names": {
     "n": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "step": "function add_ten",
       "a": "10"
      }
     },
     {
      "title": "add_ten",
      "line": 4,
      "names": {
       "n": "10"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "20",
    "function": "add_ten",
    "names": {
     "n": "10"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "step": "function add_ten",
       "a": "10"
      }
     },
     {
      "title": "add_ten",
      "line": 5,
      "names": {
       "n": "10"
      }
     }
    ]
   },
   {
    "line": 10,
    "name": "b",
    "names": {
     "step": "function add_ten",
     "a": "10",
     "b": "20"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "step": "function add_ten",
       "a": "10",
       "b": "20"
      }
     }
    ]
   }
  ]
 },
 "last_digit": {
  "group": "functions",
  "title": "In the order of the last digit",
  "code": [
   "numbers = [32, 11, 23]",
   "by_last = sorted(numbers, key=lambda n: n % 10)",
   "largest = max(numbers, key=lambda n: n % 10)",
   "down = sorted(numbers, key=lambda n: -n)",
   "first = down[0]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "numbers",
    "names": {
     "numbers": "[32, 11, 23]"
    }
   },
   {
    "line": 2,
    "name": "by_last",
    "names": {
     "numbers": "[32, 11, 23]",
     "by_last": "[11, 32, 23]"
    }
   },
   {
    "line": 3,
    "name": "largest",
    "names": {
     "numbers": "[32, 11, 23]",
     "by_last": "[11, 32, 23]",
     "largest": "23"
    }
   },
   {
    "line": 4,
    "name": "down",
    "names": {
     "numbers": "[32, 11, 23]",
     "by_last": "[11, 32, 23]",
     "largest": "23",
     "down": "[32, 23, 11]"
    }
   },
   {
    "line": 5,
    "name": "first",
    "names": {
     "numbers": "[32, 11, 23]",
     "by_last": "[11, 32, 23]",
     "largest": "23",
     "down": "[32, 23, 11]",
     "first": "32"
    }
   }
  ]
 },
 "key_calls": {
  "group": "functions",
  "title": "Who calls the key?",
  "code": [
   "def size_of(word):",
   "    return len(word)",
   "",
   "words = [\"yard\", \"lot\"]",
   "f = size_of",
   "ordered = sorted(words, key=f)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "size_of",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 4,
    "name": "words",
    "names": {
     "words": "['yard', 'lot']"
    },
    "frames": [
     {
      "title": "Program",
      "line": 4,
      "names": {
       "words": "['yard', 'lot']"
      }
     }
    ]
   },
   {
    "line": 5,
    "name": "f",
    "names": {
     "words": "['yard', 'lot']",
     "f": "function size_of"
    },
    "frames": [
     {
      "title": "Program",
      "line": 5,
      "names": {
       "words": "['yard', 'lot']",
       "f": "function size_of"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "word",
    "param": "size_of",
    "caller": 6,
    "first": true,
    "end": 2,
    "names": {
     "word": "'yard'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "words": "['yard', 'lot']",
       "f": "function size_of"
      }
     },
     {
      "title": "size_of",
      "line": 1,
      "names": {
       "word": "'yard'"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "4",
    "function": "size_of",
    "names": {
     "word": "'yard'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "words": "['yard', 'lot']",
       "f": "function size_of"
      }
     },
     {
      "title": "size_of",
      "line": 2,
      "names": {
       "word": "'yard'"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "word",
    "param": "size_of",
    "caller": 6,
    "first": true,
    "end": 2,
    "names": {
     "word": "'lot'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "words": "['yard', 'lot']",
       "f": "function size_of"
      }
     },
     {
      "title": "size_of",
      "line": 1,
      "names": {
       "word": "'lot'"
      }
     }
    ]
   },
   {
    "line": 2,
    "returns": "3",
    "function": "size_of",
    "names": {
     "word": "'lot'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "words": "['yard', 'lot']",
       "f": "function size_of"
      }
     },
     {
      "title": "size_of",
      "line": 2,
      "names": {
       "word": "'lot'"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "ordered",
    "names": {
     "words": "['yard', 'lot']",
     "f": "function size_of",
     "ordered": "['lot', 'yard']"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "words": "['yard', 'lot']",
       "f": "function size_of",
       "ordered": "['lot', 'yard']"
      }
     }
    ]
   }
  ]
 },
 "gate": {
  "group": "collections",
  "title": "The trucks at the gate",
  "code": [
   "from collections import deque",
   "queue = deque([7, 8])",
   "queue.append(9)",
   "first = queue.popleft()",
   "queue.appendleft(5)",
   "size = len(queue)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "deque",
    "module": "collections",
    "names": {}
   },
   {
    "line": 2,
    "name": "queue",
    "names": {
     "queue": "deque([7, 8])"
    }
   },
   {
    "line": 3,
    "name": "queue",
    "change": "queue.append(9)",
    "names": {
     "queue": "deque([7, 8, 9])"
    }
   },
   {
    "line": 4,
    "name": "first",
    "also": [
     "queue"
    ],
    "names": {
     "queue": "deque([8, 9])",
     "first": "7"
    }
   },
   {
    "line": 5,
    "name": "queue",
    "change": "queue.appendleft(5)",
    "names": {
     "queue": "deque([5, 8, 9])",
     "first": "7"
    }
   },
   {
    "line": 6,
    "name": "size",
    "names": {
     "queue": "deque([5, 8, 9])",
     "first": "7",
     "size": "3"
    }
   }
  ]
 },
 "counter": {
  "group": "collections",
  "title": "The letters of a word",
  "code": [
   "from collections import Counter",
   "counts = Counter(\"noon\")",
   "absent = counts[\"x\"]",
   "counts[\"o\"] += 1",
   "best = counts.most_common(1)",
   "total = counts.total()"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "Counter",
    "module": "collections",
    "names": {}
   },
   {
    "line": 2,
    "name": "counts",
    "names": {
     "counts": "Counter({'n': 2, 'o': 2})"
    }
   },
   {
    "line": 3,
    "name": "absent",
    "names": {
     "counts": "Counter({'n': 2, 'o': 2})",
     "absent": "0"
    }
   },
   {
    "line": 4,
    "name": "counts",
    "change": "counts[\"o\"] += 1",
    "names": {
     "counts": "Counter({'o': 3, 'n': 2})",
     "absent": "0"
    }
   },
   {
    "line": 5,
    "name": "best",
    "names": {
     "counts": "Counter({'o': 3, 'n': 2})",
     "absent": "0",
     "best": "[('o', 3)]"
    }
   },
   {
    "line": 6,
    "name": "total",
    "names": {
     "counts": "Counter({'o': 3, 'n': 2})",
     "absent": "0",
     "best": "[('o', 3)]",
     "total": "5"
    }
   }
  ]
 },
 "window": {
  "group": "collections",
  "title": "Only the last two",
  "code": [
   "from collections import deque",
   "last = deque(maxlen=2)",
   "for n in [14, 13, 11]:",
   "    last.append(n)",
   "average = sum(last) / len(last)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "deque",
    "module": "collections",
    "names": {}
   },
   {
    "line": 2,
    "name": "last",
    "names": {
     "last": "deque([], maxlen=2)"
    }
   },
   {
    "line": 3,
    "name": "n",
    "iteration": 1,
    "last": 4,
    "items": true,
    "names": {
     "last": "deque([], maxlen=2)",
     "n": "14"
    }
   },
   {
    "line": 4,
    "name": "last",
    "change": "last.append(n)",
    "names": {
     "last": "deque([14], maxlen=2)",
     "n": "14"
    }
   },
   {
    "line": 3,
    "name": "n",
    "iteration": 2,
    "last": 4,
    "items": true,
    "names": {
     "last": "deque([14], maxlen=2)",
     "n": "13"
    }
   },
   {
    "line": 4,
    "name": "last",
    "change": "last.append(n)",
    "names": {
     "last": "deque([14, 13], maxlen=2)",
     "n": "13"
    }
   },
   {
    "line": 3,
    "name": "n",
    "iteration": 3,
    "last": 4,
    "items": true,
    "names": {
     "last": "deque([14, 13], maxlen=2)",
     "n": "11"
    }
   },
   {
    "line": 4,
    "name": "last",
    "change": "last.append(n)",
    "names": {
     "last": "deque([13, 11], maxlen=2)",
     "n": "11"
    }
   },
   {
    "line": 3,
    "over": "n",
    "iteration": 4,
    "last": 4,
    "items": true,
    "names": {
     "last": "deque([13, 11], maxlen=2)",
     "n": "11"
    }
   },
   {
    "line": 5,
    "name": "average",
    "names": {
     "last": "deque([13, 11], maxlen=2)",
     "n": "11",
     "average": "12.0"
    }
   }
  ]
 },
 "two_mornings": {
  "group": "collections",
  "title": "Two mornings",
  "code": [
   "from collections import Counter",
   "monday = Counter({\"N\": 2, \"W\": 1})",
   "tuesday = Counter({\"W\": 3})",
   "both = monday + tuesday",
   "best = both.most_common()[0]"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "Counter",
    "module": "collections",
    "names": {}
   },
   {
    "line": 2,
    "name": "monday",
    "names": {
     "monday": "Counter({'N': 2, 'W': 1})"
    }
   },
   {
    "line": 3,
    "name": "tuesday",
    "names": {
     "monday": "Counter({'N': 2, 'W': 1})",
     "tuesday": "Counter({'W': 3})"
    }
   },
   {
    "line": 4,
    "name": "both",
    "names": {
     "monday": "Counter({'N': 2, 'W': 1})",
     "tuesday": "Counter({'W': 3})",
     "both": "Counter({'W': 4, 'N': 2})"
    }
   },
   {
    "line": 5,
    "name": "best",
    "names": {
     "monday": "Counter({'N': 2, 'W': 1})",
     "tuesday": "Counter({'W': 3})",
     "both": "Counter({'W': 4, 'N': 2})",
     "best": "('W', 4)"
    }
   }
  ]
 },
 "around": {
  "group": "collections",
  "title": "Around the table",
  "code": [
   "from collections import deque",
   "circle = deque([\"Ana\", \"Rui\", \"Lia\"])",
   "for turn in range(2):",
   "    name = circle.popleft()",
   "    circle.append(name)",
   "next_one = circle[0]"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "deque",
    "module": "collections",
    "names": {}
   },
   {
    "line": 2,
    "name": "circle",
    "names": {
     "circle": "deque(['Ana', 'Rui', 'Lia'])"
    }
   },
   {
    "line": 3,
    "name": "turn",
    "iteration": 1,
    "last": 5,
    "names": {
     "circle": "deque(['Ana', 'Rui', 'Lia'])",
     "turn": "0"
    }
   },
   {
    "line": 4,
    "name": "name",
    "also": [
     "circle"
    ],
    "names": {
     "circle": "deque(['Rui', 'Lia'])",
     "turn": "0",
     "name": "'Ana'"
    }
   },
   {
    "line": 5,
    "name": "circle",
    "change": "circle.append(name)",
    "names": {
     "circle": "deque(['Rui', 'Lia', 'Ana'])",
     "turn": "0",
     "name": "'Ana'"
    }
   },
   {
    "line": 3,
    "name": "turn",
    "iteration": 2,
    "last": 5,
    "names": {
     "circle": "deque(['Rui', 'Lia', 'Ana'])",
     "turn": "1",
     "name": "'Ana'"
    }
   },
   {
    "line": 4,
    "name": "name",
    "also": [
     "circle"
    ],
    "names": {
     "circle": "deque(['Lia', 'Ana'])",
     "turn": "1",
     "name": "'Rui'"
    }
   },
   {
    "line": 5,
    "name": "circle",
    "change": "circle.append(name)",
    "names": {
     "circle": "deque(['Lia', 'Ana', 'Rui'])",
     "turn": "1",
     "name": "'Rui'"
    }
   },
   {
    "line": 3,
    "over": "turn",
    "iteration": 3,
    "last": 5,
    "names": {
     "circle": "deque(['Lia', 'Ana', 'Rui'])",
     "turn": "1",
     "name": "'Rui'"
    }
   },
   {
    "line": 6,
    "name": "next_one",
    "names": {
     "circle": "deque(['Lia', 'Ana', 'Rui'])",
     "turn": "1",
     "name": "'Rui'",
     "next_one": "'Lia'"
    }
   }
  ]
 },
 "import_forms": {
  "group": "imports",
  "title": "Two ways to the same function",
  "code": [
   "import math",
   "from math import sqrt",
   "a = math.sqrt(25)",
   "b = sqrt(16)",
   "sqrt = 7",
   "c = math.sqrt(36)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "math",
    "whole": "math",
    "names": {
     "math": "module math"
    }
   },
   {
    "line": 2,
    "imports": "sqrt",
    "module": "math",
    "names": {
     "math": "module math",
     "sqrt": "function sqrt"
    }
   },
   {
    "line": 3,
    "name": "a",
    "names": {
     "math": "module math",
     "sqrt": "function sqrt",
     "a": "5.0"
    }
   },
   {
    "line": 4,
    "name": "b",
    "names": {
     "math": "module math",
     "sqrt": "function sqrt",
     "a": "5.0",
     "b": "4.0"
    }
   },
   {
    "line": 5,
    "name": "sqrt",
    "names": {
     "math": "module math",
     "sqrt": "7",
     "a": "5.0",
     "b": "4.0"
    }
   },
   {
    "line": 6,
    "name": "c",
    "names": {
     "math": "module math",
     "sqrt": "7",
     "a": "5.0",
     "b": "4.0",
     "c": "6.0"
    }
   }
  ]
 },
 "replaced_pow": {
  "group": "imports",
  "title": "The same line, two results",
  "code": [
   "a = pow(2, 3)",
   "from math import pow",
   "b = pow(2, 3)",
   "is_equal = a == b",
   "text = str(a) + \" \" + str(b)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "a",
    "names": {
     "a": "8"
    }
   },
   {
    "line": 2,
    "imports": "pow",
    "module": "math",
    "names": {
     "a": "8",
     "pow": "function pow"
    }
   },
   {
    "line": 3,
    "name": "b",
    "names": {
     "a": "8",
     "pow": "function pow",
     "b": "8.0"
    }
   },
   {
    "line": 4,
    "name": "is_equal",
    "names": {
     "a": "8",
     "pow": "function pow",
     "b": "8.0",
     "is_equal": "True"
    }
   },
   {
    "line": 5,
    "name": "text",
    "names": {
     "a": "8",
     "pow": "function pow",
     "b": "8.0",
     "is_equal": "True",
     "text": "'8 8.0'"
    }
   }
  ]
 },
 "module_alias": {
  "group": "imports",
  "title": "A module with a short name",
  "code": [
   "import math as m",
   "full = m.floor(1000 / 60)",
   "all_bags = m.ceil(1000 / 60)",
   "left_kg = 1000 - full * 60",
   "needs_box = all_bags > full"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "m",
    "whole": "math",
    "names": {
     "m": "module math"
    }
   },
   {
    "line": 2,
    "name": "full",
    "names": {
     "m": "module math",
     "full": "16"
    }
   },
   {
    "line": 3,
    "name": "all_bags",
    "names": {
     "m": "module math",
     "full": "16",
     "all_bags": "17"
    }
   },
   {
    "line": 4,
    "name": "left_kg",
    "names": {
     "m": "module math",
     "full": "16",
     "all_bags": "17",
     "left_kg": "40"
    }
   },
   {
    "line": 5,
    "name": "needs_box",
    "names": {
     "m": "module math",
     "full": "16",
     "all_bags": "17",
     "left_kg": "40",
     "needs_box": "True"
    }
   }
  ]
 },
 "name_twice": {
  "group": "imports",
  "title": "The same name twice",
  "code": [
   "from math import ceil",
   "trips = ceil(10 / 4)",
   "ceil = trips + 1",
   "total = trips * ceil"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "ceil",
    "module": "math",
    "names": {
     "ceil": "function ceil"
    }
   },
   {
    "line": 2,
    "name": "trips",
    "names": {
     "ceil": "function ceil",
     "trips": "3"
    }
   },
   {
    "line": 3,
    "name": "ceil",
    "names": {
     "ceil": "4",
     "trips": "3"
    }
   },
   {
    "line": 4,
    "name": "total",
    "names": {
     "ceil": "4",
     "trips": "3",
     "total": "12"
    }
   }
  ]
 },
 "extreme": {
  "group": "library",
  "title": "One different value",
  "code": [
   "from statistics import mean, median",
   "scores = [80, 82, 84]",
   "a = mean(scores)",
   "scores.append(98)",
   "b = mean(scores)",
   "c = median(scores)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "mean, median",
    "module": "statistics",
    "names": {}
   },
   {
    "line": 2,
    "name": "scores",
    "names": {
     "scores": "[80, 82, 84]"
    }
   },
   {
    "line": 3,
    "name": "a",
    "names": {
     "scores": "[80, 82, 84]",
     "a": "82"
    }
   },
   {
    "line": 4,
    "name": "scores",
    "change": "scores.append(98)",
    "names": {
     "scores": "[80, 82, 84, 98]",
     "a": "82"
    }
   },
   {
    "line": 5,
    "name": "b",
    "names": {
     "scores": "[80, 82, 84, 98]",
     "a": "82",
     "b": "86"
    }
   },
   {
    "line": 6,
    "name": "c",
    "names": {
     "scores": "[80, 82, 84, 98]",
     "a": "82",
     "b": "86",
     "c": "83.0"
    }
   }
  ]
 },
 "days": {
  "group": "library",
  "title": "How many days?",
  "code": [
   "from datetime import date",
   "days = (date(2027, 3, 2) - date(2027, 2, 26)).days",
   "back = (date(2027, 2, 26) - date(2027, 3, 2)).days",
   "place = date(2027, 2, 26).weekday()",
   "is_before = date(2027, 2, 26) < date(2027, 3, 2)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "date",
    "module": "datetime",
    "names": {}
   },
   {
    "line": 2,
    "name": "days",
    "names": {
     "days": "4"
    }
   },
   {
    "line": 3,
    "name": "back",
    "names": {
     "days": "4",
     "back": "-4"
    }
   },
   {
    "line": 4,
    "name": "place",
    "names": {
     "days": "4",
     "back": "-4",
     "place": "4"
    }
   },
   {
    "line": 5,
    "name": "is_before",
    "names": {
     "days": "4",
     "back": "-4",
     "place": "4",
     "is_before": "True"
    }
   }
  ]
 },
 "rounding": {
  "group": "library",
  "title": "Up, down and nearest",
  "code": [
   "from math import ceil, floor",
   "bags = 1190 / 100",
   "a = ceil(bags)",
   "b = floor(bags)",
   "c = round(bags)",
   "d = floor(-2.5)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "ceil, floor",
    "module": "math",
    "names": {
     "ceil": "function ceil",
     "floor": "function floor"
    }
   },
   {
    "line": 2,
    "name": "bags",
    "names": {
     "ceil": "function ceil",
     "floor": "function floor",
     "bags": "11.9"
    }
   },
   {
    "line": 3,
    "name": "a",
    "names": {
     "ceil": "function ceil",
     "floor": "function floor",
     "bags": "11.9",
     "a": "12"
    }
   },
   {
    "line": 4,
    "name": "b",
    "names": {
     "ceil": "function ceil",
     "floor": "function floor",
     "bags": "11.9",
     "a": "12",
     "b": "11"
    }
   },
   {
    "line": 5,
    "name": "c",
    "names": {
     "ceil": "function ceil",
     "floor": "function floor",
     "bags": "11.9",
     "a": "12",
     "b": "11",
     "c": "12"
    }
   },
   {
    "line": 6,
    "name": "d",
    "names": {
     "ceil": "function ceil",
     "floor": "function floor",
     "bags": "11.9",
     "a": "12",
     "b": "11",
     "c": "12",
     "d": "-3"
    }
   }
  ]
 },
 "modes": {
  "group": "library",
  "title": "The most common",
  "code": [
   "from statistics import mode, multimode",
   "classes = [\"N\", \"W\", \"N\"]",
   "a = mode(classes)",
   "classes.append(\"W\")",
   "b = mode(classes)",
   "c = multimode(classes)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "mode, multimode",
    "module": "statistics",
    "names": {}
   },
   {
    "line": 2,
    "name": "classes",
    "names": {
     "classes": "['N', 'W', 'N']"
    }
   },
   {
    "line": 3,
    "name": "a",
    "names": {
     "classes": "['N', 'W', 'N']",
     "a": "'N'"
    }
   },
   {
    "line": 4,
    "name": "classes",
    "change": "classes.append(\"W\")",
    "names": {
     "classes": "['N', 'W', 'N', 'W']",
     "a": "'N'"
    }
   },
   {
    "line": 5,
    "name": "b",
    "names": {
     "classes": "['N', 'W', 'N', 'W']",
     "a": "'N'",
     "b": "'N'"
    }
   },
   {
    "line": 6,
    "name": "c",
    "names": {
     "classes": "['N', 'W', 'N', 'W']",
     "a": "'N'",
     "b": "'N'",
     "c": "['N', 'W']"
    }
   }
  ]
 },
 "join": {
  "group": "paths",
  "title": "What is joined?",
  "code": [
   "from pathlib import Path",
   "home = Path(\"coffee\")",
   "report = home / \"2027\" / \"july.txt\"",
   "ending = report.suffix",
   "year = report.parent.name",
   "is_same = report == Path(\"coffee/2027/july.txt\")"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "Path",
    "module": "pathlib",
    "names": {}
   },
   {
    "line": 2,
    "name": "home",
    "names": {
     "home": "Path('coffee')"
    }
   },
   {
    "line": 3,
    "name": "report",
    "names": {
     "home": "Path('coffee')",
     "report": "Path('coffee/2027/july.txt')"
    }
   },
   {
    "line": 4,
    "name": "ending",
    "names": {
     "home": "Path('coffee')",
     "report": "Path('coffee/2027/july.txt')",
     "ending": "'.txt'"
    }
   },
   {
    "line": 5,
    "name": "year",
    "names": {
     "home": "Path('coffee')",
     "report": "Path('coffee/2027/july.txt')",
     "ending": "'.txt'",
     "year": "'2027'"
    }
   },
   {
    "line": 6,
    "name": "is_same",
    "names": {
     "home": "Path('coffee')",
     "report": "Path('coffee/2027/july.txt')",
     "ending": "'.txt'",
     "year": "'2027'",
     "is_same": "True"
    }
   }
  ]
 },
 "lines": {
  "group": "paths",
  "title": "What is in a line?",
  "code": [
   "text = \"N-7\\nW-2\\n\"",
   "pieces = text.split(\"\\n\")",
   "lines = text.splitlines()",
   "size = len(text)",
   "first = lines[0]"
  ],
  "steps": [
   {
    "line": 1,
    "name": "text",
    "names": {
     "text": "'N-7\\nW-2\\n'"
    }
   },
   {
    "line": 2,
    "name": "pieces",
    "names": {
     "text": "'N-7\\nW-2\\n'",
     "pieces": "['N-7', 'W-2', '']"
    }
   },
   {
    "line": 3,
    "name": "lines",
    "names": {
     "text": "'N-7\\nW-2\\n'",
     "pieces": "['N-7', 'W-2', '']",
     "lines": "['N-7', 'W-2']"
    }
   },
   {
    "line": 4,
    "name": "size",
    "names": {
     "text": "'N-7\\nW-2\\n'",
     "pieces": "['N-7', 'W-2', '']",
     "lines": "['N-7', 'W-2']",
     "size": "8"
    }
   },
   {
    "line": 5,
    "name": "first",
    "names": {
     "text": "'N-7\\nW-2\\n'",
     "pieces": "['N-7', 'W-2', '']",
     "lines": "['N-7', 'W-2']",
     "size": "8",
     "first": "'N-7'"
    }
   }
  ]
 },
 "there_and_back": {
  "group": "formats",
  "title": "To JSON, and back",
  "code": [
   "import json",
   "lot = {\"kg\": 60, \"paid\": True}",
   "text = json.dumps(lot)",
   "size = len(lot)",
   "copy = json.loads(text)",
   "is_equal = copy == lot",
   "is_same = copy is lot"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "json",
    "whole": "json",
    "names": {
     "json": "module json"
    }
   },
   {
    "line": 2,
    "name": "lot",
    "names": {
     "json": "module json",
     "lot": "{'kg': 60, 'paid': True}"
    }
   },
   {
    "line": 3,
    "name": "text",
    "names": {
     "json": "module json",
     "lot": "{'kg': 60, 'paid': True}",
     "text": "'{\"kg\": 60, \"paid\": true}'"
    }
   },
   {
    "line": 4,
    "name": "size",
    "names": {
     "json": "module json",
     "lot": "{'kg': 60, 'paid': True}",
     "text": "'{\"kg\": 60, \"paid\": true}'",
     "size": "2"
    }
   },
   {
    "line": 5,
    "name": "copy",
    "names": {
     "json": "module json",
     "lot": "{'kg': 60, 'paid': True}",
     "text": "'{\"kg\": 60, \"paid\": true}'",
     "size": "2",
     "copy": "{'kg': 60, 'paid': True}"
    }
   },
   {
    "line": 6,
    "name": "is_equal",
    "names": {
     "json": "module json",
     "lot": "{'kg': 60, 'paid': True}",
     "text": "'{\"kg\": 60, \"paid\": true}'",
     "size": "2",
     "copy": "{'kg': 60, 'paid': True}",
     "is_equal": "True"
    }
   },
   {
    "line": 7,
    "name": "is_same",
    "names": {
     "json": "module json",
     "lot": "{'kg': 60, 'paid': True}",
     "text": "'{\"kg\": 60, \"paid\": true}'",
     "size": "2",
     "copy": "{'kg': 60, 'paid': True}",
     "is_equal": "True",
     "is_same": "False"
    }
   }
  ]
 },
 "csv_rows": {
  "group": "formats",
  "title": "Only texts",
  "code": [
   "import csv",
   "lines = [\"code,bags\", \"N-7,10\", \"W-2,5\"]",
   "rows = list(csv.DictReader(lines))",
   "first = rows[0][\"bags\"]",
   "wrong = first + rows[1][\"bags\"]",
   "right = int(first) + int(rows[1][\"bags\"])"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "csv",
    "whole": "csv",
    "names": {
     "csv": "module csv"
    }
   },
   {
    "line": 2,
    "name": "lines",
    "names": {
     "csv": "module csv",
     "lines": "['code,bags', 'N-7,10', 'W-2,5']"
    }
   },
   {
    "line": 3,
    "name": "rows",
    "names": {
     "csv": "module csv",
     "lines": "['code,bags', 'N-7,10', 'W-2,5']",
     "rows": "[{'code': 'N-7', 'bags': '10'}, {'code': 'W-2', 'bags': '5'}]"
    }
   },
   {
    "line": 4,
    "name": "first",
    "names": {
     "csv": "module csv",
     "lines": "['code,bags', 'N-7,10', 'W-2,5']",
     "rows": "[{'code': 'N-7', 'bags': '10'}, {'code': 'W-2', 'bags': '5'}]",
     "first": "'10'"
    }
   },
   {
    "line": 5,
    "name": "wrong",
    "names": {
     "csv": "module csv",
     "lines": "['code,bags', 'N-7,10', 'W-2,5']",
     "rows": "[{'code': 'N-7', 'bags': '10'}, {'code': 'W-2', 'bags': '5'}]",
     "first": "'10'",
     "wrong": "'105'"
    }
   },
   {
    "line": 6,
    "name": "right",
    "names": {
     "csv": "module csv",
     "lines": "['code,bags', 'N-7,10', 'W-2,5']",
     "rows": "[{'code': 'N-7', 'bags': '10'}, {'code': 'W-2', 'bags': '5'}]",
     "first": "'10'",
     "wrong": "'105'",
     "right": "15"
    }
   }
  ]
 },
 "changed_types": {
  "group": "formats",
  "title": "What changes on the way?",
  "code": [
   "import json",
   "pair = json.loads(json.dumps((7, 8)))",
   "keys = json.loads(json.dumps({7: \"N\"}))",
   "nothing = json.loads(\"null\")",
   "number = json.loads(\"60.0\")",
   "text = json.loads('\"60\"')"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "json",
    "whole": "json",
    "names": {
     "json": "module json"
    }
   },
   {
    "line": 2,
    "name": "pair",
    "names": {
     "json": "module json",
     "pair": "[7, 8]"
    }
   },
   {
    "line": 3,
    "name": "keys",
    "names": {
     "json": "module json",
     "pair": "[7, 8]",
     "keys": "{'7': 'N'}"
    }
   },
   {
    "line": 4,
    "name": "nothing",
    "names": {
     "json": "module json",
     "pair": "[7, 8]",
     "keys": "{'7': 'N'}",
     "nothing": "None"
    }
   },
   {
    "line": 5,
    "name": "number",
    "names": {
     "json": "module json",
     "pair": "[7, 8]",
     "keys": "{'7': 'N'}",
     "nothing": "None",
     "number": "60.0"
    }
   },
   {
    "line": 6,
    "name": "text",
    "names": {
     "json": "module json",
     "pair": "[7, 8]",
     "keys": "{'7': 'N'}",
     "nothing": "None",
     "number": "60.0",
     "text": "'60'"
    }
   }
  ]
 },
 "commas": {
  "group": "formats",
  "title": "A comma inside a value",
  "code": [
   "import csv",
   "line = '7,\"Minas, Brazil\"'",
   "parts = line.split(\",\")",
   "row = list(csv.reader([line]))[0]",
   "a = len(parts)",
   "b = len(row)"
  ],
  "steps": [
   {
    "line": 1,
    "imports": "csv",
    "whole": "csv",
    "names": {
     "csv": "module csv"
    }
   },
   {
    "line": 2,
    "name": "line",
    "names": {
     "csv": "module csv",
     "line": "'7,\"Minas, Brazil\"'"
    }
   },
   {
    "line": 3,
    "name": "parts",
    "names": {
     "csv": "module csv",
     "line": "'7,\"Minas, Brazil\"'",
     "parts": "['7', '\"Minas', ' Brazil\"']"
    }
   },
   {
    "line": 4,
    "name": "row",
    "names": {
     "csv": "module csv",
     "line": "'7,\"Minas, Brazil\"'",
     "parts": "['7', '\"Minas', ' Brazil\"']",
     "row": "['7', 'Minas, Brazil']"
    }
   },
   {
    "line": 5,
    "name": "a",
    "names": {
     "csv": "module csv",
     "line": "'7,\"Minas, Brazil\"'",
     "parts": "['7', '\"Minas', ' Brazil\"']",
     "row": "['7', 'Minas, Brazil']",
     "a": "3"
    }
   },
   {
    "line": 6,
    "name": "b",
    "names": {
     "csv": "module csv",
     "line": "'7,\"Minas, Brazil\"'",
     "parts": "['7', '\"Minas', ' Brazil\"']",
     "row": "['7', 'Minas, Brazil']",
     "a": "3",
     "b": "2"
    }
   }
  ]
 },
 "which_except": {
  "group": "errors",
  "title": "Which except?",
  "code": [
   "stock = {\"N\": 5}",
   "try:",
   "    bags = stock[\"W\"]",
   "    half = bags / 2",
   "except ZeroDivisionError:",
   "    bags = -1",
   "except KeyError:",
   "    bags = 0",
   "total = bags + 1"
  ],
  "steps": [
   {
    "line": 1,
    "name": "stock",
    "names": {
     "stock": "{'N': 5}"
    }
   },
   {
    "line": 3,
    "raises": "KeyError",
    "message": "'W'",
    "name": "bags",
    "names": {
     "stock": "{'N': 5}"
    }
   },
   {
    "line": 5,
    "expects": "ZeroDivisionError",
    "value": "False",
    "error": "KeyError",
    "names": {
     "stock": "{'N': 5}"
    }
   },
   {
    "line": 7,
    "expects": "KeyError",
    "value": "True",
    "error": "KeyError",
    "names": {
     "stock": "{'N': 5}"
    }
   },
   {
    "line": 8,
    "name": "bags",
    "names": {
     "stock": "{'N': 5}",
     "bags": "0"
    }
   },
   {
    "line": 9,
    "name": "total",
    "names": {
     "stock": "{'N': 5}",
     "bags": "0",
     "total": "1"
    }
   }
  ]
 },
 "else_finally": {
  "group": "errors",
  "title": "else and finally",
  "code": [
   "steps = []",
   "for text in [\"8\", \"x\"]:",
   "    try:",
   "        n = int(text)",
   "    except ValueError:",
   "        steps.append(\"no\")",
   "    else:",
   "        steps.append(\"yes\")",
   "    finally:",
   "        steps.append(\"end\")"
  ],
  "steps": [
   {
    "line": 1,
    "name": "steps",
    "names": {
     "steps": "[]"
    }
   },
   {
    "line": 2,
    "name": "text",
    "iteration": 1,
    "last": 10,
    "items": true,
    "names": {
     "steps": "[]",
     "text": "'8'"
    }
   },
   {
    "line": 4,
    "name": "n",
    "names": {
     "steps": "[]",
     "text": "'8'",
     "n": "8"
    }
   },
   {
    "line": 8,
    "name": "steps",
    "change": "steps.append(\"yes\")",
    "names": {
     "steps": "['yes']",
     "text": "'8'",
     "n": "8"
    }
   },
   {
    "line": 10,
    "name": "steps",
    "change": "steps.append(\"end\")",
    "names": {
     "steps": "['yes', 'end']",
     "text": "'8'",
     "n": "8"
    }
   },
   {
    "line": 2,
    "name": "text",
    "iteration": 2,
    "last": 10,
    "items": true,
    "names": {
     "steps": "['yes', 'end']",
     "text": "'x'",
     "n": "8"
    }
   },
   {
    "line": 4,
    "raises": "ValueError",
    "message": "invalid literal for int() with base 10: 'x'",
    "name": "n",
    "names": {
     "steps": "['yes', 'end']",
     "text": "'x'",
     "n": "8"
    }
   },
   {
    "line": 5,
    "expects": "ValueError",
    "value": "True",
    "error": "ValueError",
    "names": {
     "steps": "['yes', 'end']",
     "text": "'x'",
     "n": "8"
    }
   },
   {
    "line": 6,
    "name": "steps",
    "change": "steps.append(\"no\")",
    "names": {
     "steps": "['yes', 'end', 'no']",
     "text": "'x'",
     "n": "8"
    }
   },
   {
    "line": 10,
    "name": "steps",
    "change": "steps.append(\"end\")",
    "names": {
     "steps": "['yes', 'end', 'no', 'end']",
     "text": "'x'",
     "n": "8"
    }
   },
   {
    "line": 2,
    "over": "text",
    "iteration": 3,
    "last": 10,
    "items": true,
    "names": {
     "steps": "['yes', 'end', 'no', 'end']",
     "text": "'x'",
     "n": "8"
    }
   }
  ]
 },
 "sum_valid": {
  "group": "errors",
  "title": "Only the good ones",
  "code": [
   "total = 0",
   "refused = []",
   "for text in [\"60\", \"4O\", \"45\"]:",
   "    try:",
   "        total += int(text)",
   "    except ValueError:",
   "        refused.append(text)",
   "size = len(refused)"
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
    "name": "refused",
    "names": {
     "total": "0",
     "refused": "[]"
    }
   },
   {
    "line": 3,
    "name": "text",
    "iteration": 1,
    "last": 7,
    "items": true,
    "names": {
     "total": "0",
     "refused": "[]",
     "text": "'60'"
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "total": "60",
     "refused": "[]",
     "text": "'60'"
    }
   },
   {
    "line": 3,
    "name": "text",
    "iteration": 2,
    "last": 7,
    "items": true,
    "names": {
     "total": "60",
     "refused": "[]",
     "text": "'4O'"
    }
   },
   {
    "line": 5,
    "raises": "ValueError",
    "message": "invalid literal for int() with base 10: '4O'",
    "name": "total",
    "names": {
     "total": "60",
     "refused": "[]",
     "text": "'4O'"
    }
   },
   {
    "line": 6,
    "expects": "ValueError",
    "value": "True",
    "error": "ValueError",
    "names": {
     "total": "60",
     "refused": "[]",
     "text": "'4O'"
    }
   },
   {
    "line": 7,
    "name": "refused",
    "change": "refused.append(text)",
    "names": {
     "total": "60",
     "refused": "['4O']",
     "text": "'4O'"
    }
   },
   {
    "line": 3,
    "name": "text",
    "iteration": 3,
    "last": 7,
    "items": true,
    "names": {
     "total": "60",
     "refused": "['4O']",
     "text": "'45'"
    }
   },
   {
    "line": 5,
    "name": "total",
    "names": {
     "total": "105",
     "refused": "['4O']",
     "text": "'45'"
    }
   },
   {
    "line": 3,
    "over": "text",
    "iteration": 4,
    "last": 7,
    "items": true,
    "names": {
     "total": "105",
     "refused": "['4O']",
     "text": "'45'"
    }
   },
   {
    "line": 8,
    "name": "size",
    "names": {
     "total": "105",
     "refused": "['4O']",
     "text": "'45'",
     "size": "1"
    }
   }
  ]
 },
 "not_expected": {
  "group": "errors",
  "title": "An error that nobody expected",
  "code": [
   "lots = [60, 45]",
   "try:",
   "    kg = lots[2]",
   "except ValueError:",
   "    kg = 0",
   "total = sum(lots)"
  ],
  "steps": [
   {
    "line": 1,
    "name": "lots",
    "names": {
     "lots": "[60, 45]"
    }
   },
   {
    "line": 3,
    "raises": "IndexError",
    "message": "list index out of range",
    "name": "kg",
    "names": {
     "lots": "[60, 45]"
    }
   },
   {
    "line": 4,
    "expects": "ValueError",
    "value": "False",
    "error": "IndexError",
    "names": {
     "lots": "[60, 45]"
    }
   },
   {
    "line": 3,
    "stops": "IndexError",
    "names": {
     "lots": "[60, 45]"
    }
   }
  ]
 },
 "refuse": {
  "group": "raising",
  "title": "A function that refuses",
  "code": [
   "def to_bags(kg):",
   "    if kg < 0:",
   "        raise ValueError(\"negative\")",
   "    return kg // 60",
   "",
   "good = to_bags(180)",
   "try:",
   "    bad = to_bags(-5)",
   "except ValueError as error:",
   "    message = str(error)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "to_bags",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "to_bags",
    "caller": 6,
    "first": true,
    "end": 4,
    "names": {
     "kg": "180"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "kg": "180"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "kg < 0",
    "value": "False",
    "names": {
     "kg": "180"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 2,
      "names": {
       "kg": "180"
      }
     }
    ]
   },
   {
    "line": 4,
    "returns": "3",
    "function": "to_bags",
    "names": {
     "kg": "180"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     },
     {
      "title": "to_bags",
      "line": 4,
      "names": {
       "kg": "180"
      }
     }
    ]
   },
   {
    "line": 6,
    "name": "good",
    "names": {
     "good": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {
       "good": "3"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "to_bags",
    "caller": 8,
    "first": true,
    "end": 4,
    "names": {
     "kg": "-5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "good": "3"
      }
     },
     {
      "title": "to_bags",
      "line": 1,
      "names": {
       "kg": "-5"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "kg < 0",
    "value": "True",
    "names": {
     "kg": "-5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "good": "3"
      }
     },
     {
      "title": "to_bags",
      "line": 2,
      "names": {
       "kg": "-5"
      }
     }
    ]
   },
   {
    "line": 3,
    "raises": "ValueError",
    "message": "negative",
    "explicit": true,
    "names": {
     "kg": "-5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "good": "3"
      }
     },
     {
      "title": "to_bags",
      "line": 3,
      "names": {
       "kg": "-5"
      }
     }
    ]
   },
   {
    "line": 8,
    "leaves": "to_bags",
    "error": "ValueError",
    "names": {
     "good": "3"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "good": "3"
      }
     }
    ]
   },
   {
    "line": 9,
    "expects": "ValueError",
    "value": "True",
    "error": "ValueError",
    "names": {
     "good": "3",
     "error": "ValueError('negative')"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "good": "3",
       "error": "ValueError('negative')"
      }
     }
    ]
   },
   {
    "line": 10,
    "name": "message",
    "names": {
     "good": "3",
     "error": "ValueError('negative')",
     "message": "'negative'"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "good": "3",
       "error": "ValueError('negative')",
       "message": "'negative'"
      }
     }
    ]
   }
  ]
 },
 "through": {
  "group": "raising",
  "title": "Through two functions",
  "code": [
   "def check(score):",
   "    if score > 100:",
   "        raise ValueError(\"too high\")",
   "    return score",
   "",
   "def double(score):",
   "    good = check(score)",
   "    return good * 2",
   "",
   "try:",
   "    result = double(865)",
   "except ValueError:",
   "    result = None"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "check",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 6,
    "defines": "double",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 6,
      "names": {}
     }
    ]
   },
   {
    "line": 6,
    "name": "score",
    "param": "double",
    "caller": 11,
    "first": true,
    "end": 8,
    "names": {
     "score": "865"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "double",
      "line": 6,
      "names": {
       "score": "865"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "score",
    "param": "check",
    "caller": 7,
    "first": true,
    "end": 4,
    "names": {
     "score": "865"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "double",
      "line": 7,
      "names": {
       "score": "865"
      }
     },
     {
      "title": "check",
      "line": 1,
      "names": {
       "score": "865"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "score > 100",
    "value": "True",
    "names": {
     "score": "865"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "double",
      "line": 7,
      "names": {
       "score": "865"
      }
     },
     {
      "title": "check",
      "line": 2,
      "names": {
       "score": "865"
      }
     }
    ]
   },
   {
    "line": 3,
    "raises": "ValueError",
    "message": "too high",
    "explicit": true,
    "names": {
     "score": "865"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "double",
      "line": 7,
      "names": {
       "score": "865"
      }
     },
     {
      "title": "check",
      "line": 3,
      "names": {
       "score": "865"
      }
     }
    ]
   },
   {
    "line": 7,
    "leaves": "check",
    "error": "ValueError",
    "names": {
     "score": "865"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     },
     {
      "title": "double",
      "line": 7,
      "names": {
       "score": "865"
      }
     }
    ]
   },
   {
    "line": 11,
    "leaves": "double",
    "error": "ValueError",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     }
    ]
   },
   {
    "line": 12,
    "expects": "ValueError",
    "value": "True",
    "error": "ValueError",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {}
     }
    ]
   },
   {
    "line": 13,
    "name": "result",
    "names": {
     "result": "None"
    },
    "frames": [
     {
      "title": "Program",
      "line": 13,
      "names": {
       "result": "None"
      }
     }
    ]
   }
  ]
 },
 "parent": {
  "group": "raising",
  "title": "The general type",
  "code": [
   "def choose(items, place):",
   "    if place < 0:",
   "        raise ValueError(\"negative\")",
   "    return items[place]",
   "",
   "try:",
   "    lot = choose([7, 8], 5)",
   "except ValueError:",
   "    lot = -1",
   "except LookupError:",
   "    lot = 0"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "choose",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 1,
    "name": "items",
    "param": "choose",
    "caller": 7,
    "first": true,
    "end": 4,
    "names": {
     "items": "[7, 8]"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "choose",
      "line": 1,
      "names": {
       "items": "[7, 8]"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "place",
    "param": "choose",
    "caller": 7,
    "end": 4,
    "names": {
     "items": "[7, 8]",
     "place": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "choose",
      "line": 1,
      "names": {
       "items": "[7, 8]",
       "place": "5"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "place < 0",
    "value": "False",
    "names": {
     "items": "[7, 8]",
     "place": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "choose",
      "line": 2,
      "names": {
       "items": "[7, 8]",
       "place": "5"
      }
     }
    ]
   },
   {
    "line": 4,
    "raises": "IndexError",
    "message": "list index out of range",
    "names": {
     "items": "[7, 8]",
     "place": "5"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     },
     {
      "title": "choose",
      "line": 4,
      "names": {
       "items": "[7, 8]",
       "place": "5"
      }
     }
    ]
   },
   {
    "line": 7,
    "leaves": "choose",
    "error": "IndexError",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     }
    ]
   },
   {
    "line": 8,
    "expects": "ValueError",
    "value": "False",
    "error": "IndexError",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     }
    ]
   },
   {
    "line": 10,
    "expects": "LookupError",
    "value": "True",
    "error": "IndexError",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {}
     }
    ]
   },
   {
    "line": 11,
    "name": "lot",
    "names": {
     "lot": "0"
    },
    "frames": [
     {
      "title": "Program",
      "line": 11,
      "names": {
       "lot": "0"
      }
     }
    ]
   }
  ]
 },
 "before_change": {
  "group": "raising",
  "title": "Refuse before the change",
  "code": [
   "def remove(stock, kg):",
   "    if kg > stock[0]:",
   "        raise ValueError(\"not enough\")",
   "    stock[0] -= kg",
   "    return stock[0]",
   "",
   "yard = [60]",
   "left = remove(yard, 45)",
   "try:",
   "    left = remove(yard, 30)",
   "except ValueError:",
   "    yard.append(0)"
  ],
  "steps": [
   {
    "line": 1,
    "defines": "remove",
    "names": {},
    "frames": [
     {
      "title": "Program",
      "line": 1,
      "names": {}
     }
    ]
   },
   {
    "line": 7,
    "name": "yard",
    "names": {
     "yard": "[60]"
    },
    "frames": [
     {
      "title": "Program",
      "line": 7,
      "names": {
       "yard": "[60]"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "stock",
    "param": "remove",
    "caller": 8,
    "first": true,
    "end": 5,
    "names": {
     "stock": "[60]"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "yard": "[60]"
      }
     },
     {
      "title": "remove",
      "line": 1,
      "names": {
       "stock": "[60]"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "remove",
    "caller": 8,
    "end": 5,
    "names": {
     "stock": "[60]",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "yard": "[60]"
      }
     },
     {
      "title": "remove",
      "line": 1,
      "names": {
       "stock": "[60]",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "kg > stock[0]",
    "value": "False",
    "names": {
     "stock": "[60]",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "yard": "[60]"
      }
     },
     {
      "title": "remove",
      "line": 2,
      "names": {
       "stock": "[60]",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 4,
    "name": "stock",
    "change": "stock[0] -= kg",
    "names": {
     "stock": "[15]",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "yard": "[15]"
      }
     },
     {
      "title": "remove",
      "line": 4,
      "names": {
       "stock": "[15]",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 5,
    "returns": "15",
    "function": "remove",
    "names": {
     "stock": "[15]",
     "kg": "45"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "yard": "[15]"
      }
     },
     {
      "title": "remove",
      "line": 5,
      "names": {
       "stock": "[15]",
       "kg": "45"
      }
     }
    ]
   },
   {
    "line": 8,
    "name": "left",
    "also": [
     "yard"
    ],
    "names": {
     "yard": "[15]",
     "left": "15"
    },
    "frames": [
     {
      "title": "Program",
      "line": 8,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "stock",
    "param": "remove",
    "caller": 10,
    "first": true,
    "end": 5,
    "names": {
     "stock": "[15]"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     },
     {
      "title": "remove",
      "line": 1,
      "names": {
       "stock": "[15]"
      }
     }
    ]
   },
   {
    "line": 1,
    "name": "kg",
    "param": "remove",
    "caller": 10,
    "end": 5,
    "names": {
     "stock": "[15]",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     },
     {
      "title": "remove",
      "line": 1,
      "names": {
       "stock": "[15]",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 2,
    "test": "kg > stock[0]",
    "value": "True",
    "names": {
     "stock": "[15]",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     },
     {
      "title": "remove",
      "line": 2,
      "names": {
       "stock": "[15]",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 3,
    "raises": "ValueError",
    "message": "not enough",
    "explicit": true,
    "names": {
     "stock": "[15]",
     "kg": "30"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     },
     {
      "title": "remove",
      "line": 3,
      "names": {
       "stock": "[15]",
       "kg": "30"
      }
     }
    ]
   },
   {
    "line": 10,
    "leaves": "remove",
    "error": "ValueError",
    "names": {
     "yard": "[15]",
     "left": "15"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     }
    ]
   },
   {
    "line": 11,
    "expects": "ValueError",
    "value": "True",
    "error": "ValueError",
    "names": {
     "yard": "[15]",
     "left": "15"
    },
    "frames": [
     {
      "title": "Program",
      "line": 10,
      "names": {
       "yard": "[15]",
       "left": "15"
      }
     }
    ]
   },
   {
    "line": 12,
    "name": "yard",
    "change": "yard.append(0)",
    "names": {
     "yard": "[15, 0]",
     "left": "15"
    },
    "frames": [
     {
      "title": "Program",
      "line": 12,
      "names": {
       "yard": "[15, 0]",
       "left": "15"
      }
     }
    ]
   }
  ]
 }
};
