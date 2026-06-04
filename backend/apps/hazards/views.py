from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from .models import Hazard
from .serializers import HazardSerializer

class HazardViewSet(viewsets.ModelViewSet):
    queryset = Hazard.objects.all()
    serializer_class = HazardSerializer
    filterset_fields = ['hazard_type','status','priority']
    search_fields = ['location','description','hazard_id']
    ordering_fields = ['created_at','priority']

    def get_permissions(self):
        if self.action in ['list','retrieve','confirm','dismiss']:
            return [AllowAny()]
        return [IsAuthenticated()]

    def perform_create(self, serializer):
        user = self.request.user if self.request.user.is_authenticated else None
        serializer.save(reported_by=user)

    @action(detail=True, methods=['post'])
    def confirm(self, request, pk=None):
        h = self.get_object(); h.confirmed += 1; h.save()
        return Response({'confirmed': h.confirmed})

    @action(detail=True, methods=['post'])
    def dismiss(self, request, pk=None):
        h = self.get_object(); h.not_there += 1
        if h.not_there > 5 and h.not_there > h.confirmed:
            h.delete(); return Response({'status': 'removed'})
        h.save()
        return Response({'not_there': h.not_there})
