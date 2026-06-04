from rest_framework import serializers
from .models import Hazard

class HazardSerializer(serializers.ModelSerializer):
    reported_by_name = serializers.SerializerMethodField()
    class Meta:
        model = Hazard
        fields = '__all__'
        read_only_fields = ['id','hazard_id','created_at','updated_at']
    def get_reported_by_name(self, obj):
        return obj.reported_by.full_name if obj.reported_by else None
