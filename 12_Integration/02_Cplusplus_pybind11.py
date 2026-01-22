# Integration - Python and C++ (pybind11)
"""
pybind11 is a lightweight header-only library that exposes C++ types 
in Python and vice versa, mainly to create Python bindings of existing C++ code.

Typical C++ side code (example.cpp):
#include <pybind11/pybind11.h>
int add(int i, int j) { return i + j; }
PYBIND11_MODULE(example, m) {
    m.doc() = "pybind11 example plugin";
    m.def("add", &add, "A function which adds two numbers");
}
"""

# Usage in Python after compilation:
# import example
# print(example.add(1, 2))

print("C++ Integration: pybind11 is the modern standard for bridging C++ and Python.")
print("It provides seamless conversion between STL containers and Python types.")
