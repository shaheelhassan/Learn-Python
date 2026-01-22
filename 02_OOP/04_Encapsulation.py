# Python OOP - Encapsulation
"""
Encapsulation restricts direct access to data. In Python, use prefix _ (protected) or __ (private).
"""

class BankAccount:
    def __init__(self, balance):
        self.__balance = balance # Private attribute

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            print(f"Deposited {amount}")

    def get_balance(self):
        return self.__balance

account = BankAccount(1000)
account.deposit(500)
print(f"Balance: {account.get_balance()}")

# print(account.__balance) # This will raise an AttributeError
