"""
Run: python manage.py shell < seed_data.py
Creates sample data for development.
"""
import os, django, random
from datetime import date, timedelta, time
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.users.models import User
from apps.drivers.models import Driver
from apps.vehicles.models import Vehicle
from apps.accidents.models import Accident
from apps.violations.models import Violation
from apps.hazards.models import Hazard

# Admin user
if not User.objects.filter(email='admin@rsms.ug').exists():
    User.objects.create_superuser('admin@rsms.ug', 'Admin@1234', first_name='System', last_name='Administrator')
    print('Admin created: admin@rsms.ug / Admin@1234')

# Police officer
if not User.objects.filter(email='police@rsms.ug').exists():
    User.objects.create_user('police@rsms.ug', 'Police@1234', first_name='John', last_name='Mugisha', role='police')
    print('Police created: police@rsms.ug / Police@1234')

# Driver user
if not User.objects.filter(email='driver@rsms.ug').exists():
    User.objects.create_user('driver@rsms.ug', 'Driver@1234', first_name='Sarah', last_name='Nakato', role='driver')
    print('Driver created: driver@rsms.ug / Driver@1234')

print('Seed data loaded successfully.')
