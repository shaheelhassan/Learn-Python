# Python File Handling - JSON Support
"""
Reading and writing JSON data using the built-in 'json' module.
"""
import json

data = {
    "name": "Python Mastery",
    "version": 2.0,
    "features": ["Modern Navigation", "Build-in Interpreter", "OOP Examples"]
}

# Writing JSON
with open("data.json", "w") as f:
    json.dump(data, f, indent=4)

# Reading JSON
with open("data.json", "r") as f:
    loaded_data = json.load(f)
    print(f"Loaded Name: {loaded_data['name']}")
