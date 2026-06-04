from django.db import models
from django.conf import settings
import uuid

class Accident(models.Model):
    SEVERITY_CHOICES = [('minor','Minor'),('moderate','Moderate'),('serious','Serious'),('fatal','Fatal')]
    STATUS_CHOICES = [('pending','Pending'),('open','Open'),('investigating','Investigating'),('closed','Closed')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    accident_id = models.CharField(max_length=20, unique=True)
    reported_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='reported_accidents')
    verified_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='verified_accidents')
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=255)
    latitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    longitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    cause = models.CharField(max_length=255)
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES, default='minor')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    casualties = models.IntegerField(default=0)
    injuries = models.IntegerField(default=0)
    vehicles_involved = models.IntegerField(default=1)
    description = models.TextField()
    witness_name = models.CharField(max_length=200, blank=True)
    witness_contact = models.CharField(max_length=50, blank=True)
    police_report_number = models.CharField(max_length=50, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'accidents'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.accident_id:
            count = Accident.objects.count() + 1
            self.accident_id = f'ACC-{count:05d}'
        super().save(*args, **kwargs)

class AccidentImage(models.Model):
    accident = models.ForeignKey(Accident, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='accidents/')
    caption = models.CharField(max_length=200, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        db_table = 'accident_images'

class AccidentVehicle(models.Model):
    accident = models.ForeignKey(Accident, on_delete=models.CASCADE, related_name='accident_vehicles')
    plate_number = models.CharField(max_length=20)
    vehicle_type = models.CharField(max_length=50)
    driver_name = models.CharField(max_length=200)
    driver_license = models.CharField(max_length=50, blank=True)
    driver_contact = models.CharField(max_length=50, blank=True)
    class Meta:
        db_table = 'accident_vehicles'
