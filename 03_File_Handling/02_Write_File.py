# Python File Handling - Writing Files
"""
Writing and overwriting data in text files.
"""

file_path = "output.txt"

# 'w' mode overwrites existing content
with open(file_path, "w") as f:
    f.write("This content was written using 'w' mode.\n")
    f.write("New lines are added explicitly.")

print(f"Data written to {file_path}")
