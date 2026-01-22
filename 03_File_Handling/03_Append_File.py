# Python File Handling - Appending Files
"""
Adding data to the end of an existing file without overwriting.
"""

file_path = "output.txt"

# 'a' mode appends to the end
with open(file_path, "a") as f:
    f.write("\nThis line was appended using 'a' mode.")

print(f"Data appended to {file_path}")
