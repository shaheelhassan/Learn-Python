# UI Libraries - Tkinter Basics
import tkinter as tk
from tkinter import messagebox

def on_click():
    messagebox.showinfo("Hello", f"Hello, {name_entry.get()}!")

# Create main window
root = tk.Tk()
root.title("Python UI with Tkinter")
root.geometry("400x250")

# Widgets
label = tk.Label(root, text="Enter your name:", font=("Arial", 12))
label.pack(pady=10)

name_entry = tk.Entry(root)
name_entry.pack(pady=5)

button = tk.Button(root, text="Greet Me!", command=on_click, bg="blue", fg="white")
button.pack(pady=20)

# Start application
# root.mainloop() # Commented out for headless environment
print("Tkinter UI Script Initialized.")
