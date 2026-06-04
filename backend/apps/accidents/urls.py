from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AccidentViewSet
router = DefaultRouter()
router.register('', AccidentViewSet)
urlpatterns = [path('', include(router.urls))]
