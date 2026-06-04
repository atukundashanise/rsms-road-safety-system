from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from apps.users.permissions import IsAdminUser
from .models import AuditLog
from .serializers import AuditLogSerializer

class AuditLogListView(generics.ListAPIView):
    queryset = AuditLog.objects.all()
    serializer_class = AuditLogSerializer
    permission_classes = [IsAdminUser]
    search_fields = ['action','user__email']
    ordering_fields = ['timestamp']
