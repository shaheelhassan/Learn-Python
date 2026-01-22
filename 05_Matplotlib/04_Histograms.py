# Matplotlib - Histograms
import matplotlib.pyplot as plt
import numpy as np

# Generate normal distribution data
data = np.random.randn(1000)

plt.figure(figsize=(10, 6))
plt.hist(data, bins=30, color='purple', edgecolor='black', alpha=0.7)

plt.title('Normal Distribution Histogram')
plt.xlabel('Value')
plt.ylabel('Frequency')
plt.grid(axis='y', alpha=0.3)
plt.show()
