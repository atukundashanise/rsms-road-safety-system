from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

schema_view = get_schema_view(
    openapi.Info(
        title="Road Safety Management System API",
        default_version='v1',
        description="Comprehensive API for Uganda Road Safety Management System",
        contact=openapi.Contact(email="api@roadsafety.ug"),
        license=openapi.License(name="MIT License"),
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)

urlpatterns = [
    path('admin/', admin.site.urls),
    # API v1
    path('api/v1/auth/', include('apps.users.urls')),
    path('api/v1/accidents/', include('apps.accidents.urls')),
    path('api/v1/violations/', include('apps.violations.urls')),
    path('api/v1/drivers/', include('apps.drivers.urls')),
    path('api/v1/vehicles/', include('apps.vehicles.urls')),
    path('api/v1/hazards/', include('apps.hazards.urls')),
    path('api/v1/emergency/', include('apps.emergency.urls')),
    path('api/v1/campaigns/', include('apps.campaigns.urls')),
    path('api/v1/reports/', include('apps.reports.urls')),
    path('api/v1/notifications/', include('apps.notifications.urls')),
    path('api/v1/payments/', include('apps.payments.urls')),
    path('api/v1/audit/', include('apps.audit_logs.urls')),
    # Swagger
    path('api/docs/', schema_view.with_ui('swagger', cache_timeout=0), name='schema-swagger-ui'),
    path('api/redoc/', schema_view.with_ui('redoc', cache_timeout=0), name='schema-redoc'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
