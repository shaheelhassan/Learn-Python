# Machine Learning - Scikit-Learn Pipeline
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split

cancer = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(cancer.data, cancer.target)

# Define Pipeline: Scale then Classify
pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('svc', SVC())
])

# Fit as a single object
pipe.fit(X_train, y_train)

print(f"Pipeline Test Accuracy: {pipe.score(X_test, y_test)*100:.2f}%")
