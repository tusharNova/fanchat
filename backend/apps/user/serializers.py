from django.contrib.auth import authenticate, get_user_model
from django.conf import settings
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from .models import CreatorProfile

User = get_user_model()


# ─── Helpers ──────────────────────────────────────────────────────────────────

def get_tokens_for_user(user):
    """Return a dict with access and refresh JWT tokens for the given user."""
    refresh = RefreshToken.for_user(user)
    return {
        "refresh_token": str(refresh),
        "access_token": str(refresh.access_token),
    }


# ─── User Profile (read-only, returned inside responses) ─────────────────────

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "mobile_number",
            "role",
            "dob",
            "gender",
            "about_me",
            "profile_image",
            "country",
            "language",
            "is_online",
            "profile_status",
            "vip",
            "available_coins",
            "created_at",
        ]
        read_only_fields = fields


class CreatorProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = CreatorProfile
        fields = [
            "id",
            "instagram_id",
            "instagram_name",
            "youtube_channel_name",
            "about_me",
            "country",
            "language",
            "profile_status",
            "approved",
        ]
        read_only_fields = fields


# ─── 1. User (Fan) Registration ───────────────────────────────────────────────

class UserRegistrationSerializer(serializers.Serializer):
    username        = serializers.CharField(max_length=150)
    email           = serializers.EmailField()
    password        = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    first_name      = serializers.CharField(max_length=100, required=False, allow_blank=True)
    last_name       = serializers.CharField(max_length=100, required=False, allow_blank=True)
    dob             = serializers.DateField(required=False, allow_null=True)
    mobile_number   = serializers.CharField(max_length=15, required=False, allow_blank=True)
    gender          = serializers.ChoiceField(
        choices=["male", "female", "other"],
        required=False,
        allow_null=True,
    )

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError("This username is already taken.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return value

    def validate(self, attrs):
        if attrs["password"] != attrs.pop("password_confirm"):
            raise serializers.ValidationError({"password_confirm": "Passwords do not match."})
        return attrs

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=validated_data.get("first_name", ""),
            last_name=validated_data.get("last_name", ""),
            dob=validated_data.get("dob"),
            mobile_number=validated_data.get("mobile_number", ""),
            gender=validated_data.get("gender"),
            role="user",
            is_registered=True,
        )
        return user


# ─── 2. Creator Registration ──────────────────────────────────────────────────

class CreatorRegistrationSerializer(serializers.Serializer):
    # ── Basic user fields ──
    username         = serializers.CharField(max_length=150)
    email            = serializers.EmailField()
    password         = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)
    first_name       = serializers.CharField(max_length=100, required=False, allow_blank=True)
    last_name        = serializers.CharField(max_length=100, required=False, allow_blank=True)
    dob              = serializers.DateField(required=False, allow_null=True)
    mobile_number    = serializers.CharField(max_length=15, required=False, allow_blank=True)
    gender           = serializers.ChoiceField(
        choices=["male", "female", "other"],
        required=False,
        allow_null=True,
    )
    # ── Creator-specific fields ──
    about_me             = serializers.CharField(required=False, allow_blank=True)
    country              = serializers.CharField(max_length=150, required=False, allow_blank=True)
    language             = serializers.CharField(max_length=50, required=False, allow_blank=True)
    instagram_id         = serializers.CharField(max_length=150, required=False, allow_blank=True)
    instagram_name       = serializers.CharField(max_length=150, required=False, allow_blank=True)
    youtube_channel_name = serializers.CharField(max_length=150, required=False, allow_blank=True)

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError("This username is already taken.")
        return value

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return value

    def validate(self, attrs):
        if attrs["password"] != attrs.pop("password_confirm"):
            raise serializers.ValidationError({"password_confirm": "Passwords do not match."})
        return attrs

    def create(self, validated_data):
        # Pop creator-specific fields before creating the user
        about_me             = validated_data.pop("about_me", "")
        country              = validated_data.pop("country", "")
        language             = validated_data.pop("language", "")
        instagram_id         = validated_data.pop("instagram_id", "")
        instagram_name       = validated_data.pop("instagram_name", "")
        youtube_channel_name = validated_data.pop("youtube_channel_name", "")

        # Create the base FanchatUser
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"],
            first_name=validated_data.get("first_name", ""),
            last_name=validated_data.get("last_name", ""),
            dob=validated_data.get("dob"),
            mobile_number=validated_data.get("mobile_number", ""),
            gender=validated_data.get("gender"),
            role="creator",
            is_registered=True,
        )

        # Create the linked CreatorProfile
        creator_profile = CreatorProfile.objects.create(
            user=user,
            first_name=user.first_name,
            last_name=user.last_name,
            dob=user.dob,
            gender=user.gender or "other",
            about_me=about_me,
            country=country,
            language=language,
            mobile_number=user.mobile_number,
            instagram_id=instagram_id,
            instagram_name=instagram_name,
            youtube_channel_name=youtube_channel_name,
            approved=False,
            profile_status="inactive",
        )

        return user, creator_profile


# ─── 3. Login (email OR username) ─────────────────────────────────────────────

class LoginSerializer(serializers.Serializer):
    login    = serializers.CharField(help_text="Your email address or username")
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        login_value = attrs.get("login", "").strip()
        password    = attrs.get("password")

        # Detect whether the user supplied an email or a username
        if "@" in login_value:
            try:
                user_obj = User.objects.get(email__iexact=login_value)
                username = user_obj.username
            except User.DoesNotExist:
                raise serializers.ValidationError("No account found with that email address.")
        else:
            username = login_value

        user = authenticate(username=username, password=password)

        if user is None:
            raise serializers.ValidationError("Invalid credentials. Please try again.")
        if not user.is_active:
            raise serializers.ValidationError("Your account has been deactivated.")
        if user.is_blocked:
            raise serializers.ValidationError("Your account has been blocked. Contact support.")

        attrs["user"] = user
        return attrs


# ─── 4. Google Login ──────────────────────────────────────────────────────────

class GoogleLoginSerializer(serializers.Serializer):
    id_token = serializers.CharField(
        help_text="Google ID token obtained from the Google Sign-In SDK on the client."
    )

    def validate(self, attrs):
        # Lazy import so Django starts up even before google-auth's
        # transport dependency (requests) is installed
        from google.oauth2 import id_token as google_id_token
        from google.auth.transport import requests as google_requests

        token = attrs.get("id_token")

        try:
            google_client_id = settings.GOOGLE_CLIENT_ID
            id_info = google_id_token.verify_oauth2_token(
                token,
                google_requests.Request(),
                google_client_id,
            )
        except ValueError as exc:
            raise serializers.ValidationError(f"Invalid Google token: {exc}")

        email      = id_info.get("email", "").lower()
        given_name = id_info.get("given_name", "")
        family_name = id_info.get("family_name", "")

        if not email:
            raise serializers.ValidationError("Google account has no email address.")

        attrs["email"]       = email
        attrs["first_name"]  = given_name
        attrs["last_name"]   = family_name
        return attrs

    def get_or_create_user(self, validated_data):
        email      = validated_data["email"]
        first_name = validated_data.get("first_name", "")
        last_name  = validated_data.get("last_name", "")

        try:
            user = User.objects.get(email__iexact=email)
            is_new = False
        except User.DoesNotExist:
            # Build a unique username from the email prefix
            base_username = email.split("@")[0]
            username = base_username
            counter  = 1
            while User.objects.filter(username=username).exists():
                username = f"{base_username}{counter}"
                counter += 1

            user = User.objects.create_user(
                username=username,
                email=email,
                password=None,               # no password for Google users
                first_name=first_name,
                last_name=last_name,
                role="user",
                is_registered=True,
            )
            is_new = True

        return user, is_new
