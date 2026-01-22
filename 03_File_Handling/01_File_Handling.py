# Python File Handling
"""
File handling is an important part of any web application.
Python has several functions for creating, reading, updating, and deleting files.
"""

# Open a File
# "r" - Read - Default value. Opens a file for reading, error if the file does not exist
# "a" - Append - Opens a file for appending, creates the file if it does not exist
# "w" - Write - Opens a file for writing, creates the file if it does not exist
# "x" - Create - Creates the specified file, returns an error if the file exists

# "t" - Text - Default value. Text mode
# "b" - Binary - Binary mode (e.g. images)

# Create and Write to a File
f = open("demofile.txt", "w")
f.write("Woops! I have deleted the content!")
f.close()

# Append to a File
f = open("demofile.txt", "a")
f.write("Now the file has more content!")
f.close()

# Read a File
f = open("demofile.txt", "r")
print(f.read())
f.close()

# Read Only Parts of the File
f = open("demofile.txt", "r")
print(f.read(5))
f.close()

# Read Lines
f = open("demofile.txt", "r")
print(f.readline())
f.close()

# Delete a File
import os
if os.path.exists("demofile.txt"):
  os.remove("demofile.txt")
else:
  print("The file does not exist")

# Delete Folder
# os.rmdir("myfolder")
