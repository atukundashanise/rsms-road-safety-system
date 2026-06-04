from django.contrib import admin
from .models import Hazard

@admin.register(Hazard)
class HazardAdmin(admin.ModelAdmin):
    list_display = ['hazard_id','hazard_type','location','priority','status','confirmed','not_there']
    list_filter = ['hazard_type','status','priority']
    search_fields = ['hazard_id','location']
