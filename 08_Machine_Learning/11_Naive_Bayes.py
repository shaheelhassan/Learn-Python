# Machine Learning - Naive Bayes Classifier
from sklearn.datasets import load_wine
from sklearn.naive_bayes import GaussianNB
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

# Load Wine dataset (classification problem)
wine = load_wine()
X_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, test_size=0.3)

# Model
gnb = GaussianNB()
gnb.fit(X_train, y_train)

y_pred = gnb.predict(X_test)
print("--- Naive Bayes Classification Report ---")
print(classification_report(y_test, y_pred, target_names=wine.target_names))
