# Integration - Python and C (ctypes)
"""
ctypes is a foreign function library for Python. It provides C compatible 
data types, and allows calling functions in DLLs or shared libraries.
"""
import ctypes
from ctypes import util

# Example 1: Using the standard C library (libc)
# On Windows, this is usually msvcrt
libc_name = util.find_library('c') or 'msvcrt'
libc = ctypes.CDLL(libc_name)

# Call C 'printf' function
# Note: we need to encode string to bytes
libc.printf(b"Hello from the C Standard Library!\n")

# Example 2: Accessing system time via C
# time_t time(time_t *tloc);
t = libc.time(None)
print(f"Unix Timestamp from C: {t}")

# In a real scenario, you would compile your own C code into a .so or .dll:
# // example.c -> gcc -shared -o example.so example.c
# // int add(int a, int b) { return a + b; }
# # lib = ctypes.CDLL('./example.so')
# # result = lib.add(10, 20)
