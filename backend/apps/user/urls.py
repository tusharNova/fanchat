from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    UserRegisterView,
    CreatorRegisterView,
    LoginView,
    GoogleLoginView,
    LogoutView,
    MeView,
)

app_name = "user_auth"

urlpatterns = [
    # ── Registration ──────────────────────────────────────────────────────────
    path("register/user/",    UserRegisterView.as_view(),    name="user-register"),
    path("register/creator/", CreatorRegisterView.as_view(), name="creator-register"),

    # ── Login ─────────────────────────────────────────────────────────────────
    path("login/",            LoginView.as_view(),           name="login"),
    path("login/google/",     GoogleLoginView.as_view(),     name="google-login"),

    # ── Token management ──────────────────────────────────────────────────────
    path("refresh/",          TokenRefreshView.as_view(),    name="token-refresh"),

    # ── Session ───────────────────────────────────────────────────────────────
    path("logout/",           LogoutView.as_view(),          name="logout"),
    path("me/",               MeView.as_view(),              name="me"),
]
