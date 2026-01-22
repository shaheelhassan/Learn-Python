# NumPy Tutorial
"""
NumPy is a Python library used for working with arrays.
It also has functions for working in domain of linear algebra, fourier transform, and matrices.
"""

import numpy as np

# Create Array
arr = np.array([1, 2, 3, 4, 5])
print(arr)
print(type(arr))

# 0-D Arrays
arr0 = np.array(42)

# 1-D Arrays
arr1 = np.array([1, 2, 3, 4, 5])

# 2-D Arrays
arr2 = np.array([[1, 2, 3], [4, 5, 6]])

# 3-D Arrays
arr3 = np.array([[[1, 2, 3], [4, 5, 6]], [[1, 2, 3], [4, 5, 6]]])

# Check Number of Dimensions
print(arr3.ndim)

# Array Indexing
print(arr1[0])
print(arr2[0, 1])

# Array Slicing
print(arr1[1:4])

# Data Types in NumPy
# i - integer, b - boolean, u - unsigned integer, f - float, c - complex float, m - timedelta, M - datetime, O - object, S - string, U - unicode string, V - fixed chunk of memory for other type ( void )
print(arr.dtype)

# Reshaping Arrays
arr = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
newarr = arr.reshape(4, 3)
print(newarr)

# Iterating Arrays
for x in arr2:
  for y in x:
    print(y)

# Joining Arrays
arr1 = np.array([1, 2, 3])
arr2 = np.array([4, 5, 6])
arr = np.concatenate((arr1, arr2))

# Splitting Arrays
arr = np.array([1, 2, 3, 4, 5, 6])
newarr = np.array_split(arr, 3)

# Searching Arrays
arr = np.array([1, 2, 3, 4, 5, 4, 4])
x = np.where(arr == 4)

# Sorting Arrays
print(np.sort(arr))
