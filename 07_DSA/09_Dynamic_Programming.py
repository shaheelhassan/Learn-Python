# Python DSA - Dynamic Programming
"""
Implementation of common Dynamic Programming problems: Fibonacci and 0/1 Knapsack.
"""

# 1. Fibonacci (Memoization)
memo = {}
def fib_memo(n):
    if n in memo: return memo[n]
    if n <= 1: return n
    memo[n] = fib_memo(n-1) + fib_memo(n-2)
    return memo[n]

# 2. Fibonacci (Tabulation)
def fib_tab(n):
    if n <= 1: return n
    table = [0] * (n + 1)
    table[1] = 1
    for i in range(2, n + 1):
        table[i] = table[i-1] + table[i-2]
    return table[n]

# 3. 0/1 Knapsack Problem (Recursive with Memoization)
def knapsack(W, wt, val, n, t):
    if n == 0 or W == 0:
        return 0
    if t[n][W] != -1:
        return t[n][W]
    
    if wt[n-1] <= W:
        t[n][W] = max(val[n-1] + knapsack(W-wt[n-1], wt, val, n-1, t), 
                      knapsack(W, wt, val, n-1, t))
        return t[n][W]
    else:
        t[n][W] = knapsack(W, wt, val, n-1, t)
        return t[n][W]

# Test
print(f"Fibonacci Memo (10): {fib_memo(10)}")
print(f"Fibonacci Tab (10): {fib_tab(10)}")

val = [60, 100, 120]
wt = [10, 20, 30]
W = 50
n = len(val)
t = [[-1 for _ in range(W + 1)] for _ in range(n + 1)]
print(f"Knapsack Max Value: {knapsack(W, wt, val, n, t)}")
