from django.contrib import admin
from .models import *
@admin.register(FanchatUser)
class FanchatUserAdmin(admin.ModelAdmin):
    list_display = ('username', 'email', 'first_name', 'last_name', 'role', 'is_active', 'is_online', 'vip', 'created_at')
    list_filter = ('role', 'is_active', 'is_online', 'is_blocked', 'vip', 'profile_status')
    search_fields = ('username', 'email', 'mobile_number', 'first_name', 'last_name')
    ordering = ('-created_at',)
    
    fieldsets = (
        (None, {'fields': ('username', 'password')}),
        ('Personal Info', {
            'fields': ('first_name', 'last_name', 'email', 'mobile_number', 'dob', 'gender', 'country', 'language', 'about_me', 'profile_image')
        }),
        ('Fanchat Roles & Status', {
            'fields': ('role', 'profile_status', 'is_online', 'is_blocked', 'vip', 'vip_expires_at', 'available_coins', 'total_connections', 'busy', 'dnd_enabled')
        }),
        ('Permissions', {
            'fields': ('is_active', 'is_staff', 'is_superuser', 'groups', 'user_permissions'),
            'classes': ('collapse',),
        }),
        ('Important Dates', {
            'fields': ('last_login', 'last_seen_at')
        }),
    )
    readonly_fields = ('last_login', 'last_seen_at')

@admin.register(CreatorProfile)
class CreatorProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'get_full_name', 'profile_status', 'approved', 'available_coins', 'total_connections', 'avg_rating')
    list_filter = ('profile_status', 'approved', 'rejected', 'work_in_progress', 'no_kyc', 'is_online', 'vip', 'gifting_enabled')
    search_fields = ('user__username', 'user__email', 'first_name', 'last_name', 'mobile_number', 'account_holder_name')
    ordering = ('-created_at',)
    
    fieldsets = (
        (None, {
            'fields': ('user', 'profile_status', 'is_online', 'last_access', 'is_blocked')
        }),
        ('Personal Info', {
            'fields': ('first_name', 'last_name', 'email', 'mobile_number', 'dob', 'gender', 'country', 'language', 'about_me', 'profile_image')
        }),
        ('KYC & Banking', {
            'fields': ('approved', 'rejected', 'work_in_progress', 'no_kyc', 'account_holder_name', 'bank_account_number', 'ifsc_code', 'qr_scanner_image', 'rejection_reason')
        }),
        ('Stats & Features', {
            'fields': ('available_coins', 'total_connections', 'rating_count', 'avg_rating', 'vip', 'vip_expires_at', 'allow_random_audio_call', 'allow_random_video_call', 'gifting_enabled')
        }),
    )
    readonly_fields = ('last_access',)
    
    def get_full_name(self, obj):
        name = f"{obj.first_name or ''} {obj.last_name or ''}".strip()
        return name if name else obj.user.username
    get_full_name.short_description = 'Name'
