from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from .models import EmergencyResponse
from .serializers import EmergencyResponseSerializer

class EmergencyResponseViewSet(viewsets.ModelViewSet):
    queryset = EmergencyResponse.objects.all()
    serializer_class = EmergencyResponseSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ['status','response_type']
    search_fields = ['location','response_id','description']

    @action(detail=True, methods=['post'])
    def dispatch(self, request, pk=None):
        er = self.get_object()
        er.status = 'assigned'; er.dispatched_at = timezone.now()
        er.assigned_to = request.user; er.save()
        return Response({'status': 'dispatched'})

    @action(detail=True, methods=['post'])
    def arrive(self, request, pk=None):
        er = self.get_object()
        er.status = 'in_progress'; er.arrived_at = timezone.now(); er.save()
        return Response({'status': 'arrived'})

    @action(detail=True, methods=['post'])
    def complete(self, request, pk=None):
        er = self.get_object()
        er.status = 'completed'; er.completed_at = timezone.now(); er.save()
        return Response({'status': 'completed'})
