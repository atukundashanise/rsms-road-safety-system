from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmergencyResponseViewSet
router = DefaultRouter()
router.register('', EmergencyResponseViewSet)
urlpatterns = [path('', include(router.urls))]
