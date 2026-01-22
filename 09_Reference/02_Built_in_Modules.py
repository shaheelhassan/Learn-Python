# Python Built-in Modules Reference
"""
Examples of commonly used built-in modules.
"""

# 1. Random Module
import random
print(f"Random float: {random.random()}")
print(f"Random int 1-10: {random.randint(1, 10)}")
mylist = ["apple", "banana", "cherry"]
print(f"Random choice: {random.choice(mylist)}")

# 2. Math Module
import math
print(f"Square root of 64: {math.sqrt(64)}")
print(f"Pi: {math.pi}")

# 3. Statistics Module
import statistics
data = [1, 2, 3, 4, 5, 5, 6]
print(f"Mean: {statistics.mean(data)}")
print(f"Median: {statistics.median(data)}")
print(f"Mode: {statistics.mode(data)}")

# 4. JSON (Already covered in 28_JSON.py)

# 5. Datetime Module
import datetime
x = datetime.datetime.now()
print(f"Current Date/Time: {x}")
print(f"Year: {x.year}")
print(f"Weekday: {x.strftime('%A')}")

# 6. Requests Module (Needs installation: pip install requests)
# import requests
# x = requests.get('https://w3schools.com/python/demopage.htm')
# print(x.status_code)
