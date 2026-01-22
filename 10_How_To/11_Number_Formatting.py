# How To - Format Currency and Large Numbers
price = 12500.75

# 1. Using f-strings (Comma separator and 2 decimals)
print(f"Price: ${price:,.2f}")

# 2. Percentage formatting
progress = 0.756
print(f"Progress: {progress:.1%}")

# 3. Large scientific numbers
big_num = 1000000000
print(f"Exponential: {big_num:.2e}")
