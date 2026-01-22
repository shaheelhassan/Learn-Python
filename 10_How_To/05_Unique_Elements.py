# How To - Get Unique Items from List
my_list = [1, 2, 2, 3, 4, 4, 4, 5]

# Using set() (Order not guaranteed)
unique_items = list(set(my_list))
print(f"Unique (set): {unique_items}")

# Preserving order (Python 3.7+)
unique_ordered = list(dict.fromkeys(my_list))
print(f"Unique (ordered): {unique_ordered}")
