import logging

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated

from apps.user.serializers import get_tokens_for_user
from .serializers import AdminLoginSerializer, AdminProfileSerializer

logger = logging.getLogger("apps.admin_auth")


# ─── Custom permission: admin/sub_admin role only ─────────────────────────────

class IsAdminRole(IsAuthenticated):
    """
    Extends IsAuthenticated to also check that the user has an admin role.
    Used on endpoints that should only be reachable by admin panel users.
    """
    ADMIN_ROLES = {"admin", "sub_admin"}

    def has_permission(self, request, view):
        if not super().has_permission(request, view):
            return False
        return request.user.is_staff and request.user.role in self.ADMIN_ROLES


# ─── 1. Admin Login ───────────────────────────────────────────────────────────

class AdminLoginView(APIView):
    """
    POST /api/admin/auth/login/

    Accepts { "username": "...", "password": "..." }.
    Only users with is_staff=True AND role in [admin, sub_admin] can log in.
    Returns JWT access + refresh tokens plus the admin profile.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        ip       = request.META.get("REMOTE_ADDR", "unknown")
        username = request.data.get("username", "")
        logger.info("ADMIN LOGIN attempt | username=%s | ip=%s", username, ip)

        serializer = AdminLoginSerializer(data=request.data)

        if not serializer.is_valid():
            logger.warning(
                "ADMIN LOGIN failed | username=%s | ip=%s | errors=%s",
                username, ip, serializer.errors
            )
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user = serializer.validated_data["user"]
        logger.info(
            "ADMIN LOGIN success | user_id=%s | username=%s | role=%s | ip=%s",
            user.id, user.username, user.role, ip
        )

        tokens = get_tokens_for_user(user)
        return Response(
            {
                "message": "Admin login successful.",
                **tokens,
                "admin": AdminProfileSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )


# ─── 2. Admin Logout ──────────────────────────────────────────────────────────

class AdminLogoutView(APIView):
    """
    POST /api/admin/auth/logout/

    Client-side logout: server returns 200 OK.
    The React admin panel must delete both tokens from its storage.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        logger.info(
            "ADMIN LOGOUT | user_id=%s | username=%s | ip=%s",
            request.user.id, request.user.username,
            request.META.get("REMOTE_ADDR", "unknown")
        )
        return Response(
            {"message": "Logged out successfully. Please clear your tokens."},
            status=status.HTTP_200_OK,
        )


# ─── 3. Admin Me ──────────────────────────────────────────────────────────────

class AdminMeView(APIView):
    """
    GET /api/admin/auth/me/

    Returns the currently authenticated admin's profile.
    Requires: Authorization: Bearer <access_token>
    Restricted to admin and sub_admin roles only.
    """
    permission_classes = [IsAdminRole]

    def get(self, request):
        logger.debug(
            "ADMIN ME | user_id=%s | username=%s | ip=%s",
            request.user.id, request.user.username,
            request.META.get("REMOTE_ADDR", "unknown")
        )
        return Response(
            {"admin": AdminProfileSerializer(request.user).data},
            status=status.HTTP_200_OK,
        )
