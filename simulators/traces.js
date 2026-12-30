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
  "group": "unicode",
  "title": "Characters and bytes",
  "code": [
   "word = \"S\u00e3o\"",
   "characters = len(word)",
   "size = len(word.encode(\"utf-8\"))",
   "extra = size - characters"
  ],
  "steps": [
   {
    "line": 1,
    "name": "word",
    "names": {
     "word": "'S\u00e3o'"
    }
   },
   {
    "line": 2,
    "name": "characters",
    "names": {
     "word": "'S\u00e3o'",
     "characters": "3"
    }
   },
   {
    "line": 3,
    "name": "size",
    "names": {
     "word": "'S\u00e3o'",
     "characters": "3",
     "size": "4"
    }
   },
   {
    "line": 4,
    "name": "extra",
    "names": {
     "word": "'S\u00e3o'",
     "characters": "3",
     "size": "4",
     "extra": "1"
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
 }
};
