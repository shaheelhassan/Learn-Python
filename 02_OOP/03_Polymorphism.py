# Python OOP - Polymorphism
"""
Polymorphism means 'many forms'. It allows different classes to have methods with the same name.
"""

class Dog:
    def speak(self):
        return "Woof!"

class Cat:
    def speak(self):
        return "Meow!"

class Duck:
    def speak(self):
        return "Quack!"

def animal_sound(animal):
    print(animal.speak())

# Same function call works for different types
animals = [Dog(), Cat(), Duck()]
for a in animals:
    animal_sound(a)
