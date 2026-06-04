from django.contrib import admin
from .models import Campaign, CampaignMaterial

class MaterialInline(admin.TabularInline):
    model = CampaignMaterial; extra = 0

@admin.register(Campaign)
class CampaignAdmin(admin.ModelAdmin):
    list_display = ['title','status','start_date','end_date','views_count']
    list_filter = ['status']
    inlines = [MaterialInline]
