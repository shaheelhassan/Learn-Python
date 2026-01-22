# Matplotlib - Heatmaps
import matplotlib.pyplot as plt
import numpy as np

# Create data
data = np.random.rand(10, 10)

plt.figure(figsize=(8, 6))
heatmap = plt.imshow(data, cmap='hot', interpolation='nearest')

plt.colorbar(heatmap)
plt.title('2D Matrix Heatmap')
plt.show()
