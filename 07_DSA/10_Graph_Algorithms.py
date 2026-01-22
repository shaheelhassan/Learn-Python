# Python DSA - Graph Algorithms
"""
Implementation of Depth First Search (DFS) and Breadth First Search (BFS).
"""

from collections import deque

class Graph:
    def __init__(self):
        self.adj = {}

    def add_edge(self, u, v):
        if u not in self.adj: self.adj[u] = []
        if v not in self.adj: self.adj[v] = []
        self.adj[u].append(v)
        self.adj[v].append(u) # For undirected graph

    # BFS traversal
    def bfs(self, start_node):
        visited = set()
        queue = deque([start_node])
        visited.add(start_node)
        
        print("BFS:", end=" ")
        while queue:
            curr = queue.popleft()
            print(curr, end=" ")
            for neighbor in self.adj.get(curr, []):
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)
        print()

    # DFS traversal
    def dfs(self, start_node, visited=None):
        if visited is None: 
            visited = set()
            print("DFS:", end=" ")
        
        visited.add(start_node)
        print(start_node, end=" ")
        
        for neighbor in self.adj.get(start_node, []):
            if neighbor not in visited:
                self.dfs(neighbor, visited)

# Test
g = Graph()
g.add_edge(0, 1)
g.add_edge(0, 2)
g.add_edge(1, 2)
g.add_edge(2, 3)
g.add_edge(3, 3)

g.bfs(0)
g.dfs(0)
