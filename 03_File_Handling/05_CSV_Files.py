# Python File Handling - CSV Support
"""
Reading and writing CSV files using the 'csv' module.
"""
import csv

file_path = "employees.csv"

# Writing CSV
with open(file_path, "w", newline='') as f:
    writer = csv.writer(f)
    writer.writerow(["ID", "Name", "Role"])
    writer.writerow([1, "Alice", "Developer"])
    writer.writerow([2, "Bob", "Designer"])

# Reading CSV
with open(file_path, "r") as f:
    reader = csv.reader(f)
    print("--- CSV Content ---")
    for row in reader:
        print(row)
        
# Reading CSV as dictionary
with open(file_path, "r") as f:
    dict_reader = csv.DictReader(f)
    print("\n--- CSV as Dict ---")
    for row in dict_reader:
        print(f"{row['Name']} works as a {row['Role']}")
