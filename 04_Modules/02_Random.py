# Python Modules - Random
"""
Generating random numbers, choices, and shuffling data.
"""
import random

# Random Float (0.0 to 1.0)
print(f"Random Float: {random.random()}")

# Random Integer (inclusive)
print(f"Dice Roll: {random.randint(1, 6)}")

# Random Choice
colors = ["Red", "Green", "Blue", "Yellow"]
print(f"Random Color: {random.choice(colors)}")

# Random Sample (Without replacement)
print(f"Selection of 2: {random.sample(colors, 2)}")

# Shuffling a list
random.shuffle(colors)
print(f"Shuffled: {colors}")
