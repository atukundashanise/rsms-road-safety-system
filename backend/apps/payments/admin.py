from django.contrib import admin
from .models import Payment

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['payment_reference','amount','payment_method','status','paid_at']
    list_filter = ['status','payment_method']
    search_fields = ['payment_reference','transaction_id']
