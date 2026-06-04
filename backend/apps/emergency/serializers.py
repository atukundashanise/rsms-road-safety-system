from rest_framework import serializers
from .models import EmergencyResponse

class EmergencyResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmergencyResponse
        fields = '__all__'
        read_only_fields = ['id','response_id','created_at','updated_at']
