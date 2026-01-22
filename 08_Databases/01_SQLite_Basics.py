# Databases - SQLite Basics
import sqlite3

# Connect to a database (creates it if not exists)
conn = sqlite3.connect('example.db')
cursor = conn.cursor()

# Create table
cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE,
        age INTEGER
    )
''')

# Insert data
try:
    cursor.execute("INSERT INTO users (name, email, age) VALUES ('Alice', 'alice@example.com', 25)")
    cursor.execute("INSERT INTO users (name, email, age) VALUES ('Bob', 'bob@example.com', 30)")
    conn.commit()
except sqlite3.IntegrityError:
    print("User already exists.")

# Query data
cursor.execute("SELECT * FROM users")
print("--- All Users ---")
for row in cursor.fetchall():
    print(row)

# Update
cursor.execute("UPDATE users SET age = 26 WHERE name = 'Alice'")
conn.commit()

# Close connection
conn.close()
print("\nSQLite Operations Completed.")
