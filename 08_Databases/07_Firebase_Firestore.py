# Databases - Firebase Firestore
"""
Note: Requires 'firebase-admin' library.
pip install firebase-admin
"""
# import firebase_admin
# from firebase_admin import credentials, firestore

# # Initialize SDK
# cred = credentials.Certificate("path/to/serviceAccountKey.json")
# firebase_admin.initialize_app(cred)

# db = firestore.client()

# # Add Data
# doc_ref = db.collection('users').document('alovelace')
# doc_ref.set({
#     'first': 'Ada',
#     'last': 'Lovelace',
#     'born': 1815
# })

# # Read Data
# users_ref = db.collection('users')
# docs = users_ref.stream()

# for doc in docs:
#     print(f'{doc.id} => {doc.to_dict()}')

print("Firebase Example: Cloud-hosted NoSQL database by Google.")
