# Python OOP - Abstraction
"""
Abstraction hides complexity. Using Abstract Base Classes (ABC) enforces child classes to implement methods.
"""
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side * self.side

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius
    def area(self):
        return 3.14 * self.radius * self.radius

# s = Shape() # This would raise an error
print(f"Square Area: {Square(5).area()}")
print(f"Circle Area: {Circle(3).area()}")
