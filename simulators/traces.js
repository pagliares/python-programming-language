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
 }
};
