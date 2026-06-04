from django.db import models
from django.conf import settings
import uuid

class Driver(models.Model):
    LICENSE_CATEGORIES = [('A','A - Motorcycles'),('B','B - Light Vehicles'),('C','C - Heavy Vehicles'),('D','D - Buses'),('E','E - Special Vehicles')]
    STATUS = [('active','Active'),('suspended','Suspended'),('expired','Expired'),('revoked','Revoked')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    driver_id = models.CharField(max_length=20, unique=True)
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    national_id = models.CharField(max_length=50, unique=True)
    license_number = models.CharField(max_length=50, unique=True)
    license_category = models.CharField(max_length=2, choices=LICENSE_CATEGORIES)
    license_issue_date = models.DateField()
    license_expiry_date = models.DateField()
    date_of_birth = models.DateField()
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    address = models.TextField()
    district = models.CharField(max_length=100)
    blood_type = models.CharField(max_length=5, blank=True)
    photo = models.ImageField(upload_to='drivers/', blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS, default='active')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'drivers'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.driver_id:
            count = Driver.objects.count() + 1
            self.driver_id = f'DRV-{count:05d}'
        super().save(*args, **kwargs)

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"
