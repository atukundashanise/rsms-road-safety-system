from rest_framework import serializers
from .models import Violation

class ViolationSerializer(serializers.ModelSerializer):
    issued_by_name = serializers.SerializerMethodField()
    class Meta:
        model = Violation
        fields = '__all__'
        read_only_fields = ['id','violation_id','created_at','updated_at']
    def get_issued_by_name(self, obj):
        return obj.issued_by.full_name if obj.issued_by else None
