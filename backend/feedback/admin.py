from django.contrib import admin
from .models import User,Feedback
from django.contrib.auth.admin import UserAdmin
# Register your models here.


class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ('email', 'fullname', 'role', 'is_verified', 'is_staff')
    ordering = ('email',)
    search_fields = ('email', 'fullname')

    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Personal Info', {'fields': ('fullname', 'phonenumber', 'role')}),
        ('Permissions', {'fields': ('is_active', 'is_staff', 'is_superuser', 'is_verified')}),
        ('Important dates', {'fields': ('last_login',)}),
    )

    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'fullname', 'phonenumber', 'role', 'password1', 'password2'),
        }),
    )
admin.site.register(User)
admin.site.register(Feedback)