# Machine Learning - Model Evaluation Metrics
from sklearn.metrics import confusion_matrix, accuracy_score, precision_score, recall_score
import seaborn as sns
import matplotlib.pyplot as plt

# Actual vs Predicted
y_actual = [0, 1, 0, 1, 0, 1, 1, 0, 1, 0]
y_pred =   [0, 1, 1, 1, 0, 0, 1, 0, 1, 1]

# Calc Metrics
acc = accuracy_score(y_actual, y_pred)
prec = precision_score(y_actual, y_pred)
rec = recall_score(y_actual, y_pred)

print(f"Accuracy: {acc}")
print(f"Precision: {prec}")
print(f"Recall: {rec}")

# Confusion Matrix Heatmap
cm = confusion_matrix(y_actual, y_pred)
plt.figure(figsize=(6, 4))
sns.heatmap(cm, annot=True, fmt='d', cmap='Blues')
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.title('Confusion Matrix Visualization')
plt.show()
