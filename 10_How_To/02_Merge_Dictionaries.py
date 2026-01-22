# How To - Merge Two Dictionaries
dict1 = {'a': 1, 'b': 2}
dict2 = {'b': 3, 'c': 4}

# Method 1: Python 3.9+ (| operator)
merged = dict1 | dict2
print(f"Merged (|): {merged}")

# Method 2: Unpacking (Older versions)
merged2 = {**dict1, **dict2}
print(f"Merged (**): {merged2}")

# Method 3: update() method
dict1.update(dict2)
print(f"Updated: {dict1}")
