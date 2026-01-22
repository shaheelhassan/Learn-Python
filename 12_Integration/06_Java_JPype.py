# Integration - Python and Java (JPype)
"""
JPype is a library which allows Python programs full access to 
Java class libraries. It is not a bridge but an integration at the JVM level.
"""
# import jpype
# import jpype.imports
# from jpype.types import *

# # Start the JVM
# try:
#     jpype.startJVM(convertStrings=False)
#     
#     # Access standard Java classes
#     from java.util import ArrayList
#     
#     java_list = ArrayList()
#     java_list.add("Hello from Java")
#     java_list.add(123)
#     
#     print(f"Java List size: {java_list.size()}")
#     print(f"Element 0: {java_list.get(0)}")
#     
#     jpype.shutdownJVM()
# except Exception as e:
#     print(f"Java Error: {e}")

print("Java Integration: JPype allows direct calling of Java APIs from Python.")
print("It starts a JVM within the Python process for seamless interaction.")
