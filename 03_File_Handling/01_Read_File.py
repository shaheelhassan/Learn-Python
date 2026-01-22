# Python File Handling - Reading Files
"""
Different ways to read data from a text file.
"""

file_path = "example.txt"

# Create a sample file first
with open(file_path, "w") as f:
    f.write("Line 1: Hello Python\nLine 2: File Handling\nLine 3: Reading data")

# 1. Read entire file
with open(file_path, "r") as f:
    print("--- Entire File ---")
    print(f.read())

# 2. Read line by line
with open(file_path, "r") as f:
    print("\n--- Line by Line ---")
    for line in f:
        print(line.strip())

# 3. Read into a list
with open(file_path, "r") as f:
    print("\n--- Into List ---")
    lines = f.readlines()
    print(lines)
