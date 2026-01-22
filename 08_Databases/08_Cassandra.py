# Databases - Cassandra (Wide-Column)
"""
Note: Requires 'cassandra-driver' library.
pip install cassandra-driver
"""
# from cassandra.cluster import Cluster

# try:
#     cluster = Cluster(['127.0.0.1'])
#     session = cluster.connect()
#     session.set_keyspace('my_keyspace')
    
#     rows = session.execute('SELECT name, age FROM users')
#     for row in rows:
#         print(row.name, row.age)
# except Exception as e:
#     print(f"Connection failed: {e}")

print("Cassandra Example: Distributed NoSQL database for large amounts of data.")
