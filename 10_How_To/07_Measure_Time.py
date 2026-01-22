# How To - Measure Execution Time
import time

start_time = time.time()

# Code to measure
sum = 0
for i in range(1000000):
    sum += i

end_time = time.time()
print(f"Result: {sum}")
print(f"Execution Time: {end_time - start_time:.6f} seconds")

# Using timeit for small snippets
import timeit
print(f"Timeit: {timeit.timeit('\"-\".join(str(n) for n in range(100))', number=10000)}")
