# Python File Handling - Temporary Files
"""
Creating secure temporary files and directories that get deleted automatically.
"""
import tempfile
import os

# Create temporary file
with tempfile.NamedTemporaryFile(delete=True) as tf:
    print(f"Temporary file created at: {tf.name}")
    tf.write(b"Sensitive temporary data")
    tf.seek(0)
    print(f"Data read back: {tf.read()}")

# Temporary file is automatically deleted after 'with' block
print(f"Still exists? {os.path.exists(tf.name)}")
