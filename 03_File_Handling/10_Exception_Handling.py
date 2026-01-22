# Python File Handling - Exception Handling
"""
Gracefully handling common file-related errors like FileNotFound.
"""

file_path = "non_existent_file.txt"

try:
    with open(file_path, "r") as f:
        content = f.read()
except FileNotFoundError:
    print(f"Error: The file '{file_path}' was not found.")
except PermissionError:
    print("Error: You don't have permission to read this file.")
except Exception as e:
    print(f"An unexpected error occurred: {e}")
finally:
    print("Execution complete (finally block).")
