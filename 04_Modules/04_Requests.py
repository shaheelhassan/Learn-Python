# Python Modules - Requests
"""
Making HTTP requests to interact with web APIs.
(Requires 'requests' library: pip install requests)
"""
import requests

try:
    # Example: Getting public IP information
    response = requests.get("https://api.ipify.org?format=json", timeout=5)
    
    if response.status_code == 200:
        data = response.json()
        print(f"Your Public IP: {data['ip']}")
    else:
        print(f"Request failed with status: {response.status_code}")
except Exception as e:
    print(f"Connection Error: {e}")
