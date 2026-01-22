# Machine Learning - Neural Networks (MLP Classifier)
from sklearn.neural_network import MLPClassifier
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# Load dataset
cancer = load_breast_cancer()
X_train, X_test, y_train, y_test = train_test_split(cancer.data, cancer.target)

# Neural networks need data scaling
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Multi-layer Perceptron (2 Hidden layers with 10 neurons each)
mlp = MLPClassifier(hidden_layer_sizes=(10, 10), max_iter=1000)
mlp.fit(X_train, y_train)

print(f"Neural Network Train Accuracy: {mlp.score(X_train, y_train)*100:.2f}%")
print(f"Neural Network Test Accuracy: {mlp.score(X_test, y_test)*100:.2f}%")
