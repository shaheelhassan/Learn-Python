# Machine Learning - Advanced Concepts
"""
This file covers Decision Trees, Confusion Matrix, and Scaling.
"""

# Scaling
import pandas
from sklearn import linear_model
from sklearn.preprocessing import StandardScaler
scale = StandardScaler()

# Example Data
# df = pandas.read_csv("data.csv")
# X = df[['Weight', 'Volume']]
# scaledX = scale.fit_transform(X)

# Decision Tree
from sklearn import tree
from sklearn.tree import DecisionTreeClassifier
import matplotlib.pyplot as plt

# features = ['Age', 'Experience', 'Rank', 'Nationality']
# X = df[features]
# y = df['Go']
# dtree = DecisionTreeClassifier()
# dtree = dtree.fit(X, y)
# tree.plot_tree(dtree, feature_names=features)

# Confusion Matrix
from sklearn import metrics
# actual = numpy.random.binomial(1, 0.9, size = 1000)
# predicted = numpy.random.binomial(1, 0.9, size = 1000)
# confusion_matrix = metrics.confusion_matrix(actual, predicted)
# cm_display = metrics.ConfusionMatrixDisplay(confusion_matrix = confusion_matrix, display_labels = [False, True])
# cm_display.plot()

# AUC - ROC Curve
# auc = metrics.roc_auc_score(actual, y_pred_proba)
