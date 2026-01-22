# Databases - MySQL / MariaDB
"""
Note: Requires 'mysql-connector-python' or 'pymysql'
pip install mysql-connector-python
"""
# import mysql.connector

# try:
#     db = mysql.connector.connect(
#         host="localhost",
#         user="yourusername",
#         password="yourpassword",
#         database="yourdatabase"
#     )
#     cursor = db.cursor()
#     cursor.execute("SELECT VERSION()")
#     print(f"Database version: {cursor.fetchone()}")
# except Exception as e:
#     print(f"Error connecting to MySQL: {e}")

print("MySQL/MariaDB Example: Uses external drivers to connect to structured SQL servers.")
