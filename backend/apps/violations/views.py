from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Sum, Count
from .models import Violation
from .serializers import ViolationSerializer

class ViolationViewSet(viewsets.ModelViewSet):
    queryset = Violation.objects.all()
    serializer_class = ViolationSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ['violation_type','status','date']
    search_fields = ['driver_name','driver_license','plate_number','violation_id']
    ordering_fields = ['date','fine_amount','created_at']

    def perform_create(self, serializer):
        serializer.save(issued_by=self.request.user)

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        by_type = list(Violation.objects.values('violation_type').annotate(count=Count('id'),total_fines=Sum('fine_amount')))
        by_status = list(Violation.objects.values('status').annotate(count=Count('id')))
        return Response({'by_type': by_type, 'by_status': by_status, 'total_fines': Violation.objects.aggregate(t=Sum('fine_amount'))['t'] or 0})
