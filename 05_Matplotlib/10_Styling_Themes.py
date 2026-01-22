# Matplotlib - Styling and Themes
import matplotlib.pyplot as plt
import numpy as np

# Using a built-in style
plt.style.use('ggplot') # Use 'dark_background', 'seaborn', or 'fivethirtyeight'

x = np.linspace(0, 10, 100)

plt.figure(figsize=(10, 6))
plt.plot(x, np.sin(x), label='Sine')
plt.plot(x, np.cos(x), label='Cosine')

plt.title('Plot with ggplot Styling')
plt.legend()
plt.show()
