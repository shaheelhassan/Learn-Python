# Machine Learning - Regularization (Ridge and Lasso)
import numpy as np
from sklearn.linear_model import Ridge, Lasso, LinearRegression
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

X, y = make_regression(n_samples=100, n_features=10, noise=0.1, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Ridge (L2) - Shrinks coefficients towards zero
ridge = Ridge(alpha=1.0)
ridge.fit(X_train, y_train)

# Lasso (L1) - Encourages sparsity (some weights become exactly zero)
lasso = Lasso(alpha=0.1)
lasso.fit(X_train, y_train)

print(f"Linear R2 Score: {LinearRegression().fit(X_train, y_train).score(X_test, y_test):.4f}")
print(f"Ridge R2 Score: {ridge.score(X_test, y_test):.4f}")
print(f"Lasso R2 Score: {lasso.score(X_test, y_test):.4f}")
