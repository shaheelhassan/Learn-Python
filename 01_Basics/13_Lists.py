# Python Lists
"""
Lists are used to store multiple items in a single variable.
Lists are created using square brackets.
List items are ordered, changeable, and allow duplicate values.
"""

thislist = ["apple", "banana", "cherry"]
print(thislist)

# Access Items
print(thislist[1])
print(thislist[-1])

# Change Item Value
thislist[1] = "blackcurrant"
print(thislist)

# Loop Through a List
for x in thislist:
  print(x)

# Check if Item Exists
if "apple" in thislist:
  print("Yes, 'apple' is in the fruits list")

# List Length
print(len(thislist))

# Add Items
thislist.append("orange")
thislist.insert(1, "lemon")

# Remove Items
thislist.remove("blackcurrant")
thislist.pop()
del thislist[0]
# thislist.clear()

# List Comprehension
fruits = ["apple", "banana", "cherry", "kiwi", "mango"]
newlist = [x for x in fruits if "a" in x]
print(newlist)

# Sort List
thislist.sort()
print(thislist)

# Copy a List
mylist = thislist.copy()

# Join Two Lists
list1 = ["a", "b", "c"]
list2 = [1, 2, 3]
list3 = list1 + list2
print(list3)
