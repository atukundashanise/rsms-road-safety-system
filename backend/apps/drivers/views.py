from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils import timezone
from .models import Driver
from .serializers import DriverSerializer, DriverListSerializer

class DriverViewSet(viewsets.ModelViewSet):
    queryset = Driver.objects.all()
    permission_classes = [IsAuthenticated]
    filterset_fields = ['status','license_category','district']
    search_fields = ['first_name','last_name','national_id','license_number','driver_id']
    ordering_fields = ['created_at','license_expiry_date']

    def get_serializer_class(self):
        return DriverListSerializer if self.action == 'list' else DriverSerializer

    @action(detail=False, methods=['get'])
    def expiring_soon(self, request):
        from datetime import timedelta
        cutoff = timezone.now().date() + timedelta(days=30)
        drivers = Driver.objects.filter(license_expiry_date__lte=cutoff, status='active')
        return Response(DriverListSerializer(drivers, many=True).data)
