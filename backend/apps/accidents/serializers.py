from rest_framework import serializers
from .models import Accident, AccidentImage, AccidentVehicle

class AccidentImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AccidentImage
        fields = '__all__'

class AccidentVehicleSerializer(serializers.ModelSerializer):
    class Meta:
        model = AccidentVehicle
        fields = '__all__'

class AccidentSerializer(serializers.ModelSerializer):
    images = AccidentImageSerializer(many=True, read_only=True)
    accident_vehicles = AccidentVehicleSerializer(many=True, read_only=True)
    reported_by_name = serializers.SerializerMethodField()
    class Meta:
        model = Accident
        fields = '__all__'
        read_only_fields = ['id','accident_id','created_at','updated_at']
    def get_reported_by_name(self, obj):
        return obj.reported_by.full_name if obj.reported_by else None

class AccidentListSerializer(serializers.ModelSerializer):
    reported_by_name = serializers.SerializerMethodField()
    class Meta:
        model = Accident
        fields = ['id','accident_id','date','time','location','severity','status','casualties','reported_by_name','created_at']
    def get_reported_by_name(self, obj):
        return obj.reported_by.full_name if obj.reported_by else None
