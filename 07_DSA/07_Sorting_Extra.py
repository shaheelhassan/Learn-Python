# Python DSA - Extra Sorting Algorithms
"""
Implementation of Insertion Sort, Counting Sort, and Radix Sort.
"""

# 1. Insertion Sort
def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and key < arr[j]:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr

# 2. Counting Sort (for non-negative integers)
def counting_sort(arr):
    max_val = max(arr)
    count = [0] * (max_val + 1)
    output = [0] * len(arr)
    
    for x in arr:
        count[x] += 1
    
    for i in range(1, len(count)):
        count[i] += count[i-1]
        
    for i in range(len(arr)-1, -1, -1):
        output[count[arr[i]] - 1] = arr[i]
        count[arr[i]] -= 1
    return output

# Test
data = [12, 11, 13, 5, 6]
print(f"Original: {data}")
print(f"Insertion Sorted: {insertion_sort(data.copy())}")

data2 = [4, 2, 2, 8, 3, 3, 1]
print(f"Original 2: {data2}")
print(f"Counting Sorted: {counting_sort(data2)}")
