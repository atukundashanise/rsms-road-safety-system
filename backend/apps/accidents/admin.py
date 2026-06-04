from django.contrib import admin
from .models import Accident, AccidentImage, AccidentVehicle

class AccidentImageInline(admin.TabularInline):
    model = AccidentImage; extra = 0

class AccidentVehicleInline(admin.TabularInline):
    model = AccidentVehicle; extra = 0

@admin.register(Accident)
class AccidentAdmin(admin.ModelAdmin):
    list_display = ['accident_id','date','location','severity','status','casualties','reported_by']
    list_filter = ['severity','status','date']
    search_fields = ['accident_id','location','cause']
    inlines = [AccidentImageInline, AccidentVehicleInline]
