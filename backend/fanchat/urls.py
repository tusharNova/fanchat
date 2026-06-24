from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # Django built-in admin UI (session-based, for superusers)
    path("admin/", admin.site.urls),

    # Mobile App API
    path("api/v1/auth/", include("apps.user.urls", namespace="user_auth")),

    # Admin Panel React API
    path("api/admin/auth/", include("apps.admin_auth.urls", namespace="admin_auth")),

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
