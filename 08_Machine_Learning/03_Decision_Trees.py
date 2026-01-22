# Machine Learning - Decision Trees
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier, plot_tree
import matplotlib.pyplot as plt

# Load dataset
iris = load_iris()
X = iris.data
y = iris.target

# Create Model
clf = DecisionTreeClassifier(max_depth=3)
clf.fit(X, y)

# Visualize the Tree
plt.figure(figsize=(15, 10))
plot_tree(clf, filled=True, feature_names=iris.feature_names, class_names=iris.target_names)
plt.title("Iris Dataset Decision Tree")
plt.show()

print("Decision Tree Model Trained and Visualized.")
