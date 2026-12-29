// Created by scripts/build_traces.py. Do not edit.
window.TRACES = {
 "delivery": {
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
 }
};
