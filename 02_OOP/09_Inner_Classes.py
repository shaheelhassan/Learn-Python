# Python OOP - Inner Classes
"""
A class defined inside another class. Used for logical grouping of related entities.
"""

class Computer:
    def __init__(self, brand, cpu_name):
        self.brand = brand
        self.cpu = self.CPU(cpu_name) # Create inner class instance

    def show(self):
        print(f"Computer: {self.brand}")
        self.cpu.show()

    class CPU: # Inner Class
        def __init__(self, name):
            self.name = name
        def show(self):
            print(f"Processor: {self.name}")

comp1 = Computer("Dell", "Intel i7")
comp1.show()
