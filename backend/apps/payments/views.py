from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone
from .models import Payment
from .serializers import PaymentSerializer

class PaymentViewSet(viewsets.ModelViewSet):
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]
    filterset_fields = ['status','payment_method']
    search_fields = ['payment_reference','transaction_id']

    def perform_create(self, serializer):
        serializer.save(payer=self.request.user)

    @action(detail=True, methods=['post'])
    def confirm(self, request, pk=None):
        payment = self.get_object()
        payment.status = 'completed'
        payment.paid_at = timezone.now()
        payment.transaction_id = request.data.get('transaction_id', '')
        payment.save()
        if payment.violation:
            payment.violation.status = 'paid'
            payment.violation.save()
        return Response({'status': 'Payment confirmed', 'reference': payment.payment_reference})
