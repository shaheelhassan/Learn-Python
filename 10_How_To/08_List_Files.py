# How To - List Files in a Directory
import os

# 1. Using os.listdir
console_files = os.listdir('.')
print(f"All files: {console_files[:5]}...")

# 2. Filtering for specific extension
python_files = [f for f in os.listdir('.') if f.endswith('.py')]
print(f"Python files: {python_files[:5]}...")

# 3. Using os.walk (Recursive)
print("\n--- Recursive Walk ---")
for root, dirs, files in os.walk('.'):
    # Just show first root for example
    print(f"Found {len(files)} files in {root}")
    break 
