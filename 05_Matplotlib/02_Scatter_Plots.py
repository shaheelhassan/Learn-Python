# Matplotlib - Scatter Plots
import matplotlib.pyplot as plt
import numpy as np

# Generate random data
n = 50
x = np.random.rand(n)
y = np.random.rand(n)
colors = np.random.rand(n)
area = (30 * np.random.rand(n))**2  # 0 to 15 point radii

plt.figure(figsize=(10, 6))
plt.scatter(x, y, s=area, c=colors, alpha=0.5, cmap='viridis')

plt.title('Random Scatter Plot')
plt.xlabel('X Axis')
plt.ylabel('Y Axis')
plt.colorbar(label='Color intensity')
plt.show()
