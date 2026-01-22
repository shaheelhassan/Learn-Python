# How To - Check if Key Exists in Dictionary
user = {"name": "Alice", "role": "admin"}

# Method 1: 'in' keyword (Standard)
if "role" in user:
    print(f"Role exists: {user['role']}")

# Method 2: .get() (Safe access)
age = user.get("age", "Unknown")
print(f"Age: {age}")

# Method 3: Handling missing keys
if "age" not in user:
    user["age"] = 25
