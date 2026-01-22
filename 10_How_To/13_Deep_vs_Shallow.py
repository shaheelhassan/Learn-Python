# How To - Deep Copy vs Shallow Copy
import copy

original = [[1, 2, 3], [4, 5, 6]]

# 1. Shallow Copy (Changes nested items)
shallow = list(original)
shallow[0][0] = 'X'
print(f"Original changed by shallow: {original}")

# 2. Deep Copy (Complete independent copy)
deep = copy.deepcopy(original)
deep[0][0] = 'WIN'
print(f"Original NOT changed by deep: {original}")
print(f"Deep Copy: {deep}")
