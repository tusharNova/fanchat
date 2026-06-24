import logging

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.views import TokenRefreshView  # re-exported for urls.py

from .serializers import (
    UserRegistrationSerializer,
    CreatorRegistrationSerializer,
    LoginSerializer,
    GoogleLoginSerializer,
    UserProfileSerializer,
    CreatorProfileSerializer,
    get_tokens_for_user,
)

logger = logging.getLogger("apps.user")


# ─── 1. Fan / User Registration ───────────────────────────────────────────────

class UserRegisterView(APIView):
    """
    POST /api/v1/auth/register/user/

    Register a new fan/user account.
    Returns JWT tokens on success.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        ip = request.META.get("REMOTE_ADDR", "unknown")
        logger.info("USER REGISTER attempt | ip=%s | data=%s", ip, {
            k: v for k, v in request.data.items() if k != "password"
        })

        serializer = UserRegistrationSerializer(data=request.data)

        if not serializer.is_valid():
            logger.warning(
                "USER REGISTER failed (validation) | ip=%s | errors=%s",
                ip, serializer.errors
            )
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user = serializer.save()
        logger.info(
            "USER REGISTER success | user_id=%s | username=%s | email=%s | ip=%s",
            user.id, user.username, user.email, ip
        )

        tokens = get_tokens_for_user(user)
        return Response(
            {
                "message": "Registration successful.",
                **tokens,
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_201_CREATED,
        )


# ─── 2. Creator Registration ──────────────────────────────────────────────────

class CreatorRegisterView(APIView):
    """
    POST /api/v1/auth/register/creator/

    Register a new creator account.
    Creates FanchatUser (role='creator') + CreatorProfile with social handles.
    Creator starts as unapproved — admin must approve before full access.
    Returns JWT tokens on success.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        ip = request.META.get("REMOTE_ADDR", "unknown")
        logger.info("CREATOR REGISTER attempt | ip=%s | username=%s | email=%s", ip,
                    request.data.get("username"), request.data.get("email"))

        serializer = CreatorRegistrationSerializer(data=request.data)

        if not serializer.is_valid():
            logger.warning(
                "CREATOR REGISTER failed (validation) | ip=%s | errors=%s",
                ip, serializer.errors
            )
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user, creator_profile = serializer.save()
        logger.info(
            "CREATOR REGISTER success | user_id=%s | username=%s | email=%s | "
            "instagram=%s | youtube=%s | ip=%s",
            user.id, user.username, user.email,
            creator_profile.instagram_id, creator_profile.youtube_channel_name, ip
        )

        tokens = get_tokens_for_user(user)
        return Response(
            {
                "message": "Creator registration successful. Your profile is pending admin approval.",
                **tokens,
                "user": UserProfileSerializer(user).data,
                "creator_profile": CreatorProfileSerializer(creator_profile).data,
            },
            status=status.HTTP_201_CREATED,
        )


# ─── 3. Login (email or username) ─────────────────────────────────────────────

class LoginView(APIView):
    """
    POST /api/v1/auth/login/

    Accepts { "login": "<email or username>", "password": "..." }.
    Returns JWT access + refresh tokens plus the user profile.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        ip    = request.META.get("REMOTE_ADDR", "unknown")
        login = request.data.get("login", "")
        logger.info("LOGIN attempt | login=%s | ip=%s", login, ip)

        serializer = LoginSerializer(data=request.data)

        if not serializer.is_valid():
            logger.warning(
                "LOGIN failed (validation) | login=%s | ip=%s | errors=%s",
                login, ip, serializer.errors
            )
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user = serializer.validated_data["user"]
        logger.info(
            "LOGIN success | user_id=%s | username=%s | role=%s | ip=%s",
            user.id, user.username, user.role, ip
        )

        tokens = get_tokens_for_user(user)
        return Response(
            {
                "message": "Login successful.",
                **tokens,
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )


# ─── 4. Google Login ──────────────────────────────────────────────────────────

class GoogleLoginView(APIView):
    """
    POST /api/v1/auth/login/google/

    Accepts { "id_token": "<Google ID token from client SDK>" }.
    Verifies the token with Google, finds or creates the user, returns JWT tokens.
    """
    permission_classes = [AllowAny]

    def post(self, request):
        ip = request.META.get("REMOTE_ADDR", "unknown")
        logger.info("GOOGLE LOGIN attempt | ip=%s", ip)

        serializer = GoogleLoginSerializer(data=request.data)

        if not serializer.is_valid():
            logger.warning(
                "GOOGLE LOGIN failed (token invalid) | ip=%s | errors=%s",
                ip, serializer.errors
            )
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user, is_new_user = serializer.get_or_create_user(serializer.validated_data)
        logger.info(
            "GOOGLE LOGIN success | user_id=%s | email=%s | is_new_user=%s | ip=%s",
            user.id, user.email, is_new_user, ip
        )

        tokens = get_tokens_for_user(user)
        return Response(
            {
                "message": "Google login successful.",
                **tokens,
                "is_new_user": is_new_user,
                "user": UserProfileSerializer(user).data,
            },
            status=status.HTTP_200_OK,
        )


# ─── 5. Logout ────────────────────────────────────────────────────────────────

class LogoutView(APIView):
    """
    POST /api/v1/auth/logout/

    Client-side logout: server returns 200 OK.
    The mobile app must delete both tokens from secure storage.
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        logger.info(
            "LOGOUT | user_id=%s | username=%s | ip=%s",
            request.user.id, request.user.username,
            request.META.get("REMOTE_ADDR", "unknown")
        )
        return Response(
            {"message": "Logged out successfully. Please clear your tokens."},
            status=status.HTTP_200_OK,
        )


# ─── 6. Me (current user profile) ────────────────────────────────────────────

class MeView(APIView):
    """
    GET /api/v1/auth/me/

    Returns the currently authenticated user's profile.
    Requires: Authorization: Bearer <access_token>
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        logger.debug(
            "ME | user_id=%s | username=%s | ip=%s",
            request.user.id, request.user.username,
            request.META.get("REMOTE_ADDR", "unknown")
        )
        return Response(
            {"user": UserProfileSerializer(request.user).data},
            status=status.HTTP_200_OK,
        )
