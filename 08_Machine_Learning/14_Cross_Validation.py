# Machine Learning - Cross-Validation
from sklearn.model_selection import cross_val_score
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import load_iris

iris = load_iris()
rf = RandomForestClassifier(n_estimators=100)

# 5-Fold Cross Validation
scores = cross_val_score(rf, iris.data, iris.target, cv=5)

print(f"Scores for each fold: {scores}")
print(f"Mean Accuracy: {scores.mean() * 100:.2f}%")
print(f"Standard Deviation: {scores.std():.4f}")
