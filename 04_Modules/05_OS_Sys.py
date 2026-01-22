# Python Modules - OS and Sys
"""
Interacting with the operating system and built-in system parameters.
"""
import os
import sys

# System Parameters
print(f"Platform: {sys.platform}")
print(f"Python Integrity Version: {sys.version}")
# print(f"Command Line Arguments: {sys.argv}")

# OS Interaction
print(f"Current Working Dir: {os.getcwd()}")
print(f"Environment Variables (PATH): {os.environ.get('PATH')[:50]}...")

# Listing files in home
# print(os.listdir(os.path.expanduser("~")))
