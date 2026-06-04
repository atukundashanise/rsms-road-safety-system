from django.db import models
from django.conf import settings
import uuid

class Campaign(models.Model):
    STATUS = [('draft','Draft'),('active','Active'),('completed','Completed'),('cancelled','Cancelled')]
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS, default='draft')
    start_date = models.DateField()
    end_date = models.DateField()
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    target_audience = models.CharField(max_length=200, blank=True)
    views_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'campaigns'
        ordering = ['-created_at']

class CampaignMaterial(models.Model):
    TYPES = [('video','Video'),('poster','Poster'),('document','Document'),('image','Image')]
    campaign = models.ForeignKey(Campaign, on_delete=models.CASCADE, related_name='materials')
    title = models.CharField(max_length=255)
    material_type = models.CharField(max_length=20, choices=TYPES)
    file = models.FileField(upload_to='campaigns/')
    uploaded_at = models.DateTimeField(auto_now_add=True)
    class Meta:
        db_table = 'campaign_materials'
