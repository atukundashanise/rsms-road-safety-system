from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Accident, AccidentImage
from .serializers import AccidentSerializer, AccidentListSerializer, AccidentImageSerializer
import django_filters

class AccidentFilter(django_filters.FilterSet):
    date_from = django_filters.DateFilter(field_name='date', lookup_expr='gte')
    date_to = django_filters.DateFilter(field_name='date', lookup_expr='lte')
    class Meta:
        model = Accident
        fields = ['severity','status','date_from','date_to']

class AccidentViewSet(viewsets.ModelViewSet):
    queryset = Accident.objects.all()
    permission_classes = [IsAuthenticated]
    filterset_class = AccidentFilter
    search_fields = ['location','cause','accident_id','description']
    ordering_fields = ['date','created_at','severity']

    def get_serializer_class(self):
        if self.action == 'list':
            return AccidentListSerializer
        return AccidentSerializer

    def perform_create(self, serializer):
        serializer.save(reported_by=self.request.user)

    @action(detail=True, methods=['post'])
    def verify(self, request, pk=None):
        accident = self.get_object()
        accident.status = 'open'
        accident.verified_by = request.user
        accident.save()
        return Response({'status': 'verified'})

    @action(detail=True, methods=['post'])
    def close(self, request, pk=None):
        accident = self.get_object()
        accident.status = 'closed'
        accident.save()
        return Response({'status': 'closed'})

    @action(detail=True, methods=['post'])
    def upload_image(self, request, pk=None):
        accident = self.get_object()
        serializer = AccidentImageSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(accident=accident)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        from django.db.models import Count
        from django.utils import timezone
        import datetime
        monthly = []
        for i in range(6):
            d = timezone.now().date().replace(day=1) - datetime.timedelta(days=30*i)
            count = Accident.objects.filter(date__year=d.year, date__month=d.month).count()
            monthly.append({'month': d.strftime('%b %Y'), 'count': count})
        by_severity = list(Accident.objects.values('severity').annotate(count=Count('id')))
        by_cause = list(Accident.objects.values('cause').annotate(count=Count('id')).order_by('-count')[:10])
        return Response({'monthly': list(reversed(monthly)), 'by_severity': by_severity, 'by_cause': by_cause})
