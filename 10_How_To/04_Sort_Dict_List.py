# How To - Sort a List of Dictionaries
users = [
    {"name": "Alice", "age": 25},
    {"name": "Bob", "age": 20},
    {"name": "Charlie", "age": 30}
]

# Sort by age
users.sort(key=lambda x: x['age'])
print(f"Sorted by Age: {users}")

# Sort by name (descending)
sorted_names = sorted(users, key=lambda x: x['name'], reverse=True)
print(f"Sorted by Name Desc: {sorted_names}")
