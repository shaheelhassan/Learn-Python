# Matplotlib - Subplots
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)

fig, axs = plt.subplots(2, 2, figsize=(12, 10))

# Top Left
axs[0, 0].plot(x, np.sin(x), 'tab:blue')
axs[0, 0].set_title('Sine')

# Top Right
axs[0, 1].plot(x, np.cos(x), 'tab:orange')
axs[0, 1].set_title('Cosine')

# Bottom Left
axs[1, 0].plot(x, np.tan(x), 'tab:green')
axs[1, 0].set_title('Tangent')
axs[1, 0].set_ylim(-5, 5)

# Bottom Right
axs[1, 1].plot(x, np.exp(x/5), 'tab:red')
axs[1, 1].set_title('Exponential')

for ax in axs.flat:
    ax.set(xlabel='x-axis', ylabel='y-axis')
    ax.label_outer() # Hide x labels and tick labels for top plots and y ticks for right plots.

plt.tight_layout()
plt.show()
