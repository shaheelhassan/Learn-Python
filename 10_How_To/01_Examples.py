# Python How To... Examples

# 1. Remove List Duplicates
mylist = ["a", "b", "a", "c", "c"]
mylist = list(dict.fromkeys(mylist))
print(f"Remove Duplicates: {mylist}")

# 2. Reverse a String
txt = "Hello World"[::-1]
print(f"Reverse String: {txt}")

# 3. Add Two Numbers
x = 5
y = 10
print(f"Sum: {x + y}")

# 4. Check if String is Palindrome
s = "radar"
is_palindrome = s == s[::-1]
print(f"Is Palindrome: {is_palindrome}")

# 5. Swap Two Variables
a = 5
b = 10
a, b = b, a
print(f"Swap: a={a}, b={b}")

# 6. Flatten a List of Lists
nested_list = [[1, 2], [3, 4], [5, 6]]
flat_list = [item for sublist in nested_list for item in sublist]
print(f"Flattened List: {flat_list}")

# 7. Sort a List of Dictionaries by Key
list_of_dicts = [{"name": "John", "age": 30}, {"name": "Jane", "age": 25}]
sorted_list = sorted(list_of_dicts, key=lambda x: x['age'])
print(f"Sorted Dictionaries: {sorted_list}")

# 8. Merge Two Dictionaries
dict1 = {'a': 1, 'b': 2}
dict2 = {'c': 3, 'd': 4}
merged_dict = {**dict1, **dict2}
print(f"Merged Dictionary: {merged_dict}")

# 9. Get the Frequency of Elements in a List
from collections import Counter
counts = Counter(['a', 'b', 'a', 'c', 'b', 'a'])
print(f"Frequencies: {dict(counts)}")
