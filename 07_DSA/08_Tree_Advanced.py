# Python DSA - Advanced Tree Algorithms
"""
Implementation of Tree Traversals (Inorder, Preorder, Postorder) and Level Order.
"""

class Node:
    def __init__(self, key):
        self.left = None
        self.right = None
        self.val = key

# Traversals
def printInorder(root):
    if root:
        printInorder(root.left)
        print(root.val, end=" ")
        printInorder(root.right)

def printPreorder(root):
    if root:
        print(root.val, end=" ")
        printPreorder(root.left)
        printPreorder(root.right)

def printPostorder(root):
    if root:
        printPostorder(root.left)
        printPostorder(root.right)
        print(root.val, end=" ")

# Level Order Traversal (BFS)
from collections import deque
def printLevelOrder(root):
    if root is None: return
    queue = deque([root])
    while queue:
        node = queue.popleft()
        print(node.val, end=" ")
        if node.left: queue.append(node.left)
        if node.right: queue.append(node.right)

# Test
root = Node(1)
root.left = Node(2)
root.right = Node(3)
root.left.left = Node(4)
root.left.right = Node(5)

print("Inorder traversal:")
printInorder(root)
print("\nLevel Order (BFS):")
printLevelOrder(root)
