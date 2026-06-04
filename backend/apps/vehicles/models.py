from django.db import models
import uuid

class Vehicle(models.Model):
    TYPES = [('car','Car'),('bus','Bus'),('truck','Truck'),('motorcycle','Motorcycle'),('taxi','Taxi'),('minibus','Minibus'),('other','Other')]
    STATUS = [('active','Active'),('suspended','Suspended'),('stolen','Reported Stolen'),('deregistered','Deregistered')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    registration_number = models.CharField(max_length=20, unique=True)
    vehicle_type = models.CharField(max_length=20, choices=TYPES)
    make = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    year = models.IntegerField()
    color = models.CharField(max_length=50)
    chassis_number = models.CharField(max_length=100, unique=True)
    engine_number = models.CharField(max_length=100)
    owner_name = models.CharField(max_length=200)
    owner_contact = models.CharField(max_length=50)
    owner_address = models.TextField()
    insurance_company = models.CharField(max_length=200, blank=True)
    insurance_policy = models.CharField(max_length=100, blank=True)
    insurance_expiry = models.DateField(null=True, blank=True)
    inspection_date = models.DateField(null=True, blank=True)
    inspection_expiry = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=STATUS, default='active')
    photo = models.ImageField(upload_to='vehicles/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'vehicles'
        ordering = ['-created_at']
