# Python OOP - Method Overriding
"""
A child class provides a specific implementation of a method already provided by its parent.
"""

class Parent:
    def show(self):
        print("This is Parent's show()")

class Child(Parent):
    def show(self): # Overriding
        super().show() # Call parent method
        print("This is Child's specific show()")

c = Child()
c.show()

# Note: Python does not support standard Method Overloading (same name, diff params) 
# like Java, but you can achieve it using default arguments:
class MathOp:
    def add(self, a, b, c=0):
        return a + b + c

m = MathOp()
print(f"Add 2: {m.add(5, 5)}")
print(f"Add 3: {m.add(5, 5, 5)}")
