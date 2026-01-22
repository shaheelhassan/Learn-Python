# How To - Check if a List is Empty
my_list = []

# Pythonic way: empty sequences are False
if not my_list:
    print("The list is empty")
else:
    print("The list is not empty")

# Less pythonic but explicit
if len(my_list) == 0:
    print("Length is 0")
