# Matplotlib - Annotations and Legends
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)
y = np.exp(x/3)

plt.figure(figsize=(10, 6))
plt.plot(x, y, label='Growth Curve')

# Annotating a specific point
plt.annotate('Exponential Jump', xy=(8, 14), xytext=(4, 20),
             arrowprops=dict(facecolor='black', shrink=0.05))

plt.title('Graph with Annotations')
plt.legend(loc='upper left', frameon=True, shadow=True, borderpad=1)
plt.show()
