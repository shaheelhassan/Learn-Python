# Python JSON
"""
JSON is a syntax for storing and exchanging data.
JSON is text, written with JavaScript object notation.
"""

import json

# JSON to Python (Parse JSON)
x =  '{ "name":"John", "age":30, "city":"New York"}'
y = json.loads(x)
print(y["age"])

# Python to JSON (Convert)
x = {
  "name": "John",
  "age": 30,
  "city": "New York"
}
y = json.dumps(x)
print(y)

# Convert Python objects into JSON strings
print(json.dumps({"name": "John", "age": 30}))
print(json.dumps(["apple", "bananas"]))
print(json.dumps(("apple", "bananas")))
print(json.dumps("hello"))
print(json.dumps(42))
print(json.dumps(31.76))
print(json.dumps(True))
print(json.dumps(False))
print(json.dumps(None))

# Format the Result (Indent)
print(json.dumps(x, indent=4))

# Order the Result
print(json.dumps(x, indent=4, sort_keys=True))
