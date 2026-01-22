# How To - Read and Write Environment Variables
import os

# Set variable
os.environ['API_KEY'] = '12345_SECRET_KEY'

# Get variable
api_key = os.environ.get('API_KEY')
print(f"API KEY: {api_key}")

# Get with default value (if not exists)
db_url = os.environ.get('DATABASE_URL', 'localhost:5432')
print(f"DB URL (default): {db_url}")

# Check if exists
if 'USER' in os.environ:
    print(f"User: {os.environ['USER']}")
