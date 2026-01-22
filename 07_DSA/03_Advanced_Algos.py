# Python Data Structures and Algorithms (DSA) - Sorting and Hashing
"""
Implementation of advanced sorting and hash tables in Python.
"""

# Quick Sort
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

# Selection Sort
def selection_sort(arr):
    for i in range(len(arr)):
        min_idx = i
        for j in range(i+1, len(arr)):
            if arr[min_idx] > arr[j]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

# Hash Table (Simple Implementation)
class HashTable:
    def __init__(self, size):
        self.size = size
        self.table = [[] for _ in range(size)]

    def _hash(self, key):
        return hash(key) % self.size

    def insert(self, key, value):
        hash_key = self._hash(key)
        for kvp in self.table[hash_key]:
            if kvp[0] == key:
                kvp[1] = value
                return
        self.table[hash_key].append([key, value])

    def get(self, key):
        hash_key = self._hash(key)
        for kvp in self.table[hash_key]:
            if kvp[0] == key:
                return kvp[1]
        return None

# Test Algorithms
data = [64, 34, 25, 12, 22, 11, 90]
print(f"Original: {data}")
print(f"Quick Sorted: {quick_sort(data)}")
print(f"Selection Sorted: {selection_sort(data.copy())}")

h = HashTable(10)
h.insert('name', 'Antigravity')
print(f"Hash Table Search: {h.get('name')}")
