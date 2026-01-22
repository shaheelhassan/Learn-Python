# Machine Learning - NLP Basics (Text Vectorization)
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer

documents = [
    "Python is easy to learn and fun.",
    "Machine Learning is powerful and complex.",
    "Python Python machine machine.",
    "The weather is great today."
]

# 1. Count Vectorizer (Bag of Words)
cv = CountVectorizer()
X_cv = cv.fit_transform(documents)
print("--- Count Vectorizer Feature Names ---")
print(cv.get_feature_names_out())

# 2. TF-IDF Vectorizer (Importance scoring)
tfidf = TfidfVectorizer()
X_tfidf = tfidf.fit_transform(documents)
print("\n--- TF-IDF Matrix (Snippet) ---")
print(X_tfidf.toarray()[:1]) # Showing first document vector
