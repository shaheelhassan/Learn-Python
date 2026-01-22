# Machine Learning - Logistic Regression
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

# Sample data: Studying Hours and Prep classes -> Pass(1) or Fail(0)
X = np.array([[1, 0], [2, 0], [3, 0], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1]])
y = np.array([0, 0, 0, 1, 1, 1, 1, 1, 1, 1])

# Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Model
model = LogisticRegression()
model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)
print(f"Accuracy: {accuracy_score(y_test, predictions) * 100}%")

# Custom Prediction: 3 hours, no prep class
test_case = np.array([[3, 0]])
result = "Pass" if model.predict(test_case)[0] == 1 else "Fail"
print(f"Result for 3hrs study, 0 prep: {result}")
