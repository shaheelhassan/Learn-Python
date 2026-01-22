# Python File Handling - Directory Operations
"""
Managing directories using the 'os' and 'pathlib' modules.
"""
import os
from pathlib import Path

# Using os module
if not os.path.exists("test_dir"):
    os.makedirs("test_dir")
    print("Directory created using 'os'")

# Listing files
print(f"Current Directory Contents: {os.listdir('.')}")

# Using Pathlib (Modern approach)
p = Path("test_dir") / "nested_file.txt"
p.write_text("Created using Pathlib")
print(f"Pathlib file created: {p.exists()}")

# Clean up
if os.path.exists("test_dir/nested_file.txt"):
    os.remove("test_dir/nested_file.txt")
os.rmdir("test_dir")
print("Cleaned up directory")
