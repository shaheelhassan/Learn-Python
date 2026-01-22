# Integration - Python and Rust (PyO3)
"""
PyO3 provides Rust bindings for Python, including a macro-based 
DSL to define Python modules in Rust. It is extremely fast and safe.

Typical Rust side code (lib.rs):
use pyo3::prelude::*;
#[pyfunction]
fn sum_as_string(a: usize, b: usize) -> PyResult<String> {
    Ok((a + b).to_string())
}
#[pymodule]
fn string_sum(_py: Python, m: &PyModule) -> PyResult<()> {
    m.add_function(wrap_pyfunction!(sum_as_string, m)?)?;
    Ok(())
}
"""

# Usage in Python:
# import string_sum
# print(string_sum.sum_as_string(5, 20))

print("Rust Integration: PyO3 is the go-to for writing Python extensions in Rust.")
print("It offers memory safety and performance comparable to C/C++ extensions.")
