from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Count, Sum
from django.utils import timezone
import datetime

class ReportSummaryView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        from apps.accidents.models import Accident
        from apps.violations.models import Violation
        from apps.hazards.models import Hazard
        from apps.payments.models import Payment
        now = timezone.now()
        monthly_accidents = []
        for i in range(12):
            d = (now - datetime.timedelta(days=30*i)).date()
            c = Accident.objects.filter(date__year=d.year, date__month=d.month).count()
            monthly_accidents.append({'month': d.strftime('%b %Y'), 'count': c})
        return Response({
            'monthly_accidents': list(reversed(monthly_accidents)),
            'accidents_by_severity': list(Accident.objects.values('severity').annotate(count=Count('id'))),
            'violations_by_type': list(Violation.objects.values('violation_type').annotate(count=Count('id'))),
            'hazards_by_type': list(Hazard.objects.values('hazard_type').annotate(count=Count('id'))),
            'revenue': Payment.objects.filter(status='completed').aggregate(t=Sum('amount'))['t'] or 0,
        })
