# Python File Handling - File Metadata
"""
Getting size, modification time, and other attributes of a file.
"""
import os
import time

file_path = "metadata_sample.txt"
with open(file_path, "w") as f: f.write("Metadata test")

# Get stats
stats = os.stat(file_path)

print(f"File Size: {stats.st_size} bytes")
print(f"Created Time: {time.ctime(stats.st_ctime)}")
print(f"Modified Time: {time.ctime(stats.st_mtime)}")

# Check if it's a file or directory
print(f"Is File: {os.path.isfile(file_path)}")
print(f"Is Directory: {os.path.isdir(file_path)}")
