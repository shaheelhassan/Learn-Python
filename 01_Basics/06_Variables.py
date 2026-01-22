# Python Variables
"""
Variables are containers for storing data values.
Python has no command for declaring a variable.
A variable is created the moment you first assign a value to it.
"""

x = 5
y = "John"
print(x)
print(y)

# Casting
x = str(3)    # x will be '3'
y = int(3)    # y will be 3
z = float(3)  # z will be 3.0

# Get the Type
print(type(x))
print(type(y))

# Case-Sensitive
a = 4
A = "Sally"
# A will not overwrite a

# Variable Names
myvar = "John"
my_var = "John"
_my_var = "John"
myVar = "John"
MYVAR = "John"
myvar2 = "John"

# Multi Words Variable Names
# Camel Case: myVariableName = "John"
# Pascal Case: MyVariableName = "John"
# Snake Case: my_variable_name = "John"

# Many Values to Multiple Variables
x, y, z = "Orange", "Banana", "Cherry"
print(x)
print(y)
print(z)

# One Value to Multiple Variables
x = y = z = "Orange"

# Unpack a Collection
fruits = ["apple", "banana", "cherry"]
x, y, z = fruits

# Global Variables
x = "awesome"

def myfunc():
  print("Python is " + x)

myfunc()

# The global Keyword
def myfunc2():
  global g
  g = "fantastic"

myfunc2()
print("Python is " + g)
