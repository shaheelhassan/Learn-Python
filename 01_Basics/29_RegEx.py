# Python RegEx
"""
A RegEx, or Regular Expression, is a sequence of characters that forms a search pattern.
"""

import re

txt = "The rain in Spain"
x = re.search("^The.*Spain$", txt)

if x:
  print("YES! We have a match!")
else:
  print("No match")

# re Functions
# findall - Returns a list containing all matches
# search - Returns a Match object if there is a match anywhere in the string
# split - Returns a list where the string has been split at each match
# sub - Replaces one or many matches with a string

# findall
x = re.findall("ai", txt)
print(x)

# search
x = re.search("\s", txt)
print("The first white-space character is located in position:", x.start())

# split
x = re.split("\s", txt)
print(x)

# sub
x = re.sub("\s", "9", txt)
print(x)
