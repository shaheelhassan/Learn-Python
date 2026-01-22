# Python OOP - Composition
"""
Composition represents 'has-a' relationship. A class contains an instance of another class.
"""

class Salary:
    def __init__(self, base, bonus):
        self.base = base
        self.bonus = bonus

    def annual_salary(self):
        return (self.base * 12) + self.bonus

class Employee:
    def __init__(self, name, salary_obj):
        self.name = name
        self.salary = salary_obj # Composition

    def total_salary(self):
        return self.salary.annual_salary()

s = Salary(5000, 2000)
e = Employee("Mark", s)
print(f"Employee {e.name} earns {e.total_salary()} annually.")
