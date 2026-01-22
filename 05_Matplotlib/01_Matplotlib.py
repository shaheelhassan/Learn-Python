# Matplotlib Tutorial
"""
Matplotlib is a low level graph plotting library in python that serves as a visualization utility.
"""

import matplotlib.pyplot as plt
import numpy as np

# Pyplot
xpoints = np.array([0, 6])
ypoints = np.array([0, 250])

plt.plot(xpoints, ypoints)
# plt.show() # Commented out to avoid blocking execution in non-GUI environment

# Plotting without Line
plt.plot(xpoints, ypoints, 'o')

# Markers
plt.plot(ypoints, marker = 'o')

# Line Styling
plt.plot(ypoints, linestyle = 'dotted')

# Labels and Title
plt.title("Sports Watch Data")
plt.xlabel("Average Pulse")
plt.ylabel("Calorie Burnage")

# Grid
plt.grid()

# Subplot
#plot 1:
x = np.array([0, 1, 2, 3])
y = np.array([3, 8, 1, 10])
plt.subplot(1, 2, 1)
plt.plot(x,y)

#plot 2:
x = np.array([0, 1, 2, 3])
y = np.array([10, 20, 30, 40])
plt.subplot(1, 2, 2)
plt.plot(x,y)

# Scatter Plot
plt.scatter(x, y)

# Bars
plt.bar(x, y)

# Histograms
x = np.random.normal(170, 10, 250)
plt.hist(x)

# Pie Charts
y = np.array([35, 25, 25, 15])
mylabels = ["Apples", "Bananas", "Cherries", "Dates"]
plt.pie(y, labels = mylabels)
