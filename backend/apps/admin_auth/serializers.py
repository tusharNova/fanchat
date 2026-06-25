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


# ─── Admin KYC Serializers ────────────────────────────────────────────────────

class AdminKYCListSerializer(serializers.ModelSerializer):
    """Serializer for the KYC list/table view — one row per creator."""
    creator_name = serializers.SerializerMethodField()
    username = serializers.CharField(source="user.username", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)
    kyc_status = serializers.SerializerMethodField()

    class Meta:
        from apps.user.models import CreatorProfile
        model = CreatorProfile
        fields = [
            "id",
            "creator_name",
            "username",
            "email",
            "mobile_number",
            "profile_image",
            "kyc_status",
            "created_at",
        ]
        read_only_fields = fields

    def get_creator_name(self, obj):
        name = f"{obj.first_name or ''} {obj.last_name or ''}".strip()
        return name if name else obj.user.username

    def get_kyc_status(self, obj):
        if obj.approved:
            return "approved"
        if obj.rejected:
            return "rejected"
        if obj.work_in_progress:
            return "pending"
        return "no_kyc"


class AdminKYCDetailSerializer(serializers.ModelSerializer):
    """Full KYC detail view for a single creator — shown when admin clicks 'View Details'."""
    creator_info = serializers.SerializerMethodField()
    bank_details = serializers.SerializerMethodField()
    kyc_details = serializers.SerializerMethodField()
    stats = serializers.SerializerMethodField()

    class Meta:
        from apps.user.models import CreatorProfile
        model = CreatorProfile
        fields = ["id", "creator_info", "bank_details", "kyc_details", "stats"]
        read_only_fields = fields

    def get_creator_info(self, obj):
        return {
            "first_name": obj.first_name,
            "last_name": obj.last_name,
            "username": obj.user.username,
            "email": obj.user.email,
            "mobile_number": obj.mobile_number,
            "gender": obj.gender,
            "dob": str(obj.dob) if obj.dob else None,
            "country": obj.country,
            "language": obj.language,
            "profile_image": obj.profile_image.url if obj.profile_image else None,
            "about_me": obj.about_me,
        }

    def get_bank_details(self, obj):
        return {
            "account_holder_name": obj.account_holder_name,
            "bank_account_number": obj.bank_account_number,
            "ifsc_code": obj.ifsc_code,
        }

    def get_kyc_details(self, obj):
        kyc_status = "no_kyc"
        if obj.approved:
            kyc_status = "approved"
        elif obj.rejected:
            kyc_status = "rejected"
        elif obj.work_in_progress:
            kyc_status = "pending"

        return {
            "qr_scanner_image": obj.qr_scanner_image.url if obj.qr_scanner_image else None,
            "kyc_status": kyc_status,
            "approved": obj.approved,
            "rejected": obj.rejected,
            "work_in_progress": obj.work_in_progress,
            "no_kyc": obj.no_kyc,
            "rejection_reason": obj.rejection_reason,
        }

    def get_stats(self, obj):
        return {
            "total_connections": obj.total_connections,
            "available_coins": str(obj.available_coins),
            "avg_rating": str(obj.avg_rating) if obj.avg_rating else None,
            "created_at": obj.created_at.isoformat() if obj.created_at else None,
        }


class AdminKYCReviewSerializer(serializers.Serializer):
    """Validates the approve/reject action from the admin."""
    action = serializers.ChoiceField(choices=["approve", "reject"])
    rejection_reason = serializers.CharField(required=False, allow_blank=True, default="")

    def validate(self, attrs):
        if attrs["action"] == "reject" and not attrs.get("rejection_reason", "").strip():
            raise serializers.ValidationError(
                {"rejection_reason": "Rejection reason is required when rejecting KYC."}
            )
        return attrs
