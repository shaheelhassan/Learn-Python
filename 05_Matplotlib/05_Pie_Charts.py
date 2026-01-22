# Matplotlib - Pie Charts
import matplotlib.pyplot as plt

labels = 'Python', 'Java', 'C++', 'Ruby'
sizes = [45, 30, 15, 10]
explode = (0.1, 0, 0, 0)  # only "explode" the 1st slice (Python)

fig, ax = plt.subplots(figsize=(8, 8))
ax.pie(sizes, explode=explode, labels=labels, autopct='%1.1f%%',
        shadow=True, startangle=90, colors=['#3776ab', '#f8981d', '#00599c', '#cc342d'])

ax.axis('equal')  # Equal aspect ratio ensures that pie is drawn as a circle.
plt.title('Programming Language Market Share')
plt.show()
