# Machine Learning - Gradient Boosting
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

cancer = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(cancer.data, cancer.target)

# Gradient Boosting Model
gb = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3)
gb.fit(X_train, y_train)

print(f"Gradient Boosting Train Score: {gb.score(X_train, y_train)*100:.2f}%")
print(f"Gradient Boosting Test Score: {gb.score(X_test, y_test)*100:.2f}%")
