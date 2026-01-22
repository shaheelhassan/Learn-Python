# Python OOP - Property Decorators
"""
Use @property to treat a method like an attribute. Includes getters, setters, and deleters.
"""

class Employee:
    def __init__(self, first, last):
        self.first = first
        self.last = last

    @property
    def email(self):
        return f"{self.first.lower()}.{self.last.lower()}@email.com"

    @property
    def fullname(self):
        return f"{self.first} {self.last}"

    @fullname.setter
    def fullname(self, name):
        first, last = name.split(' ')
        self.first = first
        self.last = last

emp = Employee("John", "Doe")
print(emp.email)
emp.fullname = "Jane Smith"
print(emp.first)
print(emp.fullname)
