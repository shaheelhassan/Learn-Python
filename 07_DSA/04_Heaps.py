# Python DSA - Heaps
"""
Implementation of Max-Heap and Min-Heap using the heapq module and custom classes.
"""

import heapq

# 1. Using heapq (Min-Heap by default)
min_heap = []
heapq.heappush(min_heap, 10)
heapq.heappush(min_heap, 1)
heapq.heappush(min_heap, 5)

print(f"Min-Heap: {min_heap}")
print(f"Smallest element: {heapq.heappop(min_heap)}")

# 2. Max-Heap using heapq (negative values)
max_heap = []
heapq.heappush(max_heap, -10)
heapq.heappush(max_heap, -1)
heapq.heappush(max_heap, -5)

print(f"Max-Heap (stored as negative): {max_heap}")
print(f"Largest element: {-heapq.heappop(max_heap)}")

# 3. Custom Heap Implementation
class MinHeap:
    def __init__(self):
        self.heap = []

    def push(self, val):
        self.heap.append(val)
        self._bubble_up(len(self.heap) - 1)

    def pop(self):
        if len(self.heap) == 0: return None
        if len(self.heap) == 1: return self.heap.pop()
        
        root = self.heap[0]
        self.heap[0] = self.heap.pop()
        self._bubble_down(0)
        return root

    def _bubble_up(self, index):
        parent = (index - 1) // 2
        if index > 0 and self.heap[index] < self.heap[parent]:
            self.heap[index], self.heap[parent] = self.heap[parent], self.heap[index]
            self._bubble_up(parent)

    def _bubble_down(self, index):
        smallest = index
        left = 2 * index + 1
        right = 2 * index + 2

        if left < len(self.heap) and self.heap[left] < self.heap[smallest]:
            smallest = left
        if right < len(self.heap) and self.heap[right] < self.heap[smallest]:
            smallest = right

        if smallest != index:
            self.heap[index], self.heap[smallest] = self.heap[smallest], self.heap[index]
            self._bubble_down(smallest)

custom_heap = MinHeap()
custom_heap.push(3)
custom_heap.push(1)
custom_heap.push(2)
print(f"Custom Heap Pop: {custom_heap.pop()}")
