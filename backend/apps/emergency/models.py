from django.db import models
from django.conf import settings
import uuid

class EmergencyResponse(models.Model):
    STATUS = [('pending','Pending'),('assigned','Assigned'),('in_progress','In Progress'),('completed','Completed'),('cancelled','Cancelled')]
    TYPES = [('ambulance','Ambulance'),('fire','Fire Brigade'),('police','Police'),('rescue','Rescue Team')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    response_id = models.CharField(max_length=20, unique=True)
    accident = models.ForeignKey('accidents.Accident', on_delete=models.SET_NULL, null=True, blank=True)
    response_type = models.CharField(max_length=20, choices=TYPES)
    location = models.CharField(max_length=255)
    latitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    longitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS, default='pending')
    assigned_to = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True)
    dispatched_at = models.DateTimeField(null=True, blank=True)
    arrived_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'emergency_responses'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.response_id:
            count = EmergencyResponse.objects.count() + 1
            self.response_id = f'EMR-{count:05d}'
        super().save(*args, **kwargs)
