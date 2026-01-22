# How To - List Comprehension with Conditions
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# 1. Simple comprehension
squares = [n**2 for n in numbers]

# 2. With IF filter (Only even squares)
even_squares = [n**2 for n in numbers if n % 2 == 0]

# 3. With IF-ELSE (Ternary in comprehension)
# Mark as 'EVEN' or 'ODD'
labels = ["EVEN" if n % 2 == 0 else "ODD" for n in numbers]

print(f"Even Squares: {even_squares}")
print(f"Labels: {labels[:5]}...")
