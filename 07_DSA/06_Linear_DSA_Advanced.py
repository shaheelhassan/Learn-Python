# Python DSA - Advanced Linear Structures
"""
Implementation of Circular Linked List and Doubly Linked List.
"""

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.prev = None

# 1. Doubly Linked List
class DoublyLinkedList:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            return
        last = self.head
        while last.next:
            last = last.next
        last.next = new_node
        new_node.prev = last

    def display_forward(self):
        curr = self.head
        elements = []
        while curr:
            elements.append(curr.data)
            curr = curr.next
        print("Forward:", " <-> ".join(map(str, elements)))

# 2. Circular Linked List
class CircularLinkedList:
    def __init__(self):
        self.head = None

    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
            new_node.next = self.head
            return
        curr = self.head
        while curr.next != self.head:
            curr = curr.next
        curr.next = new_node
        new_node.next = self.head

    def display(self):
        if not self.head: return
        curr = self.head
        elements = [curr.data]
        while curr.next != self.head:
            curr = curr.next
            elements.append(curr.data)
        print("Circular:", " -> ".join(map(str, elements)) + " -> (HEAD)")

# Test
dll = DoublyLinkedList()
dll.append(10)
dll.append(20)
dll.display_forward()

cll = CircularLinkedList()
cll.append(1)
cll.append(2)
cll.append(3)
cll.display()
