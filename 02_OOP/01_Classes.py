# Python Classes/Objects
"""
Python is an object oriented programming language.
Almost everything in Python is an object, with its properties and methods.
A Class is like an object constructor, or a "blueprint" for creating objects.
"""

class MyClass:
  x = 5

p1 = MyClass()
print(p1.x)

# The __init__() Function
class Person:
  def __init__(self, name, age):
    self.name = name
    self.age = age

p1 = Person("John", 36)

print(p1.name)
print(p1.age)

# The __str__() Function
class PersonStr:
  def __init__(self, name, age):
    self.name = name
    self.age = age

  def __str__(self):
    return f"{self.name}({self.age})"

p1 = PersonStr("John", 36)
print(p1)

# Object Methods
class PersonMethod:
  def __init__(self, name, age):
    self.name = name
    self.age = age

  def myfunc(self):
    print("Hello my name is " + self.name)

p1 = PersonMethod("John", 36)
p1.myfunc()

# The self Parameter
# The self parameter is a reference to the current instance of the class, 
# and is used to access variables that belongs to the class.

# Modify Object Properties
p1.age = 40

# Delete Object Properties
del p1.age

# Delete Objects
del p1

# The pass Statement
class PersonEmpty:
  pass
