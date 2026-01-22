# Reference - Built-in Functions
"""
Python includes a set of built-in functions that are always available.
"""

# Numeric Functions
print(f"Absolute (-10): {abs(-10)}")
print(f"Max (1, 5, 2): {max(1, 5, 2)}")
print(f"Sum ([1, 2, 3]): {sum([1, 2, 3])}")
print(f"Power (2^3): {pow(2, 3)}")

# Iteration Utilities
names = ["Alice", "Bob", "Charlie"]
for idx, name in enumerate(names):
    print(f"{idx}: {name}")

ages = [25, 30, 35]
for name, age in zip(names, ages):
    print(f"{name} is {age}")

# Transformation
numbers = [1, 2, 3, 4]
squared = list(map(lambda x: x**2, numbers))
evens = list(filter(lambda x: x % 2 == 0, numbers))

print(f"Squared: {squared}")
print(f"Evens: {evens}")

# Meta
print(f"Type of squared: {type(squared)}")
print(f"Has attribute? {hasattr(list, 'append')}")
