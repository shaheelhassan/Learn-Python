# Python DSA - Searching Algorithms
"""
Implementation of various searching techniques.
"""

# Linear Search
def linear_search(arr, x):
    for i in range(len(arr)):
        if arr[i] == x:
            return i
    return -1

# Binary Search (Iterative)
def binary_search_iterative(arr, x):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == x:
            return mid
        elif arr[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return -1

# Jump Search
import math
def jump_search(arr, x):
    n = len(arr)
    step = int(math.sqrt(n))
    prev = 0
    while arr[min(step, n) - 1] < x:
        prev = step
        step += int(math.sqrt(n))
        if prev >= n:
            return -1
    while arr[prev] < x:
        prev += 1
        if prev == min(step, n):
            return -1
    if arr[prev] == x:
        return prev
    return -1

# Test
arr = [1, 3, 5, 7, 9, 11, 13, 15]
print(f"Array: {arr}")
print(f"Binary Search (7): {binary_search_iterative(arr, 7)}")
print(f"Jump Search (13): {jump_search(arr, 13)}")
