# Python OOP - Class vs Static Methods
"""
@classmethod takes 'cls' as first argument. @staticmethod takes no implied first argument.
"""

class Student:
    school = "Python High" # Class Variable

    def __init__(self, name):
        self.name = name

    @classmethod
    def set_school(cls, name):
        cls.school = name

    @staticmethod
    def is_holiday(day):
        return day in ["Saturday", "Sunday"]

s1 = Student("Alice")
print(f"Original School: {Student.school}")
Student.set_school("Code Academy")
print(f"New School: {Student.school}")

print(f"Is Sunday a holiday? {Student.is_holiday('Sunday')}")
