# MongoDB Tutorial
"""
MongoDB stores data in collections and documents.
To install: pip install pymongo
"""

import pymongo

# Create Connection
# myclient = pymongo.MongoClient("mongodb://localhost:27011/")

# Create Database
# mydb = myclient["mydatabase"]

# Create Collection
# mycol = mydb["customers"]

# Insert
# mydict = { "name": "John", "address": "Highway 37" }
# x = mycol.insert_one(mydict)

# Find
# x = mycol.find_one()
# for x in mycol.find():
#   print(x)

# Query
# myquery = { "address": "Park Lane 38" }
# mydoc = mycol.find(myquery)

# Sort
# mydoc = mycol.find().sort("name")

# Delete
# myquery = { "address": "Mountain 21" }
# mycol.delete_one(myquery)

# Update
# myquery = { "address": "Valley 345" }
# newvalues = { "$set": { "address": "Canyon 123" } }
# mycol.update_one(myquery, newvalues)
