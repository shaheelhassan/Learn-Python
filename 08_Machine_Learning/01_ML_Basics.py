# Machine Learning Tutorial
"""
Machine Learning is making the computer learn from studying data and statistics.
"""

import numpy
from scipy import stats

# Mean, Median, Mode
speed = [99,86,87,88,111,86,103,87,94,78,77,85,86]
x = numpy.mean(speed)
y = numpy.median(speed)
z = stats.mode(speed)
print(f"Mean: {x}, Median: {y}, Mode: {z}")

# Standard Deviation
x = numpy.std(speed)
print(f"Std Dev: {x}")

# Percentile
x = numpy.percentile(speed, 75)
print(f"75th Percentile: {x}")

# Data Distribution
x = numpy.random.uniform(0.0, 5.0, 250)

# Normal Data Distribution
x = numpy.random.normal(5.0, 1.0, 100000)

# Linear Regression
from scipy import stats
x = [5,7,8,7,2,17,2,9,4,11,12,9,6]
y = [99,86,87,88,111,86,103,87,94,78,77,85,86]
slope, intercept, r, p, std_err = stats.linregress(x, y)

def myfunc(x):
  return slope * x + intercept

speed = myfunc(10)
print(f"Predicted speed at age 10: {speed}")

# Train/Test
numpy.random.seed(2)
x = numpy.random.normal(3, 1, 100)
y = numpy.random.normal(150, 40, 100) / x

train_x = x[:80]
train_y = y[:80]
test_x = x[80:]
test_y = y[80:]
