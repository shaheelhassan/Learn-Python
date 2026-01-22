# Python Strings
"""
Strings in python are surrounded by either single quotation marks, or double quotation marks.
'hello' is the same as "hello".
"""

print("Hello")
print('Hello')

# Multiline Strings
a = """Lorem ipsum dolor sit amet,
consectetur adipiscing elit,
sed do eiusmod tempor incididunt
ut labore et dolore magna aliqua."""
print(a)

# Strings are Arrays
a = "Hello, World!"
print(a[1])

# Looping Through a String
for x in "banana":
  print(x)

# String Length
print(len(a))

# Check String
txt = "The best things in life are free!"
print("free" in txt)

# Slicing
b = "Hello, World!"
print(b[2:5])
print(b[:5])
print(b[2:])
print(b[-5:-2])

# Modify Strings
print(a.upper())
print(a.lower())
print(a.strip()) # returns "Hello, World!"
print(a.replace("H", "J"))
print(a.split(",")) # returns ['Hello', ' World!']

# Concatenation
a = "Hello"
b = "World"
c = a + " " + b
print(c)

# Format Strings
age = 36
txt = "My name is John, and I am {}"
print(txt.format(age))

# Escape Characters
txt = "We are the so-called \"Vikings\" from the north."
