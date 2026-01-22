# Machine Learning - Support Vector Machines (SVM)
from sklearn import svm
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
import matplotlib.pyplot as plt

# Handwriting Digit Recognition
digits = load_digits()

X_train, X_test, y_train, y_test = train_test_split(digits.data, digits.target, test_size=0.5, shuffle=False)

# SVM Model with Radial Basis Function kernel
clf = svm.SVC(gamma=0.001, C=100.)
clf.fit(X_train, y_train)

# Predict
predicted = clf.predict(X_test)

# Display some results
_, axes = plt.subplots(nrows=1, ncols=4, figsize=(10, 3))
for ax, image, prediction in zip(axes, X_test, predicted):
    ax.set_axis_off()
    image = image.reshape(8, 8)
    ax.imshow(image, cmap=plt.cm.gray_r, interpolation='nearest')
    ax.set_title(f"Pred: {prediction}")
plt.show()
