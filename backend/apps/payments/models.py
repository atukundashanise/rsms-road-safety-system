from django.db import models
from django.conf import settings
import uuid

class Payment(models.Model):
    METHODS = [('mobile_money','Mobile Money'),('visa','Visa'),('mastercard','Mastercard'),('paypal','PayPal'),('cash','Cash')]
    STATUS = [('pending','Pending'),('completed','Completed'),('failed','Failed'),('refunded','Refunded')]
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    payment_reference = models.CharField(max_length=50, unique=True)
    payer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True)
    violation = models.ForeignKey('violations.Violation', on_delete=models.SET_NULL, null=True, blank=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=20, choices=METHODS)
    status = models.CharField(max_length=20, choices=STATUS, default='pending')
    transaction_id = models.CharField(max_length=100, blank=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'payments'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.payment_reference:
            import random, string
            self.payment_reference = 'PAY-' + ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
        super().save(*args, **kwargs)
