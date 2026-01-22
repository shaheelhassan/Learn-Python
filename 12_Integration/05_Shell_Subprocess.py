# Integration - Python and Shell (subprocess)
"""
The subprocess module allows you to spawn new processes, connect to their 
input/output/error pipes, and obtain their return codes.
"""
import subprocess
import sys

# 1. Run a simple command
print("--- Listing Directory ---")
if sys.platform == "win32":
    subprocess.run(["dir"], shell=True)
else:
    subprocess.run(["ls", "-l"])

# 2. Capture output
result = subprocess.run([sys.executable, "--version"], capture_output=True, text=True)
print(f"\nCaptured Python Version: {result.stdout.strip()}")

# 3. Check for errors
try:
    subprocess.run(["false"], check=True)
except subprocess.CalledProcessError as e:
    print(f"\nCommand failed with code: {e.returncode}")
