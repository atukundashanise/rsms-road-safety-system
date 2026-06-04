from django.contrib import admin
from .models import Driver

@admin.register(Driver)
class DriverAdmin(admin.ModelAdmin):
    list_display = ['driver_id','first_name','last_name','license_number','license_category','license_expiry_date','status']
    list_filter = ['status','license_category','district']
    search_fields = ['driver_id','first_name','last_name','license_number','national_id']
