# Python DSA - Greedy Algorithms
"""
Implementation of Fractional Knapsack problem using a greedy approach.
"""

class Item:
    def __init__(self, value, weight):
        self.value = value
        self.weight = weight
        self.ratio = value / weight

def fractional_knapsack(W, items):
    # Sort items based on value/weight ratio in descending order
    items.sort(key=lambda x: x.ratio, reverse=True)
    
    total_value = 0.0
    for item in items:
        if item.weight <= W:
            W -= item.weight
            total_value += item.value
        else:
            total_value += item.value * (W / item.weight)
            break
    return total_value

# Test
items = [Item(60, 10), Item(100, 20), Item(120, 30)]
W = 50
print(f"Max value in Fractional Knapsack: {fractional_knapsack(W, items)}")
