import logging

from django.db.models import Q
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated

from apps.user.models import CreatorProfile
from apps.user.serializers import get_tokens_for_user
from .serializers import (
    AdminLoginSerializer,
    AdminProfileSerializer,
    AdminKYCListSerializer,
    AdminKYCDetailSerializer,
    AdminKYCReviewSerializer,
)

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


# ─── 4. Admin KYC — List (Table) ─────────────────────────────────────────────

class AdminKYCListView(APIView):
    """
    GET /api/admin/auth/kyc/list/

    Returns all creators in a table-friendly format.
    Supports filters: ?search=, ?status=, ?from_date=, ?to_date=
    """
    permission_classes = [IsAdminRole]

    def get(self, request):
        logger.info(
            "ADMIN KYC LIST | admin=%s | params=%s",
            request.user.username, request.query_params.dict()
        )

        queryset = CreatorProfile.objects.select_related("user").all().order_by("-created_at")

        # ── Filter by search (name or username) ──
        search = request.query_params.get("search", "").strip()
        if search:
            queryset = queryset.filter(
                Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
                | Q(user__username__icontains=search)
            )

        # ── Filter by KYC status ──
        kyc_status = request.query_params.get("status", "").strip().lower()
        if kyc_status == "approved":
            queryset = queryset.filter(approved=True)
        elif kyc_status == "rejected":
            queryset = queryset.filter(rejected=True)
        elif kyc_status == "pending":
            queryset = queryset.filter(work_in_progress=True)
        elif kyc_status == "no_kyc":
            queryset = queryset.filter(no_kyc=True)

        # ── Filter by date range ──
        from_date = request.query_params.get("from_date")
        to_date = request.query_params.get("to_date")
        if from_date:
            queryset = queryset.filter(created_at__date__gte=from_date)
        if to_date:
            queryset = queryset.filter(created_at__date__lte=to_date)

        serializer = AdminKYCListSerializer(queryset, many=True)
        return Response(
            {"count": queryset.count(), "results": serializer.data},
            status=status.HTTP_200_OK,
        )


# ─── 5. Admin KYC — Detail ───────────────────────────────────────────────────

class AdminKYCDetailView(APIView):
    """
    GET /api/admin/auth/kyc/<id>/

    Returns full KYC details for a single creator profile.
    """
    permission_classes = [IsAdminRole]

    def get(self, request, pk):
        logger.info("ADMIN KYC DETAIL | admin=%s | creator_profile_id=%s", request.user.username, pk)

        try:
            creator = CreatorProfile.objects.select_related("user").get(pk=pk)
        except CreatorProfile.DoesNotExist:
            return Response(
                {"error": "Creator profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = AdminKYCDetailSerializer(creator)
        return Response(serializer.data, status=status.HTTP_200_OK)


# ─── 6. Admin KYC — Review (Approve / Reject) ────────────────────────────────

class AdminKYCReviewView(APIView):
    """
    PATCH /api/admin/auth/kyc/<id>/review/

    Accepts { "action": "approve" } or { "action": "reject", "rejection_reason": "..." }.
    Updates the creator's KYC status flags accordingly.
    """
    permission_classes = [IsAdminRole]

    def patch(self, request, pk):
        logger.info(
            "ADMIN KYC REVIEW | admin=%s | creator_profile_id=%s | data=%s",
            request.user.username, pk, request.data
        )

        try:
            creator = CreatorProfile.objects.select_related("user").get(pk=pk)
        except CreatorProfile.DoesNotExist:
            return Response(
                {"error": "Creator profile not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = AdminKYCReviewSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        action = serializer.validated_data["action"]

        if action == "approve":
            creator.approved = True
            creator.rejected = False
            creator.work_in_progress = False
            creator.no_kyc = False
            creator.rejection_reason = None
            creator.profile_status = "active"
            creator.save(update_fields=[
                "approved", "rejected", "work_in_progress",
                "no_kyc", "rejection_reason", "profile_status",
            ])
            logger.info("KYC APPROVED | creator_profile_id=%s | admin=%s", pk, request.user.username)
            return Response(
                {"message": "Creator KYC has been approved.", "id": creator.id, "kyc_status": "approved"},
                status=status.HTTP_200_OK,
            )

        else:  # reject
            creator.rejected = True
            creator.approved = False
            creator.work_in_progress = False
            creator.rejection_reason = serializer.validated_data["rejection_reason"]
            creator.save(update_fields=[
                "approved", "rejected", "work_in_progress", "rejection_reason",
            ])
            logger.info("KYC REJECTED | creator_profile_id=%s | admin=%s | reason=%s",
                        pk, request.user.username, creator.rejection_reason)
            return Response(
                {"message": "Creator KYC has been rejected.", "id": creator.id, "kyc_status": "rejected"},
                status=status.HTTP_200_OK,
            )
