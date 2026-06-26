from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.utils import timezone  
from decimal import Decimal

# Custom user manager
class FanchatUserManager(BaseUserManager):
    def create_user(self, username, email, password=None, mobile_number=None, role='user', **extra_fields):
        if not username:
            raise ValueError("The Username must be set")
        if not email:
            raise ValueError("The Email field must be set")
        if not role:
            raise ValueError("The Role must be set")

        email = self.normalize_email(email)
        user = self.model(
            username=username,
            email=email,
            mobile_number=mobile_number,
            role=role,
            **extra_fields
        )
        user.set_password(password)  # hash password
        user.save(using=self._db)
        return user

    def create_superuser(self, username, email, password=None, mobile_number=None, role='admin', **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)

        if extra_fields.get('is_staff') is not True:
            raise ValueError("Superuser must have is_staff=True.")
        if extra_fields.get('is_superuser') is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return self.create_user(username, email, password, mobile_number, role, **extra_fields)


# Custom user model
class FanchatUser(AbstractBaseUser, PermissionsMixin):
    username = models.CharField(max_length=150, unique=True)
    email = models.EmailField(unique=True)
    first_name = models.CharField(max_length=100, null=True, blank=True)
    last_name = models.CharField(max_length=100, null=True, blank=True)
    mobile_number = models.CharField(max_length=15, null=True, blank=True)

    # Password handled by AbstractBaseUser
    password = models.CharField(max_length=128)
    password_str = models.CharField(max_length=128, null=True, blank=True)

    # Extra fields
    personal_info = models.TextField(blank=True, null=True)
    device_token = models.TextField(blank=True, null=True)  # For push notifications (legacy)
    device_id = models.CharField(max_length=255, blank=True, null=True, db_index=True)
    fcm_token = models.TextField(blank=True, null=True)  # FCM token for Firebase push notifications
    role = models.CharField(max_length=50, choices=(
        ('admin', 'Admin'),
        ('creator', 'Creator'),
        ('user', 'User'),
        ('sub_admin', 'Sub Admin'),
    ), default='user')

    dob = models.DateField(null=True, blank=True)  # Date of Birth
    gender = models.CharField(max_length=20, choices=(
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
    ), null=True, blank=True)

    STATUS_CHOICES = (
        ('active', 'Active'),     
        ('inactive', 'Inactive')   
    )
    about_me = models.TextField(null=True, blank=True)
    profile_image = models.ImageField(upload_to='profile_images/', null=True, blank=True)
    scanner_image = models.ImageField(upload_to='scanner_images/', null=True, blank=True)
    bank_account_number = models.CharField(max_length=100, null=True, blank=True)
    account_holder_name = models.CharField(max_length=50, null=True, blank=True)
    country = models.CharField(max_length=150, null=True, blank=True)
    language = models.CharField(max_length=50, null=True, blank=True)
    ifsc_code = models.CharField(max_length=50, null=True, blank=True)
    total_connections = models.IntegerField(default=0)
    available_coins = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    profile_status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='inactive')
    created_at = models.DateTimeField(default=timezone.now)
    send_request = models.BooleanField(default=False)
    is_user = models.BooleanField(default=False)
    is_counsellor = models.BooleanField(default=False)  # kept for legacy compatibility if needed
    is_blocked = models.BooleanField(default=False)
    is_sub_admin = models.BooleanField(default=False)
    is_registered = models.BooleanField(default=False)
    rating_count = models.IntegerField(default=0)
    avg_rating = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    
    # Do Not Disturb (DND) Settings - Simple Toggle
    dnd_enabled = models.BooleanField(default=False, help_text="Enable/disable Do Not Disturb mode")
    dnd_updated_at = models.DateTimeField(auto_now=True, help_text="Last DND settings update")

    # Online/Offline Status
    is_online = models.BooleanField(default=True)
    manual_offline = models.BooleanField(
        default=False,
        help_text="Persisted offline preference set by user",
    )
    last_seen_at = models.DateTimeField(null=True, blank=True)
    vip = models.BooleanField(default=False)
    vip_expires_at = models.DateTimeField(null=True, blank=True, db_index=True)
    # Busy status: True when creator is on a call
    busy = models.BooleanField(default=False, help_text="True when creator is currently on a call")
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)

    objects = FanchatUserManager()

    # Authentication will use username instead of email
    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['email', 'mobile_number', 'role']  # role also asked at createsuperuser

    class Meta:
        indexes = [
            models.Index(fields=['email']),
            models.Index(fields=['username']),
            models.Index(fields=['role']),
            models.Index(fields=['is_active']),
            models.Index(fields=['is_blocked']),
            models.Index(fields=['is_online']),
            models.Index(fields=['busy']),
            models.Index(fields=['vip']),
            models.Index(fields=['profile_status']),
            models.Index(fields=['created_at']),
            models.Index(fields=['role', 'is_active']),
        ]

    def __str__(self):
        return f"{self.username} ({self.role}) - {self.device_token}"


class CreatorProfile(models.Model):
    GENDER_CHOICES = (('male','Male'),('female','Female'),('other','Other'))
    STATUS_CHOICES = (
        ('active', 'Active'),      # Approved by admin
        ('inactive', 'Inactive')   # Rejected by admin
    )
 
    user = models.ForeignKey(FanchatUser, on_delete=models.CASCADE, limit_choices_to={'role':'creator'}, related_name='creator_profiles')
    # Register page
    first_name = models.CharField(max_length=100, null=True, blank=True)
    last_name = models.CharField(max_length=100, null=True, blank=True)
    dob = models.DateField(null=True, blank=True)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    about_me = models.TextField(blank=True, null=True)
    profile_image = models.ImageField(upload_to='creator_images/', null=True, blank=True)
    email = models.EmailField(max_length=254, blank=True, null=True,unique=True)
    country = models.CharField(max_length=15, null=True, blank=True)
    language = models.CharField(max_length=15, null=True, blank=True)
 
    # KYC page (mandatory)
    account_holder_name = models.CharField(max_length=100, null=True, blank=True)
    bank_account_number = models.CharField(max_length=50, blank=True, null=True)
    ifsc_code = models.CharField(max_length=20, blank=True, null=True)
    mobile_number = models.CharField(max_length=15, blank=True, null=True)
    qr_scanner_image = models.ImageField(upload_to='scanner_images/', null=True, blank=True)
    rejection_reason = models.TextField(blank=True, null=True)
 
    # Status
    approved = models.BooleanField(default=False)
    rejected = models.BooleanField(default=False)
    work_in_progress = models.BooleanField(default=False)
    no_kyc = models.BooleanField(default=False)
 
    total_connections = models.IntegerField(default=0)
    available_coins = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    profile_status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='inactive')
    created_at =models.DateTimeField(default=timezone.now)
    eligible = models.BooleanField(default=False, db_index=True)
    last_access = models.DateTimeField(null=True, blank=True, db_index=True)
    send_request = models.BooleanField(default=False)
    is_blocked = models.BooleanField(default=False)
    is_online = models.BooleanField(default=False)
    vip = models.BooleanField(default=False)
    vip_expires_at = models.DateTimeField(null=True, blank=True, db_index=True)
    rating_count = models.IntegerField(default=0)
    avg_rating = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    allow_random_audio_call = models.BooleanField(default=False)
    allow_random_video_call = models.BooleanField(default=False) 
    gifting_enabled = models.BooleanField(default=False, db_index=True)

    # Social Media Handles
    instagram_id = models.CharField(max_length=150, null=True, blank=True)
    instagram_name = models.CharField(max_length=150, null=True, blank=True)
    youtube_channel_name = models.CharField(max_length=150, null=True, blank=True)

    class Meta:
        indexes = [
            models.Index(fields=['approved']),
            models.Index(fields=['rejected']),
            models.Index(fields=['work_in_progress']),
            models.Index(fields=['profile_status']),
            models.Index(fields=['is_online']),
            models.Index(fields=['vip']),
            models.Index(fields=['created_at']),
            models.Index(fields=['approved', 'is_online']),
        ]


    def __str__(self):
        full_name = f"{self.first_name or ''} {self.last_name or ''}".strip() or "Unnamed Creator"

        try:
            username = self.user.username if self.user_id else "No linked user"
        except Exception:
            username = f"Missing user id: {self.user_id}"

        return f"{full_name} ({username})" 
