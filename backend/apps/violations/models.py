from django.db import models
from django.conf import settings
import uuid

class Violation(models.Model):
    TYPES = [('speeding','Speeding'),('reckless','Reckless Driving'),('drunk','Drunk Driving'),
             ('overloading','Overloading'),('parking','Dangerous Parking'),('no_license','Driving Without License'),
             ('phone','Using Phone While Driving'),('seatbelt','No Seatbelt'),('other','Other')]
    STATUS = [('issued','Issued'),('paid','Paid'),('appealed','Appealed'),('cancelled','Cancelled')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    violation_id = models.CharField(max_length=20, unique=True)
    issued_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='issued_violations')
    driver_name = models.CharField(max_length=200)
    driver_license = models.CharField(max_length=50)
    driver_contact = models.CharField(max_length=50, blank=True)
    plate_number = models.CharField(max_length=20)
    vehicle_type = models.CharField(max_length=50, blank=True)
    violation_type = models.CharField(max_length=30, choices=TYPES)
    location = models.CharField(max_length=255)
    latitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    longitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    date = models.DateField()
    time = models.TimeField()
    fine_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    status = models.CharField(max_length=20, choices=STATUS, default='issued')
    description = models.TextField(blank=True)
    evidence_photo = models.ImageField(upload_to='violations/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'violations'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.violation_id:
            count = Violation.objects.count() + 1
            self.violation_id = f'VIO-{count:05d}'
        super().save(*args, **kwargs)
