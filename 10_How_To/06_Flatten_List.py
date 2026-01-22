# How To - Flatten a Nested List
nested_list = [[1, 2], [3, 4], [5, 6]]

# Using List Comprehension
flat = [item for sublist in nested_list for item in sublist]
print(f"Flattened (comprehension): {flat}")

# Using itertools
import itertools
flat2 = list(itertools.chain(*nested_list))
print(f"Flattened (itertools): {flat2}")
