# Python Modules - Datetime
"""
Managing dates, times, and formatting using the 'datetime' module.
"""
from datetime import datetime, date, timedelta

# Current time
now = datetime.now()
print(f"Now: {now}")
print(f"Formatted: {now.strftime('%Y-%m-%d %H:%M:%S')}")

# Create specific date
birthday = date(2000, 1, 1)
print(f"Birthday: {birthday}")

# Time calculations
future = now + timedelta(days=5, hours=2)
print(f"Time in 5 days, 2 hours: {future}")

# Difference
diff = now - datetime(2025, 1, 1)
print(f"Days since start of 2025: {diff.days}")
