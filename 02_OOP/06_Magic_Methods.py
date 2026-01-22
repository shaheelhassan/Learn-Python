# Python OOP - Magic Methods (Dunder)
"""
Special methods that start and end with __. They allow you to define behavior for built-in operations.
"""

class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages

    def __str__(self): # String representation
        return f"'{self.title}' by {self.author}"

    def __len__(self): # Length representation
        return self.pages

    def __add__(self, other): # Custom addition
        return self.pages + other.pages

b1 = Book("Python Basics", "John Doe", 300)
b2 = Book("Mastering OOP", "Jane Smith", 500)

print(b1)
print(f"Length of b1: {len(b1)}")
print(f"Combined pages: {b1 + b2}")
