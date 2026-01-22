# Python Functions
"""
A function is a block of code which only runs when it is called.
You can pass data, known as parameters, into a function.
A function can return data as a result.
"""

def my_function():
  print("Hello from a function")

my_function()

# Arguments
def my_function_with_args(fname):
  print(fname + " Refsnes")

my_function_with_args("Emil")
my_function_with_args("Tobias")

# Number of Arguments
def my_function_2_args(fname, lname):
  print(fname + " " + lname)

my_function_2_args("Emil", "Refsnes")

# Arbitrary Arguments, *args
def my_function_args(*kids):
  print("The youngest child is " + kids[2])

my_function_args("Emil", "Tobias", "Linus")

# Keyword Arguments
def my_function_kwargs(child3, child2, child1):
  print("The youngest child is " + child3)

my_function_kwargs(child1 = "Emil", child2 = "Tobias", child3 = "Linus")

# Arbitrary Keyword Arguments, **kwargs
def my_function_kw_args(**kid):
  print("His last name is " + kid["lname"])

my_function_kw_args(fname = "Tobias", lname = "Refsnes")

# Default Parameter Value
def my_function_default(country = "Norway"):
  print("I am from " + country)

my_function_default("Sweden")
my_function_default()

# Passing a List as an Argument
def my_function_list(food):
  for x in food:
    print(x)

fruits = ["apple", "banana", "cherry"]
my_function_list(fruits)

# Return Values
def my_function_return(x):
  return 5 * x

print(my_function_return(3))

# The pass Statement
def myfunction():
  pass

# Positional-Only Arguments
def my_function_pos(x, /):
  print(x)

my_function_pos(3)

# Keyword-Only Arguments
def my_function_key(*, x):
  print(x)

my_function_key(x = 3)

# Recursion
def tri_recursion(k):
  if(k > 0):
    result = k + tri_recursion(k - 1)
    print(result)
  else:
    result = 0
  return result

print("\n\nRecursion Example Results")
tri_recursion(6)
