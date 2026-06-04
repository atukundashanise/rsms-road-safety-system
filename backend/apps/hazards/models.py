from django.db import models
from django.conf import settings
import uuid

class Hazard(models.Model):
    TYPES = [('pothole','Pothole'),('fallen_tree','Fallen Tree'),('damaged_bridge','Damaged Bridge'),
             ('flood','Flooded Road'),('missing_sign','Missing Sign'),('construction','Road Construction'),('other','Other')]
    STATUS = [('open','Open'),('assigned','Assigned'),('in_progress','In Progress'),('resolved','Resolved')]
    PRIORITY = [('low','Low'),('medium','Medium'),('high','High'),('critical','Critical')]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    hazard_id = models.CharField(max_length=20, unique=True)
    reported_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    hazard_type = models.CharField(max_length=30, choices=TYPES)
    location = models.CharField(max_length=255)
    latitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    longitude = models.DecimalField(max_digits=10, decimal_places=7, null=True, blank=True)
    description = models.TextField()
    priority = models.CharField(max_length=10, choices=PRIORITY, default='medium')
    status = models.CharField(max_length=20, choices=STATUS, default='open')
    image = models.ImageField(upload_to='hazards/', blank=True, null=True)
    assigned_to = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='assigned_hazards')
    confirmed = models.IntegerField(default=1)
    not_there = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'hazards'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.hazard_id:
            count = Hazard.objects.count() + 1
            self.hazard_id = f'HAZ-{count:05d}'
        super().save(*args, **kwargs)
