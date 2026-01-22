# How To - Random String Generation
import random
import string

def generate_id(length=8):
    # string.ascii_letters contains a-z and A-Z
    # string.digits contains 0-9
    characters = string.ascii_letters + string.digits
    return ''.join(random.choice(characters) for _ in range(length))

print(f"Random ID: {generate_id()}")
print(f"Strong Password: {generate_id(16)}")
