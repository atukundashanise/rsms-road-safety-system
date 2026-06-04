from rest_framework import serializers
from .models import Driver

class DriverSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    class Meta:
        model = Driver
        fields = '__all__'
        read_only_fields = ['id','driver_id','created_at','updated_at']

class DriverListSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()
    class Meta:
        model = Driver
        fields = ['id','driver_id','full_name','license_number','license_category','license_expiry_date','status','phone']
