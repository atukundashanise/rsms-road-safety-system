from rest_framework import serializers
from .models import AuditLog
class AuditLogSerializer(serializers.ModelSerializer):
    user_email = serializers.SerializerMethodField()
    class Meta:
        model = AuditLog
        fields = '__all__'
    def get_user_email(self, obj):
        return obj.user.email if obj.user else None
