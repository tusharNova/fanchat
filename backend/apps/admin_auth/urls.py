from django.urls import path
from .views import (
    AdminLoginView,
    AdminLogoutView,
    AdminMeView,
    AdminKYCListView,
    AdminKYCDetailView,
    AdminKYCReviewView,
)

app_name = "admin_auth"

urlpatterns = [
    path("login/",  AdminLoginView.as_view(),  name="admin-login"),
    path("logout/", AdminLogoutView.as_view(), name="admin-logout"),
    path("me/",     AdminMeView.as_view(),     name="admin-me"),

    # ── KYC Management ────────────────────────────────────────────────────────
    path("kyc/list/",            AdminKYCListView.as_view(),   name="admin-kyc-list"),
    path("kyc/<int:pk>/",        AdminKYCDetailView.as_view(), name="admin-kyc-detail"),
    path("kyc/<int:pk>/review/", AdminKYCReviewView.as_view(), name="admin-kyc-review"),
]
