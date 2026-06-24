from django.contrib.auth import authenticate, get_user_model
from rest_framework import serializers
from apps.user.serializers import UserProfileSerializer

User = get_user_model()

ADMIN_ROLES = {"admin", "sub_admin"}


# ─── Admin Login ──────────────────────────────────────────────────────────────

class AdminLoginSerializer(serializers.Serializer):
    """
    Validates admin credentials.

    Guards:
      - user.is_staff must be True
      - user.role must be 'admin' or 'sub_admin'

    Any regular user/creator who tries this endpoint gets rejected
    with a clear "You do not have admin access" error.
    """
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        username = attrs.get("username", "").strip()
        password = attrs.get("password")

        user = authenticate(username=username, password=password)

        if user is None:
            raise serializers.ValidationError(
                "Invalid credentials. Please check your username and password."
            )

        if not user.is_active:
            raise serializers.ValidationError("This account has been deactivated.")

        if not user.is_staff or user.role not in ADMIN_ROLES:
            raise serializers.ValidationError(
                "You do not have admin access."
            )

        attrs["user"] = user
        return attrs


# ─── Admin Profile (read-only, returned inside login/me responses) ────────────

class AdminProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "role",
            "is_staff",
            "is_superuser",
            "profile_image",
            "last_login",
            "created_at",
        ]
        read_only_fields = fields
