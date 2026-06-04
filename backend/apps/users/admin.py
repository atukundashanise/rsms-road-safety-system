from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ['email', 'first_name', 'last_name', 'role', 'is_active', 'date_joined']
    list_filter = ['role', 'is_active']
    search_fields = ['email', 'first_name', 'last_name']
    ordering = ['-date_joined']
    fieldsets = ((None, {'fields': ('email', 'password')}),
                 ('Personal', {'fields': ('first_name','last_name','phone','national_id','role','avatar','address','district')}),
                 ('Permissions', {'fields': ('is_active','is_staff','is_superuser','is_email_verified')}))
    add_fieldsets = ((None, {'fields': ('email','password1','password2','first_name','last_name','role')}),)
