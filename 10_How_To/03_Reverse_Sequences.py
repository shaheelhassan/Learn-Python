# How To - Reversal (List and String)
text = "Antigravity"
my_list = [1, 2, 3, 4, 5]

# Using Slicing [start:stop:step]
rev_string = text[::-1]
rev_list = my_list[::-1]

print(f"Original String: {text} -> Reversed: {rev_string}")
print(f"Original List: {my_list} -> Reversed: {rev_list}")

# Using reverse() method (in-place)
my_list.reverse()
print(f"In-place Reversed List: {my_list}")
