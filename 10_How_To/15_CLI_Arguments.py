# How To - Read Command Line Arguments
import sys

# sys.argv is a list containing script name at [0] 
# and arguments starting from [1]

print(f"Script Name: {sys.argv[0]}")

if len(sys.argv) > 1:
    print(f"First Argument: {sys.argv[1]}")
    print(f"All Total Arguments: {len(sys.argv) - 1}")
else:
    print("No arguments provided.")

# For complex cases, use 'argparse' module
