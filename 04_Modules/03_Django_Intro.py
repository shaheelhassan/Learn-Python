# Django Tutorial - Conceptual Overview
"""
Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design.
"""

# 1. Install Django
# pip install django

# 2. Create Project
# django-admin startproject myworld

# 3. Create App
# python manage.py startapp members

# 4. Standard Project Structure:
"""
myworld/
    manage.py
    myworld/
        __init__.py
        settings.py
        urls.py
        asgi.py
        wsgi.py
    members/
        migrations/
        __init__.py
        admin.py
        apps.py
        models.py
        tests.py
        views.py
"""

# 5. Simple View (views.py)
"""
from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello world!")
"""

# 6. URL Mapping (urls.py)
"""
from django.urls import path
from . import views

urlpatterns = [
    path('members/', views.index, name='index'),
]
"""
