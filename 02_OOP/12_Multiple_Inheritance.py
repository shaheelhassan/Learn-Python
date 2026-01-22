# Python OOP - Multiple Inheritance & MRO
"""
Inheriting from more than one class. Python uses Method Resolution Order (MRO).
"""

class A:
    def show(self):
        print("In A")

class B:
    def show(self):
        print("In B")

class C(A, B): # Multiple Inheritance
    pass

obj = C()
obj.show() # Shows A because of order in class C(A, B)
print(f"MRO: {C.mro()}")
