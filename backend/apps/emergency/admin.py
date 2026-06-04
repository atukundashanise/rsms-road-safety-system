from django.contrib import admin
from .models import EmergencyResponse

@admin.register(EmergencyResponse)
class EmergencyAdmin(admin.ModelAdmin):
    list_display = ['response_id','response_type','location','status','assigned_to','created_at']
    list_filter = ['response_type','status']
    search_fields = ['response_id','location']
