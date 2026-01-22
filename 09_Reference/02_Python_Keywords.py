# Reference - Python Keywords
"""
A guide to Python's reserved keywords and their basic usage.
"""

# Flow Control
if True: pass
elif False: pass
else: pass

for i in range(1): continue
while False: break

# Logic
print(f"True and False: {True and False}")
print(f"True or False: {True or False}")
print(f"not True: {not True}")

# Scope & Definitions
def function():
    global x # Access global variable
    x = 10
    nonlocal y # Access variable in outer function
    
class MyClass: pass

# Identity and Membership
a = [1, 2]
b = a
print(f"a is b: {a is b}") # Identity
print(f"1 in a: {1 in a}") # Membership

# Error Handling
try: raise ValueError("Error")
except ValueError as e: print(e)
finally: pass # Always runs

# Async (Modern keywords)
# async def my_async_fn():
#     await some_task()
