# Machine Learning - K-Nearest Neighbors (KNN)
from sklearn.neighbors import KNeighborsClassifier
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split

iris = load_iris()
X_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=0.2)

# KNN Model (k=3)
knn = KNeighborsClassifier(n_neighbors=3)
knn.fit(X_train, y_train)

accuracy = knn.score(X_test, y_test)
print(f"KNN (k=3) Accuracy: {accuracy * 100:.2f}%")

# Predict a single flower
sample = [[5.1, 3.5, 1.4, 0.2]]
prediction = knn.predict(sample)
print(f"Sample Prediction: {iris.target_names[prediction][0]}")
