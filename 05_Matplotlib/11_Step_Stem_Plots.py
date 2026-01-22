# Matplotlib - Step Plots and Stems
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0.1, 2 * np.pi, 10)
y = np.cos(x)

plt.figure(figsize=(12, 5))

# Step Plot
plt.subplot(1, 2, 1)
plt.step(x, y, where='mid', label='Step-Mid')
plt.title('Step Plot')

# Stem Plot
plt.subplot(1, 2, 2)
plt.stem(x, y, label='Stem')
plt.title('Stem Plot')

plt.show()
