# Databases - MongoDB (NoSQL)
"""
Note: Requires 'pymongo' library.
pip install pymongo
"""
# from pymongo import MongoClient

# # Connect to Local MongoDB
# try:
#     client = MongoClient('mongodb://localhost:27017/')
#     db = client['test_database']
#     collection = db['users']
    
#     # Insert Document
#     user_data = {"name": "Charlie", "skills": ["Python", "SQL"], "active": True}
#     collection.insert_one(user_data)
    
#     # Find Document
#     for user in collection.find({"name": "Charlie"}):
#         print(user)
# except Exception as e:
#     print(f"Error connecting to MongoDB: {e}")

print("MongoDB Example: Document-oriented NoSQL database.")
