from django.db import models
from django.conf import settings
import uuid

class Notification(models.Model):
    TYPES = [('accident','Accident'),('violation','Violation'),('fine','Fine'),('license','License Expiry'),('emergency','Emergency'),('system','System')]
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    recipient = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='notifications')
    title = models.CharField(max_length=255)
    message = models.TextField()
    notification_type = models.CharField(max_length=20, choices=TYPES)
    is_read = models.BooleanField(default=False)
    link = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        db_table = 'notifications'
        ordering = ['-created_at']
