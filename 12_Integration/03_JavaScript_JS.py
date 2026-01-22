# Integration - Python and JavaScript (Pyodide)
"""
Pyodide brings the Python runtime to the browser via WebAssembly, 
allowing deep integration with JavaScript.
"""

# This code typically runs in a browser environment (like this dashboard!)
# JavaScript calling Python:
# const result = await pyodide.runPythonAsync(`
#     import math
#     math.sqrt(144)
# `);

# Python accessing JavaScript objects:
"""
from js import document, console, window

# Manipulate DOM from Python
element = document.getElementById('my-id')
element.innerHTML = 'Set from Python!'

# Call JS functions
window.alert('Hello from Python via WebAssembly!')
"""

print("JavaScript Integration: Pyodide/WebAssembly allows Python to run in browser context.")
print("It can directly manipulate the DOM and exchange data with JS objects.")
