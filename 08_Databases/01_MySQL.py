# MySQL Tutorial
"""
Python can be used in database applications.
One of the most popular databases is MySQL.
To install: pip install mysql-connector-python
"""

import mysql.connector

# Create Connection (Example)
"""
mydb = mysql.connector.connect(
  host="localhost",
  user="yourusername",
  password="yourpassword"
)
"""

# Create Database
"""
mycursor = mydb.cursor()
mycursor.execute("CREATE DATABASE mydatabase")
"""

# Create Table
"""
mycursor.execute("CREATE TABLE customers (name VARCHAR(255), address VARCHAR(255))")
"""

# Insert Into Table
"""
sql = "INSERT INTO customers (name, address) VALUES (%s, %s)"
val = ("John", "Highway 21")
mycursor.execute(sql, val)
mydb.commit()
"""

# Select
"""
mycursor.execute("SELECT * FROM customers")
myresult = mycursor.fetchall()
for x in myresult:
  print(x)
"""

# Where
"""
sql = "SELECT * FROM customers WHERE address ='Park Lane 38'"
mycursor.execute(sql)
"""

# Order By
"""
sql = "SELECT * FROM customers ORDER BY name"
mycursor.execute(sql)
"""

# Delete
"""
sql = "DELETE FROM customers WHERE address = 'Mountain 21'"
mycursor.execute(sql)
mydb.commit()
"""

# Update
"""
sql = "UPDATE customers SET address = 'Canyon 123' WHERE address = 'Valley 345'"
mycursor.execute(sql)
mydb.commit()
"""
