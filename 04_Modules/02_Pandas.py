# Pandas Tutorial
"""
Pandas is a Python library used for working with data sets.
It has functions for analyzing, cleaning, exploring, and manipulating data.
"""

import pandas as pd

# Series
a = [1, 7, 2]
myvar = pd.Series(a, index = ["x", "y", "z"])
print(myvar)
print(myvar["y"])

# DataFrames
data = {
  "calories": [420, 380, 390],
  "duration": [50, 40, 45]
}
df = pd.DataFrame(data)
print(df)

# Locate Row
print(df.loc[0])
print(df.loc[[0, 1]])

# Read CSV (Example)
# df = pd.read_csv('data.csv')

# Read JSON (Example)
# df = pd.read_json('data.json')

# Analyzing DataFrames
print(df.head(10))
print(df.tail())
print(df.info())

# Cleaning Data
# df.dropna(inplace = True)
# df.fillna(130, inplace = True)
# df.drop_duplicates(inplace = True)

# Correlations
# print(df.corr())
