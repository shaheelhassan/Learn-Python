# Python DSA - Trees and Graphs
"""
Implementation of Trees and Graphs in Python.
"""

# Binary Tree Node
class Node:
    def __init__(self, key):
        self.left = None
        self.right = None
        self.val = key

# Traverse Preorder
def printPreorder(root):
    if root:
        print(root.val)
        printPreorder(root.left)
        printPreorder(root.right)

# Binary Search Tree (BST)
def insert(root, key):
    if root is None:
        return Node(key)
    else:
        if root.val == key:
            return root
        elif root.val < key:
            root.right = insert(root.right, key)
        else:
            root.left = insert(root.left, key)
    return root

# Graph (Adjacency List)
class Graph:
    def __init__(self, edges, n):
        self.adjList = [[] for _ in range(n)]
        for (src, dest) in edges:
            self.adjList[src].append(dest)

# Simple Tree Usage
root = Node(1)
root.left = Node(2)
root.right = Node(3)
root.left.left = Node(4)
print("Preorder traversal of binary tree is:")
printPreorder(root)
