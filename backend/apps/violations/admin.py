from django.contrib import admin
from .models import Violation

@admin.register(Violation)
class ViolationAdmin(admin.ModelAdmin):
    list_display = ['violation_id','driver_name','plate_number','violation_type','fine_amount','status','date']
    list_filter = ['violation_type','status']
    search_fields = ['violation_id','driver_name','plate_number','driver_license']
