from rest_framework import serializers
from .models import Campaign, CampaignMaterial

class CampaignMaterialSerializer(serializers.ModelSerializer):
    class Meta:
        model = CampaignMaterial
        fields = '__all__'

class CampaignSerializer(serializers.ModelSerializer):
    materials = CampaignMaterialSerializer(many=True, read_only=True)
    class Meta:
        model = Campaign
        fields = '__all__'
        read_only_fields = ['id','created_at']
