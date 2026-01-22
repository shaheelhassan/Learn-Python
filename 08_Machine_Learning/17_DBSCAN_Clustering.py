# Machine Learning - DBSCAN Clustering
import matplotlib.pyplot as plt
from sklearn.cluster import DBSCAN
from sklearn.datasets import make_moons

# Create non-spherical data (Moons)
X, _ = make_moons(n_samples=200, noise=0.05, random_state=0)

# DBSCAN (Density-Based Spatial Clustering of Applications with Noise)
dbscan = DBSCAN(eps=0.3, min_samples=5)
y_dbscan = dbscan.fit_predict(X)

plt.figure(figsize=(10, 7))
plt.scatter(X[:, 0], X[:, 1], c=y_dbscan, cmap='plasma')
plt.title("DBSCAN Clustering (Handles Noise and Arbitrary Shapes)")
plt.show()

# -1 in y_dbscan represents noise/outliers
print(f"Detected Noisy points: {list(y_dbscan).count(-1)}")
