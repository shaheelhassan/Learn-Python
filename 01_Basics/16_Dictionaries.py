# Python Dictionaries
"""
Dictionaries are used to store data values in key:value pairs.
A dictionary is a collection which is ordered*, changeable and do not allow duplicates.
"""

thisdict = {
  "brand": "Ford",
  "model": "Mustang",
  "year": 1964
}
print(thisdict)

# Accessing Items
x = thisdict["model"]
x = thisdict.get("model")

# Change Values
thisdict["year"] = 2018

# Loop Through a Dictionary
for x in thisdict:
  print(x) # prints keys

for x in thisdict.values():
  print(x) # prints values

for x, y in thisdict.items():
  print(x, y) # prints both

# Check if Key Exists
if "model" in thisdict:
  print("Yes, 'model' is one of the keys in the thisdict dictionary")

# Dictionary Length
print(len(thisdict))

# Adding Items
thisdict["color"] = "red"

# Removing Items
thisdict.pop("model")
del thisdict["brand"]
# thisdict.clear()

# Nested Dictionaries
myfamily = {
  "child1" : {
    "name" : "Emil",
    "year" : 2004
  },
  "child2" : {
    "name" : "Tobias",
    "year" : 2007
  }
}
