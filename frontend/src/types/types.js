/**
 * Fanchat Type Definitions (JSDoc)
 * Converted from original TypeScript interfaces
 */

/**
 * @typedef {'admin' | 'creator' | 'fan'} UserRole
 * @typedef {'available' | 'busy' | 'offline'} UserAvailability
 */

/**
 * @typedef {Object} UserProfile
 * @property {number} id
 * @property {string} username
 * @property {string} email
 * @property {UserRole} role
 * @property {string} full_name
 * @property {string} bio
 * @property {string} avatar
 * @property {string} country
 * @property {string} language
 * @property {string} gender
 * @property {string} instagram_id
 * @property {string} youtube_id
 * @property {number} instagram_followers
 * @property {number} youtube_subscribers
 * @property {boolean} is_verified_creator
 * @property {UserAvailability} availability
 * @property {number} coin_balance
 * @property {number} earnings_balance
 * @property {string} referral_code
 * @property {number} referred_count
 * @property {number} referral_earnings
 */

/**
 * @typedef {Object} KYCSubmission
 * @property {number} id
 * @property {number} user_id
 * @property {string} account_holder
 * @property {string} bank_account
 * @property {string} ifsc
 * @property {string} upi_id
 * @property {string} qr_code
 * @property {string} pan_or_doc
 * @property {'pending' | 'approved' | 'rejected'} status
 * @property {string} remarks
 */

/**
 * @typedef {Object} CoinPackage
 * @property {number} id
 * @property {string} name
 * @property {number} coins
 * @property {number} price_inr
 * @property {number} bonus_coins
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} LedgerEntry
 * @property {string} id
 * @property {string} wallet_owner
 * @property {'coin' | 'earnings'} account
 * @property {'credit' | 'debit'} direction
 * @property {number} amount
 * @property {'topup' | 'chat' | 'call' | 'gift' | 'subscription' | 'payout' | 'refund' | 'reward' | 'store' | 'adjustment'} reason
 * @property {string} reference
 * @property {number} balance_after
 * @property {string} created_at
 */

/**
 * @typedef {Object} WithdrawalRequest
 * @property {number} id
 * @property {number} creator_id
 * @property {string} creator_handle
 * @property {number} coins
 * @property {number} amount_inr
 * @property {'bank' | 'upi'} method
 * @property {'pending' | 'approved' | 'processing' | 'paid' | 'rejected' | 'failed'} status
 * @property {string} payout_reference
 * @property {string} remarks
 * @property {string} created_at
 */

/**
 * @typedef {Object} PricingRule
 * @property {'chat_message' | 'chat_minute' | 'audio_minute' | 'video_minute'} interaction_type
 * @property {number} coins
 * @property {number} min_duration_seconds
 * @property {number} commission_percent
 */

/**
 * @typedef {Object} ContentItem
 * @property {number} id
 * @property {number} creator_id
 * @property {string} creator_name
 * @property {string} creator_handle
 * @property {'story' | 'reel' | 'post'} content_type
 * @property {string} caption
 * @property {string} media_url
 * @property {string} thumbnail_url
 * @property {'public' | 'subscribers' | 'ppv'} access
 * @property {number} unlock_coins
 * @property {'Silver' | 'Gold' | 'Premium' | ''} required_tier
 * @property {number} likes
 * @property {number} views
 * @property {boolean} is_flagged
 */

/**
 * @typedef {Object} SubscriptionTier
 * @property {number} id
 * @property {number} creator_id
 * @property {'Silver' | 'Gold' | 'Premium'} name
 * @property {number} coins_per_month
 * @property {string} perks
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} Gift
 * @property {number} id
 * @property {string} name
 * @property {string} icon
 * @property {number} coins
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} Battle
 * @property {number} id
 * @property {string} title
 * @property {string} starts_at
 * @property {string} ends_at
 * @property {'upcoming' | 'active' | 'cooldown' | 'ended'} status
 * @property {number} reward_coins
 * @property {number} points_left
 * @property {number} points_right
 * @property {string} creator_left
 * @property {string} creator_right
 */

/**
 * @typedef {Object} StoreItem
 * @property {number} id
 * @property {'emoji' | 'sticker' | 'frame' | 'theme'} kind
 * @property {string} name
 * @property {string} preview_url
 * @property {number} coins
 * @property {number|null} creator_id
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} PaidDM
 * @property {number} id
 * @property {number} fan_id
 * @property {string} fan_name
 * @property {string} message
 * @property {number} coins_spent
 * @property {boolean} is_answered
 */

/**
 * @typedef {Object} VoiceNoteRequest
 * @property {number} id
 * @property {string} fan_name
 * @property {string} prompt
 * @property {number} coins_spent
 * @property {string} audio_url
 * @property {boolean} is_delivered
 */

/**
 * @typedef {Object} ShoutoutRequest
 * @property {number} id
 * @property {string} fan_name
 * @property {string} occasion
 * @property {string} instructions
 * @property {number} coins_spent
 * @property {'requested' | 'accepted' | 'delivered' | 'declined'} status
 * @property {string} video_url
 */

/**
 * @typedef {Object} Banner
 * @property {number} id
 * @property {string} title
 * @property {string} image_url
 * @property {'home' | 'discovery' | 'wallet' | 'live'} placement
 * @property {number} order
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} Tutorial
 * @property {number} id
 * @property {string} title
 * @property {string} body
 * @property {string} media_url
 * @property {'all' | 'fan' | 'creator'} audience
 * @property {number} order
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} AppTheme
 * @property {number} id
 * @property {string} name
 * @property {string} primary_color
 * @property {string} secondary_color
 * @property {string} background_color
 * @property {boolean} is_time_based
 * @property {number} start_hour
 * @property {number} end_hour
 * @property {boolean} is_active
 */

/**
 * @typedef {Object} SupportTicket
 * @property {number} id
 * @property {string} user_handle
 * @property {string} subject
 * @property {string} message
 * @property {'open' | 'in_progress' | 'resolved' | 'closed'} status
 * @property {string} response
 */

/**
 * @typedef {Object} AIModeLog
 * @property {number} id
 * @property {string} user_handle
 * @property {'Profanity' | 'Image Safety' | 'Spam Alert'} violation_type
 * @property {string} detail
 * @property {string} timestamp
 * @property {'flagged' | 'allowed' | 'deleted'} status
 */

/**
 * @typedef {Object} BroadcastMessage
 * @property {number} id
 * @property {string} title
 * @property {string} body
 * @property {'all' | 'creator' | 'fan'} audience
 * @property {string} timestamp
 */

/**
 * @typedef {Object} CreatorActivityLog
 * @property {number} id
 * @property {number} creator_id
 * @property {string} action
 * @property {string} timestamp
 */

/**
 * @typedef {Object} FanConnection
 * @property {number} id
 * @property {string} name
 * @property {string} handle
 * @property {string} avatar
 * @property {string} subscriptionTier
 * @property {number} lifetimeSpend
 * @property {string} joinDate
 * @property {string} lastActive
 */
