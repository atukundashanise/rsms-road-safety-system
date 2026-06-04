from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import HazardViewSet
router = DefaultRouter()
router.register('', HazardViewSet)
urlpatterns = [path('', include(router.urls))]
