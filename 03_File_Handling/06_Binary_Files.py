# Python File Handling - Binary Files
"""
Reading and writing binary data (like images or encrypted files).
"""

# Writing binary data
with open("binary.dat", "wb") as f:
    f.write(b"\x48\x65\x6c\x6c\x6f\x20\x42\x69\x6e\x61\x72\x79")

# Reading binary data
with open("binary.dat", "rb") as f:
    content = f.read()
    print(f"Binary Content: {content}")
    print(f"Decoded: {content.decode('utf-8')}")
