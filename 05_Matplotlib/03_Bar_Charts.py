# Matplotlib - Bar Charts
import matplotlib.pyplot as plt

categories = ['Python', 'Java', 'C++', 'JavaScript', 'Rust']
values = [95, 75, 60, 85, 90]

plt.figure(figsize=(10, 6))

# Vertical Bar Chart
plt.bar(categories, values, color=['#3776ab', '#007396', '#00599c', '#f7df1e', '#dea584'])

plt.title('Language Popularity')
plt.xlabel('Programming Language')
plt.ylabel('Score')
plt.show()

# Horizontal Bar Chart
plt.figure(figsize=(10, 6))
plt.barh(categories, values, color='skyblue')
plt.title('Language Popularity (Horizontal)')
plt.show()
