from rest_framework.permissions import BasePermission
from django.contrib.auth import get_user_model
User = get_user_model()

class IsAdminUser(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == User.ADMIN

class IsPoliceUser(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in [User.POLICE, User.ADMIN]

class IsEmergencyUser(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role in [User.EMERGENCY, User.ADMIN]

class IsOwnerOrAdmin(BasePermission):
    def has_object_permission(self, request, view, obj):
        return request.user.role == User.ADMIN or obj == request.user
