"""
Management command to seed 10 dummy creator profiles with varied KYC statuses.

Usage:
    python manage.py seed_kyc_data
"""

from django.core.management.base import BaseCommand
from django.utils import timezone
from apps.user.models import FanchatUser, CreatorProfile


DUMMY_CREATORS = [
    {
        "username": "rohit_creator",
        "email": "rohit@example.com",
        "first_name": "Rohit",
        "last_name": "Sharma",
        "mobile_number": "9876543210",
        "gender": "male",
        "dob": "1995-04-15",
        "country": "India",
        "language": "Hindi",
        "about_me": "Fitness creator from Mumbai",
        "account_holder_name": "Rohit Sharma",
        "bank_account_number": "1234567890123456",
        "ifsc_code": "SBIN0001234",
        "kyc": {"approved": True, "rejected": False, "work_in_progress": False, "no_kyc": False, "profile_status": "active"},
    },
    {
        "username": "priya_creator",
        "email": "priya@example.com",
        "first_name": "Priya",
        "last_name": "Singh",
        "mobile_number": "9123456789",
        "gender": "female",
        "dob": "1998-07-22",
        "country": "India",
        "language": "English",
        "about_me": "Travel vlogger and food reviewer",
        "account_holder_name": "Priya Singh",
        "bank_account_number": "2345678901234567",
        "ifsc_code": "HDFC0002345",
        "kyc": {"approved": True, "rejected": False, "work_in_progress": False, "no_kyc": False, "profile_status": "active"},
    },
    {
        "username": "amit_creator",
        "email": "amit@example.com",
        "first_name": "Amit",
        "last_name": "Patel",
        "mobile_number": "9234567890",
        "gender": "male",
        "dob": "1992-01-10",
        "country": "India",
        "language": "Gujarati",
        "about_me": "Tech reviewer and gadget unboxer",
        "account_holder_name": "Amit Patel",
        "bank_account_number": "3456789012345678",
        "ifsc_code": "ICIC0003456",
        "kyc": {"approved": False, "rejected": False, "work_in_progress": True, "no_kyc": False, "profile_status": "inactive"},
    },
    {
        "username": "neha_creator",
        "email": "neha@example.com",
        "first_name": "Neha",
        "last_name": "Gupta",
        "mobile_number": "9345678901",
        "gender": "female",
        "dob": "1997-11-05",
        "country": "India",
        "language": "Hindi",
        "about_me": "Fashion and lifestyle creator",
        "account_holder_name": "Neha Gupta",
        "bank_account_number": "4567890123456789",
        "ifsc_code": "AXIS0004567",
        "kyc": {"approved": False, "rejected": False, "work_in_progress": True, "no_kyc": False, "profile_status": "inactive"},
    },
    {
        "username": "vikram_creator",
        "email": "vikram@example.com",
        "first_name": "Vikram",
        "last_name": "Reddy",
        "mobile_number": "9456789012",
        "gender": "male",
        "dob": "1990-03-28",
        "country": "India",
        "language": "Telugu",
        "about_me": "Gaming streamer and esports enthusiast",
        "account_holder_name": "Vikram Reddy",
        "bank_account_number": "5678901234567890",
        "ifsc_code": "UTIB0005678",
        "kyc": {"approved": False, "rejected": False, "work_in_progress": True, "no_kyc": False, "profile_status": "inactive"},
    },
    {
        "username": "sneha_creator",
        "email": "sneha@example.com",
        "first_name": "Sneha",
        "last_name": "Iyer",
        "mobile_number": "9567890123",
        "gender": "female",
        "dob": "1996-09-14",
        "country": "India",
        "language": "Tamil",
        "about_me": "Classical dancer and choreographer",
        "account_holder_name": "Sneha Iyer",
        "bank_account_number": "6789012345678901",
        "ifsc_code": "KKBK0006789",
        "kyc": {"approved": False, "rejected": True, "work_in_progress": False, "no_kyc": False, "profile_status": "inactive",
                "rejection_reason": "Bank account name does not match profile name"},
    },
    {
        "username": "arjun_creator",
        "email": "arjun@example.com",
        "first_name": "Arjun",
        "last_name": "Nair",
        "mobile_number": "9678901234",
        "gender": "male",
        "dob": "1993-12-01",
        "country": "India",
        "language": "Malayalam",
        "about_me": "Comedy sketch creator",
        "account_holder_name": "Arjun Nair",
        "bank_account_number": "7890123456789012",
        "ifsc_code": "PUNB0007890",
        "kyc": {"approved": False, "rejected": True, "work_in_progress": False, "no_kyc": False, "profile_status": "inactive",
                "rejection_reason": "QR scanner image is blurry and unreadable"},
    },
    {
        "username": "kavita_creator",
        "email": "kavita@example.com",
        "first_name": "Kavita",
        "last_name": "Joshi",
        "mobile_number": "9789012345",
        "gender": "female",
        "dob": "1999-06-18",
        "country": "India",
        "language": "Marathi",
        "about_me": "Book reviewer and poet",
        "account_holder_name": None,
        "bank_account_number": None,
        "ifsc_code": None,
        "kyc": {"approved": False, "rejected": False, "work_in_progress": False, "no_kyc": True, "profile_status": "inactive"},
    },
    {
        "username": "raj_creator",
        "email": "raj@example.com",
        "first_name": "Raj",
        "last_name": "Malhotra",
        "mobile_number": "9890123456",
        "gender": "male",
        "dob": "1994-08-25",
        "country": "India",
        "language": "Punjabi",
        "about_me": "Music producer and singer",
        "account_holder_name": None,
        "bank_account_number": None,
        "ifsc_code": None,
        "kyc": {"approved": False, "rejected": False, "work_in_progress": False, "no_kyc": True, "profile_status": "inactive"},
    },
    {
        "username": "divya_creator",
        "email": "divya@example.com",
        "first_name": "Divya",
        "last_name": "Kumari",
        "mobile_number": "9901234567",
        "gender": "female",
        "dob": "2000-02-12",
        "country": "India",
        "language": "Kannada",
        "about_me": "Yoga instructor and wellness coach",
        "account_holder_name": "Divya Kumari",
        "bank_account_number": "9012345678901234",
        "ifsc_code": "BARB0009012",
        "kyc": {"approved": True, "rejected": False, "work_in_progress": False, "no_kyc": False, "profile_status": "active"},
    },
]


class Command(BaseCommand):
    help = "Seed 10 dummy creator profiles with varied KYC statuses for testing."

    def handle(self, *args, **options):
        created_count = 0
        skipped_count = 0

        for data in DUMMY_CREATORS:
            username = data["username"]

            # Skip if user already exists
            if FanchatUser.objects.filter(username=username).exists():
                self.stdout.write(self.style.WARNING(f"  SKIP  {username} (already exists)"))
                skipped_count += 1
                continue

            # Create the FanchatUser
            user = FanchatUser.objects.create_user(
                username=username,
                email=data["email"],
                password="Test@1234",
                mobile_number=data["mobile_number"],
                role="creator",
                first_name=data["first_name"],
                last_name=data["last_name"],
                dob=data.get("dob"),
                gender=data.get("gender"),
                is_registered=True,
            )

            # Extract KYC status fields
            kyc = data["kyc"]

            # Create the CreatorProfile
            CreatorProfile.objects.create(
                user=user,
                first_name=data["first_name"],
                last_name=data["last_name"],
                dob=data.get("dob"),
                gender=data.get("gender", "other"),
                about_me=data.get("about_me", ""),
                country=data.get("country", ""),
                language=data.get("language", ""),
                mobile_number=data["mobile_number"],
                account_holder_name=data.get("account_holder_name"),
                bank_account_number=data.get("bank_account_number"),
                ifsc_code=data.get("ifsc_code"),
                approved=kyc["approved"],
                rejected=kyc["rejected"],
                work_in_progress=kyc["work_in_progress"],
                no_kyc=kyc["no_kyc"],
                profile_status=kyc["profile_status"],
                rejection_reason=kyc.get("rejection_reason"),
            )

            status_label = "approved" if kyc["approved"] else (
                "rejected" if kyc["rejected"] else (
                    "pending" if kyc["work_in_progress"] else "no_kyc"
                )
            )
            self.stdout.write(self.style.SUCCESS(
                f"  OK  {username} ({data['first_name']} {data['last_name']}) -- {status_label}"
            ))
            created_count += 1

        self.stdout.write("")
        self.stdout.write(self.style.SUCCESS(
            f"Done! Created {created_count} creators, skipped {skipped_count}."
        ))
