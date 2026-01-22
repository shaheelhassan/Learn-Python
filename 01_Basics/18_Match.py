# Python Match Statement (Python 3.10+)
"""
The match statement is a structural pattern matching tool.
"""

def http_error(status):
    match status:
        case 400:
            return "Bad request"
        case 404:
            return "Not found"
        case 418:
            return "I'm a teapot"
        case 500 | 501 | 502: # Pipe | means OR
            return "Server error"
        case _: # Underscore _ is the wildcard
            return "Something's wrong with the internet"

print(http_error(404))
print(http_error(501))
print(http_error(999))
