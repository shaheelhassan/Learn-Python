# Matplotlib - Basic Line Plots
import matplotlib.pyplot as plt
import numpy as np

# Data
x = np.linspace(0, 10, 100)
y = np.sin(x)

# Plot
plt.figure(figsize=(10, 6))
plt.plot(x, y, label='Sine Wave', color='blue', linestyle='-', linewidth=2)
plt.plot(x, np.cos(x), label='Cosine Wave', color='red', linestyle='--', linewidth=2)

# Customization
plt.title('Sine and Cosine Waves')
plt.xlabel('Time')
plt.ylabel('Amplitude')
plt.legend()
plt.grid(True)

# Display
plt.show()
