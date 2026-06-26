// Fanchat - All Initial Seed Data
// Synced with Django DB defaults from original fanchat-web

export const INITIAL_USERS = [
  {
    id: 1,
    username: "admin_fanchat",
    email: "admin@fanchat.com",
    role: "admin",
    full_name: "Alex Rivera (SuperAdmin)",
    bio: "Platform operational admin for Fanchat core.",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
    country: "India",
    language: "English",
    gender: "male",
    instagram_id: "",
    youtube_id: "",
    instagram_followers: 0,
    youtube_subscribers: 0,
    is_verified_creator: true,
    availability: "available",
    coin_balance: 0,
    earnings_balance: 0,
    referral_code: "ADMIN100",
    referred_count: 0,
    referral_earnings: 0
  },
  {
    id: 2,
    username: "LilaGlow",
    email: "lila@fanchat.com",
    role: "creator",
    full_name: "Lila Thompson",
    bio: "Singer, acoustic songwriter. Live jams and video shoutouts daily!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    country: "India",
    language: "Hindi",
    gender: "female",
    instagram_id: "lilaglow_music",
    youtube_id: "LilaGlowAcoustic",
    instagram_followers: 84000,
    youtube_subscribers: 120000,
    is_verified_creator: false,
    availability: "available",
    coin_balance: 100,
    earnings_balance: 3450,
    referral_code: "LILA500",
    referred_count: 24,
    referral_earnings: 240
  },
  {
    id: 3,
    username: "PixelMaster",
    email: "marcus@fanchat.com",
    role: "creator",
    full_name: "Marcus Chen",
    bio: "Esports player & coach. Strategy guides and direct coaching chats.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    country: "Singapore",
    language: "English",
    gender: "male",
    instagram_id: "marcus_pixels",
    youtube_id: "PixelMasterGuides",
    instagram_followers: 120000,
    youtube_subscribers: 450000,
    is_verified_creator: true,
    availability: "busy",
    coin_balance: 0,
    earnings_balance: 890,
    referral_code: "PIXEL300",
    referred_count: 8,
    referral_earnings: 80
  },
  {
    id: 4,
    username: "SaraDance",
    email: "sara@example.com",
    role: "fan",
    full_name: "Sara D'Souza",
    bio: "Music fan and active dance enthusiast.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    country: "India",
    language: "English",
    gender: "female",
    instagram_id: "sara_dance",
    youtube_id: "",
    instagram_followers: 2400,
    youtube_subscribers: 0,
    is_verified_creator: false,
    availability: "available",
    coin_balance: 1850,
    earnings_balance: 0,
    referral_code: "SARA99",
    referred_count: 3,
    referral_earnings: 30
  }
];

export const INITIAL_KYC = [
  {
    id: 1,
    user_id: 2,
    account_holder: "Lila Thompson",
    bank_account: "5020004928114",
    ifsc: "HDFC0000120",
    upi_id: "lila@hdfcbank",
    qr_code: "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=lila@hdfcbank",
    pan_or_doc: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400",
    status: "pending",
    remarks: ""
  }
];

export const INITIAL_PACKAGES = [
  { id: 1, name: "Bronze Pack", coins: 100, price_inr: 99, bonus_coins: 0, is_active: true },
  { id: 2, name: "Silver Pack", coins: 500, price_inr: 450, bonus_coins: 50, is_active: true },
  { id: 3, name: "Gold Pack", coins: 1000, price_inr: 890, bonus_coins: 150, is_active: true },
  { id: 4, name: "Platinum Chest", coins: 5000, price_inr: 4200, bonus_coins: 1000, is_active: true }
];

export const INITIAL_LEDGER = [
  {
    id: "TXN-88001",
    wallet_owner: "Sara Thompson (@SaraDance)",
    account: "coin",
    direction: "debit",
    amount: 150,
    reason: "subscription",
    reference: "Sub to @LilaGlow (Silver Tier)",
    balance_after: 1850,
    created_at: "2026-06-25 10:20"
  },
  {
    id: "TXN-88002",
    wallet_owner: "Lila Thompson (@LilaGlow)",
    account: "earnings",
    direction: "credit",
    amount: 120,
    reason: "subscription",
    reference: "Subscription share (20% Platform Fee deducted)",
    balance_after: 3450,
    created_at: "2026-06-25 10:20"
  },
  {
    id: "TXN-88003",
    wallet_owner: "Sara Thompson (@SaraDance)",
    account: "coin",
    direction: "debit",
    amount: 5,
    reason: "chat",
    reference: "Paid DM to @LilaGlow",
    balance_after: 2000,
    created_at: "2026-06-25 09:15"
  }
];

export const INITIAL_WITHDRAWALS = [
  {
    id: 1,
    creator_id: 2,
    creator_handle: "@LilaGlow",
    coins: 1000,
    amount_inr: 1000,
    method: "upi",
    status: "pending",
    payout_reference: "",
    remarks: "",
    created_at: "2026-06-25 11:30"
  }
];

export const INITIAL_PRICING = [
  { interaction_type: "chat_message", coins: 5, min_duration_seconds: 0, commission_percent: 20 },
  { interaction_type: "chat_minute", coins: 10, min_duration_seconds: 60, commission_percent: 20 },
  { interaction_type: "audio_minute", coins: 15, min_duration_seconds: 60, commission_percent: 20 },
  { interaction_type: "video_minute", coins: 30, min_duration_seconds: 60, commission_percent: 20 }
];

export const INITIAL_CONTENT = [
  {
    id: 1,
    creator_id: 2,
    creator_name: "Lila Thompson",
    creator_handle: "@LilaGlow",
    content_type: "post",
    caption: "Guitar rehearsals for my upcoming acoustic show. Tell me your requests!",
    media_url: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400",
    thumbnail_url: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=100",
    access: "public",
    unlock_coins: 0,
    required_tier: "",
    likes: 45,
    views: 310,
    is_flagged: false
  },
  {
    id: 2,
    creator_id: 2,
    creator_name: "Lila Thompson",
    creator_handle: "@LilaGlow",
    content_type: "post",
    caption: "EXCLUSIVE: Acoustic teaser of my new album unreleased track!",
    media_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    thumbnail_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
    access: "ppv",
    unlock_coins: 50,
    required_tier: "",
    likes: 18,
    views: 84,
    is_flagged: false
  },
  {
    id: 3,
    creator_id: 3,
    creator_name: "Marcus Chen",
    creator_handle: "@PixelMaster",
    content_type: "post",
    caption: "Pro Apex Legends strategy maps & custom configs file.",
    media_url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400",
    thumbnail_url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100",
    access: "subscribers",
    unlock_coins: 0,
    required_tier: "Silver",
    likes: 29,
    views: 140,
    is_flagged: false
  }
];

export const INITIAL_GIFTS = [
  { id: 1, name: "Golden Rose", icon: "🌹", coins: 10, is_active: true },
  { id: 2, name: "Super Heart", icon: "💖", coins: 50, is_active: true },
  { id: 3, name: "Magic Crown", icon: "👑", coins: 200, is_active: true },
  { id: 4, name: "Star Rocket", icon: "🚀", coins: 500, is_active: true }
];

export const INITIAL_BATTLES = [
  {
    id: 1,
    title: "Mid-Summer Creator Clash",
    starts_at: "2026-06-25 12:00",
    ends_at: "2026-06-25 18:00",
    status: "active",
    reward_coins: 1000,
    points_left: 640,
    points_right: 480,
    creator_left: "LilaGlow",
    creator_right: "PixelMaster"
  }
];

export const INITIAL_STORE = [
  { id: 1, kind: "frame", name: "Cyberpunk Glow Frame", preview_url: "🟣", coins: 80, creator_id: null, is_active: true },
  { id: 2, kind: "emoji", name: "Lila Custom Pack", preview_url: "🎸", coins: 30, creator_id: 2, is_active: true },
  { id: 3, kind: "theme", name: "Midnight Nebula Theme", preview_url: "🌌", coins: 120, creator_id: null, is_active: true }
];

export const INITIAL_BANNERS = [
  { id: 1, title: "Double coins bonus offer active this week!", image_url: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?w=800", placement: "home", order: 1, is_active: true },
  { id: 2, title: "Creator Live Arena Battles - Watch now", image_url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800", placement: "discovery", order: 2, is_active: true }
];

export const INITIAL_TUTORIALS = [
  { id: 1, title: "How to unlock PPV media posts", body: "Tap on any blurred PPV content card to view its unlock coin price and click purchase to deduct spendable coins.", media_url: "", audience: "fan", order: 1, is_active: true },
  { id: 2, title: "Liquidating gifts into real cash", body: "Navigate to your virtual gifts console, and tap 'Liquidate' to exchange emoji tokens into spendable creator coins.", media_url: "", audience: "creator", order: 2, is_active: true }
];

export const INITIAL_THEMES = [
  { id: 1, name: "Default Violet", primary_color: "#6200ee", secondary_color: "#9B51E0", background_color: "#f0f4f9", is_time_based: false, start_hour: 0, end_hour: 0, is_active: true },
  { id: 2, name: "Neon Dark Mode", primary_color: "#ec4899", secondary_color: "#8b5cf6", background_color: "#0f172a", is_time_based: true, start_hour: 18, end_hour: 6, is_active: true }
];

export const INITIAL_TICKETS = [
  { id: 1, user_handle: "@SaraDance", subject: "Coin Package payment failed", message: "My payment went through but coin wallet is not updated.", status: "open", response: "" }
];

export const INITIAL_CATEGORIES = [
  { id: 1, name: "Astrology", slug: "astrology", isActive: true },
  { id: 2, name: "Music", slug: "music", isActive: true },
  { id: 3, name: "Gaming", slug: "gaming", isActive: true },
  { id: 4, name: "Fitness", slug: "fitness", isActive: true }
];

export const INITIAL_AI_LOGS = [
  { id: 1, user_handle: "@SaraDance", violation_type: "Profanity", detail: "Contains word 'spam' in live comment", timestamp: "2026-06-25 14:15", status: "flagged" },
  { id: 2, user_handle: "@SaraDance", violation_type: "Image Safety", detail: "Avatar scanned as containing ads", timestamp: "2026-06-25 15:10", status: "flagged" }
];

export const INITIAL_BROADCASTS = [
  { id: 1, title: "Platform Maintenance Announcement", body: "We will undergo platform server upgrades at 03:00 AM UTC. Please finalize active sessions.", audience: "all", timestamp: "2026-06-25 12:00" },
  { id: 2, title: "KYC Submissions Reminder", body: "Please double check bank details and QR image quality to avoid instant payouts rejection.", audience: "creator", timestamp: "2026-06-25 14:30" }
];

export const INITIAL_MATCH_CRITERIA = {
  autoPair: true,
  filterCategory: "Music",
  minTier: "Silver"
};

export const INITIAL_ACTIVITY_LOGS = [
  { id: 1, creator_id: 2, action: "Availability status toggled to 'Available'", timestamp: "2026-06-25 15:20" },
  { id: 2, creator_id: 2, action: "Interaction Override for Video Call set to 30 coins/min", timestamp: "2026-06-25 15:21" }
];

export const INITIAL_FAN_CONNECTIONS = [
  { id: 1, name: "Sara D'Souza", handle: "@SaraDance", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", subscriptionTier: "Silver", lifetimeSpend: 1500, joinDate: "2026-05-10", lastActive: "Active 2 mins ago" },
  { id: 2, name: "Rahul Sharma", handle: "@Rahul10", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", subscriptionTier: "Gold", lifetimeSpend: 2400, joinDate: "2026-06-01", lastActive: "Active 1 hour ago" },
  { id: 3, name: "Priya Patel", handle: "@PriyaP", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", subscriptionTier: "None", lifetimeSpend: 450, joinDate: "2026-06-15", lastActive: "Active 1 day ago" },
  { id: 4, name: "Amit Kumar", handle: "@AmitK", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", subscriptionTier: "Silver", lifetimeSpend: 800, joinDate: "2026-06-20", lastActive: "Active 3 hours ago" }
];

export const INITIAL_PAID_DMS = [
  { id: 1, fan_id: 4, fan_name: "Sara D'Souza", message: "Hi Lila! Do you teach guitar chords privately?", coins_spent: 20, is_answered: false }
];

export const INITIAL_VOICE_REQUESTS = [
  { id: 1, fan_name: "Sara D'Souza", prompt: "Sing a short acoustic intro for me!", coins_spent: 100, audio_url: "", is_delivered: false }
];

export const INITIAL_SHOUTOUT_REQUESTS = [
  { id: 1, fan_name: "Sara D'Souza", occasion: "Birthday Shoutout", instructions: "Wish me a happy birthday in acoustic vibe", coins_spent: 150, status: "requested", video_url: "" }
];

export const INITIAL_CREATOR_TIERS = [
  { id: 1, creator_id: 2, name: "Silver", coins_per_month: 150, perks: "Unlock Silver-tier media & 1 direct call", is_active: true },
  { id: 2, creator_id: 2, name: "Gold", coins_per_month: 300, perks: "Unlock Gold-tier posts & custom voice notes", is_active: true }
];

export const INITIAL_GIFTS_INVENTORY = {
  1: 14, // 14 Golden Roses
  2: 3,  // 3 Hearts
  3: 1   // 1 Crown
};

export const INITIAL_BAD_WORDS = ["abuse", "spam", "scam", "offensive"];
