import React, { createContext, useContext, useState, useEffect } from "react";
import {
  INITIAL_USERS, INITIAL_KYC, INITIAL_PACKAGES, INITIAL_LEDGER,
  INITIAL_WITHDRAWALS, INITIAL_PRICING, INITIAL_CONTENT, INITIAL_GIFTS,
  INITIAL_BATTLES, INITIAL_STORE, INITIAL_BANNERS, INITIAL_TUTORIALS,
  INITIAL_THEMES, INITIAL_TICKETS, INITIAL_CATEGORIES, INITIAL_AI_LOGS,
  INITIAL_BROADCASTS, INITIAL_MATCH_CRITERIA, INITIAL_ACTIVITY_LOGS,
  INITIAL_FAN_CONNECTIONS, INITIAL_PAID_DMS, INITIAL_VOICE_REQUESTS,
  INITIAL_SHOUTOUT_REQUESTS, INITIAL_CREATOR_TIERS, INITIAL_GIFTS_INVENTORY,
  INITIAL_BAD_WORDS
} from "../data/seedData";

const AppContext = createContext(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};

export function AppProvider({ children }) {
  // ─── Database Table States ───────────────────────────────────────────────────
  const [users, setUsers] = useState(INITIAL_USERS);
  const [kycRequests, setKycRequests] = useState(INITIAL_KYC);
  const [coinPackages] = useState(INITIAL_PACKAGES);
  const [ledgerLogs, setLedgerLogs] = useState(INITIAL_LEDGER);
  const [withdrawals, setWithdrawals] = useState(INITIAL_WITHDRAWALS);
  const [pricingRules, setPricingRules] = useState(INITIAL_PRICING);
  const [contentItems, setContentItems] = useState(INITIAL_CONTENT);
  const [gifts] = useState(INITIAL_GIFTS);
  const [battles, setBattles] = useState(INITIAL_BATTLES);
  const [storeItems, setStoreItems] = useState(INITIAL_STORE);
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [tutorials] = useState(INITIAL_TUTORIALS);
  const [appThemes, setAppThemes] = useState(INITIAL_THEMES);
  const [supportTickets, setSupportTickets] = useState(INITIAL_TICKETS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [badWordsList, setBadWordsList] = useState(INITIAL_BAD_WORDS);
  const [aiLogs, setAiLogs] = useState(INITIAL_AI_LOGS);
  const [broadcastMessages, setBroadcastMessages] = useState(INITIAL_BROADCASTS);
  const [matchCriteria, setMatchCriteria] = useState(INITIAL_MATCH_CRITERIA);
  const [creatorActivityLogs, setCreatorActivityLogs] = useState(INITIAL_ACTIVITY_LOGS);
  const [fanConnections, setFanConnections] = useState(INITIAL_FAN_CONNECTIONS);
  const [creatorPaidDMs, setCreatorPaidDMs] = useState(INITIAL_PAID_DMS);
  const [voiceRequests, setVoiceRequests] = useState(INITIAL_VOICE_REQUESTS);
  const [shoutoutRequests, setShoutoutRequests] = useState(INITIAL_SHOUTOUT_REQUESTS);
  const [creatorTiers, setCreatorTiers] = useState(INITIAL_CREATOR_TIERS);
  const [creatorGiftsInventory, setCreatorGiftsInventory] = useState(INITIAL_GIFTS_INVENTORY);

  // ─── Session & Auth States ───────────────────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(null);
  const [isHydrated, setIsHydrated] = useState(false);

  // ─── Login Form States ───────────────────────────────────────────────────────
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginRole, setLoginRole] = useState("select");
  const [toastMessage, setToastMessage] = useState(null);

  // ─── Navigation States ───────────────────────────────────────────────────────
  const [adminTab, setAdminTab] = useState("overview");
  const [creatorTab, setCreatorTab] = useState("overview");
  const [fanTab, setFanTab] = useState("home");

  // ─── Creator Post Creation States ────────────────────────────────────────────
  const [newPostCaption, setNewPostCaption] = useState("");
  const [newPostType, setNewPostType] = useState("post");
  const [newPostAccess, setNewPostAccess] = useState("public");
  const [newPostCoins, setNewPostCoins] = useState(20);
  const [newPostTier, setNewPostTier] = useState("");
  const [newPostMediaUrl, setNewPostMediaUrl] = useState("");

  // ─── Fan Chat States ─────────────────────────────────────────────────────────
  const [selectedCreatorId, setSelectedCreatorId] = useState(2);
  const [fanActiveChatMessages, setFanActiveChatMessages] = useState([
    { sender: "creator", text: "Hey! Welcome to my private channel. Type below to chat (costs 5 coins/message)!" }
  ]);
  const [fanChatInput, setFanChatInput] = useState("");

  // ─── Live Stream States ──────────────────────────────────────────────────────
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveChatMsgs, setLiveChatMsgs] = useState([]);
  const [liveChatInput, setLiveChatInput] = useState("");
  const [liveViewerCount] = useState(120);

  // ─── Spin Wheel States ───────────────────────────────────────────────────────
  const [spinRotation, setSpinRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);

  // ─── Admin Form States ───────────────────────────────────────────────────────
  const [newCatName, setNewCatName] = useState("");
  const [newCatSlug, setNewCatSlug] = useState("");
  const [newBannerTitle, setNewBannerTitle] = useState("");
  const [newBannerUrl, setNewBannerUrl] = useState("");
  const [newBannerPlacement, setNewBannerPlacement] = useState("home");
  const [newStoreName, setNewStoreName] = useState("");
  const [newStoreKind, setNewStoreKind] = useState("emoji");
  const [newStoreCoins, setNewStoreCoins] = useState(50);
  const [adminReplyText, setAdminReplyText] = useState({});
  const [pushTitle, setPushTitle] = useState("");
  const [pushBody, setPushBody] = useState("");
  const [pushAudience, setPushAudience] = useState("all");
  const [newBadWord, setNewBadWord] = useState("");
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastBody, setBroadcastBody] = useState("");
  const [broadcastAud, setBroadcastAud] = useState("all");

  // ─── Creator Form States ─────────────────────────────────────────────────────
  const [kycHolderName, setKycHolderName] = useState("");
  const [kycBankAcc, setKycBankAcc] = useState("");
  const [kycIfsc, setKycIfsc] = useState("");
  const [kycUpiId, setKycUpiId] = useState("");
  const [kycPanDoc, setKycPanDoc] = useState("");
  const [payoutRequestCoins, setPayoutRequestCoins] = useState(500);
  const [payoutMethod, setPayoutMethod] = useState("upi");
  const [referralInput, setReferralInput] = useState("");
  const [connectionsSearch, setConnectionsSearch] = useState("");

  // ─── Call States ─────────────────────────────────────────────────────────────
  const [activeCallSimulator, setActiveCallSimulator] = useState(null);
  const [callDuration, setCallDuration] = useState(0);

  // ─── Fan Subscriptions ───────────────────────────────────────────────────────
  const [fanActiveSubs, setFanActiveSubs] = useState([]);

  // ─── LocalStorage Hydration ──────────────────────────────────────────────────
  useEffect(() => {
    const load = (key, setter) => {
      const stored = localStorage.getItem(key);
      if (stored) { try { setter(JSON.parse(stored)); } catch (e) {} }
    };
    load("fanchat_user", setCurrentUser);
    load("fanchat_users", setUsers);
    load("fanchat_kyc", setKycRequests);
    load("fanchat_ledger", setLedgerLogs);
    load("fanchat_withdrawals", setWithdrawals);
    load("fanchat_pricing", setPricingRules);
    load("fanchat_content", setContentItems);
    load("fanchat_store", setStoreItems);
    load("fanchat_banners", setBanners);
    load("fanchat_tickets", setSupportTickets);
    load("fanchat_categories", setCategories);
    load("fanchat_badwords", setBadWordsList);
    load("fanchat_ailogs", setAiLogs);
    load("fanchat_broadcasts", setBroadcastMessages);
    load("fanchat_matchcriteria", setMatchCriteria);
    load("fanchat_activitylogs", setCreatorActivityLogs);
    load("fanchat_fanconnections", setFanConnections);
    setIsHydrated(true);
  }, []);

  // ─── LocalStorage Sync ───────────────────────────────────────────────────────
  useEffect(() => { if (!isHydrated) return; if (currentUser) { localStorage.setItem("fanchat_user", JSON.stringify(currentUser)); } else { localStorage.removeItem("fanchat_user"); } }, [currentUser, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_users", JSON.stringify(users)); }, [users, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_kyc", JSON.stringify(kycRequests)); }, [kycRequests, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_ledger", JSON.stringify(ledgerLogs)); }, [ledgerLogs, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_withdrawals", JSON.stringify(withdrawals)); }, [withdrawals, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_pricing", JSON.stringify(pricingRules)); }, [pricingRules, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_content", JSON.stringify(contentItems)); }, [contentItems, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_store", JSON.stringify(storeItems)); }, [storeItems, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_banners", JSON.stringify(banners)); }, [banners, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_tickets", JSON.stringify(supportTickets)); }, [supportTickets, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_categories", JSON.stringify(categories)); }, [categories, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_badwords", JSON.stringify(badWordsList)); }, [badWordsList, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_ailogs", JSON.stringify(aiLogs)); }, [aiLogs, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_broadcasts", JSON.stringify(broadcastMessages)); }, [broadcastMessages, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_matchcriteria", JSON.stringify(matchCriteria)); }, [matchCriteria, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_activitylogs", JSON.stringify(creatorActivityLogs)); }, [creatorActivityLogs, isHydrated]);
  useEffect(() => { if (isHydrated) localStorage.setItem("fanchat_fanconnections", JSON.stringify(fanConnections)); }, [fanConnections, isHydrated]);

  // ─── Call Timer ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let interval;
    if (activeCallSimulator && activeCallSimulator.active) {
      interval = setInterval(() => setCallDuration(prev => prev + 1), 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [activeCallSimulator]);

  // ─── Utility Functions ───────────────────────────────────────────────────────
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const addCreatorActivityLog = (creatorId, action) => {
    const newLog = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      creator_id: creatorId,
      action,
      timestamp: new Date().toISOString().replace("T", " ").slice(0, 16)
    };
    setCreatorActivityLogs(prev => [newLog, ...prev]);
  };

  const executeDoubleEntry = (debitedUserId, creditedUserId, coinsAmount, reason, reference) => {
    const debitedUser = users.find(u => u.id === debitedUserId);
    const creditedUser = users.find(u => u.id === creditedUserId);
    if (!debitedUser) return false;
    if (debitedUser.coin_balance < coinsAmount) { triggerToast("Insufficient coin balance!"); return false; }
    const rule = pricingRules.find(r => r.interaction_type === "chat_message");
    const commissionPct = rule ? rule.commission_percent : 20;
    const platformCut = Math.round((coinsAmount * commissionPct) / 100);
    const creatorCreditAmount = coinsAmount - platformCut;
    setUsers(prevUsers => prevUsers.map(u => {
      if (u.id === debitedUserId) return { ...u, coin_balance: u.coin_balance - coinsAmount };
      if (u.id === creditedUserId) return { ...u, earnings_balance: u.earnings_balance + creatorCreditAmount };
      return u;
    }));
    if (currentUser) {
      if (currentUser.id === debitedUserId) setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance - coinsAmount } : null);
      if (currentUser.id === creditedUserId) setCurrentUser(prev => prev ? { ...prev, earnings_balance: prev.earnings_balance + creatorCreditAmount } : null);
    }
    const txIdDebit = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
    const ledgerDebit = { id: txIdDebit, wallet_owner: debitedUser.full_name + ` (@${debitedUser.username})`, account: "coin", direction: "debit", amount: coinsAmount, reason, reference, balance_after: debitedUser.coin_balance - coinsAmount, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) };
    const txIdCredit = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
    const ledgerCredit = { id: txIdCredit, wallet_owner: creditedUser ? creditedUser.full_name + ` (@${creditedUser.username})` : "System Platform Wallet", account: "earnings", direction: "credit", amount: creatorCreditAmount, reason, reference: `${reference} (Platform commission fee ${platformCut}c deducted)`, balance_after: (creditedUser ? creditedUser.earnings_balance : 0) + creatorCreditAmount, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) };
    setLedgerLogs(prev => [ledgerDebit, ledgerCredit, ...prev]);
    return true;
  };

  // ─── Auth Handlers ───────────────────────────────────────────────────────────
  const handleSignIn = (e) => {
    e.preventDefault();
    if (!loginUsername || !loginPassword) { triggerToast("Please enter credentials!"); return; }
    const matchedUser = users.find(u => u.username.toLowerCase() === loginUsername.toLowerCase());
    if (matchedUser) {
      if (loginRole === "admin" && matchedUser.role !== "admin") { triggerToast("This portal is restricted to Administrators only."); return; }
      if (loginRole === "creator" && matchedUser.role !== "creator") { triggerToast("This portal is restricted to Creators only."); return; }
      if (loginRole === "fan" && matchedUser.role !== "fan") { triggerToast("This portal is restricted to Fans only."); return; }
      setCurrentUser(matchedUser);
      triggerToast(`Successfully logged in as ${matchedUser.full_name}!`);
    } else {
      triggerToast("Credentials mismatch! Check your username/password.");
    }
  };

  const handleQuickLogin = (profile) => {
    if (loginRole === "admin" && profile.role !== "admin") { triggerToast("This preset is restricted to Admin portal."); return; }
    if (loginRole === "creator" && profile.role !== "creator") { triggerToast("This preset is restricted to Creator Studio."); return; }
    if (loginRole === "fan" && profile.role !== "fan") { triggerToast("This preset is restricted to Fan Portal."); return; }
    setCurrentUser(profile);
    setLoginUsername(profile.username);
    setLoginPassword("Fanchat@123");
    triggerToast(`Logged in as ${profile.full_name}`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginUsername("");
    setLoginPassword("");
    setLoginRole("select");
    triggerToast("Logged out successfully.");
  };

  // ─── Admin Handlers ──────────────────────────────────────────────────────────
  const handleKycAction = (id, decision) => {
    setKycRequests(prev => prev.map(r => r.id === id ? { ...r, status: decision, remarks: decision === "rejected" ? "Documents details mismatched." : "" } : r));
    const request = kycRequests.find(r => r.id === id);
    if (request && decision === "approved") {
      setUsers(prev => prev.map(u => u.id === request.user_id ? { ...u, is_verified_creator: true } : u));
      triggerToast("KYC Approved! Creator verified badge activated.");
    } else { triggerToast("KYC Rejected with remarks."); }
  };

  const handleWithdrawalAction = (id, decision) => {
    setWithdrawals(prev => prev.map(w => w.id === id ? { ...w, status: decision, payout_reference: decision === "paid" ? "PAY-RAZORX-998821" : "" } : w));
    const request = withdrawals.find(w => w.id === id);
    if (request && decision === "paid") {
      const creator = users.find(u => u.id === request.creator_id);
      if (creator) {
        setUsers(prev => prev.map(u => u.id === request.creator_id ? { ...u, earnings_balance: u.earnings_balance - request.coins } : u));
        const txId = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
        const entry = { id: txId, wallet_owner: creator.full_name + ` (@${creator.username})`, account: "earnings", direction: "debit", amount: request.coins, reason: "payout", reference: `Cash payout settlement of ₹${request.amount_inr}. Ref: PAY-RAZORX-998821`, balance_after: creator.earnings_balance - request.coins, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) };
        setLedgerLogs(prev => [entry, ...prev]);
      }
      triggerToast("Withdrawal payout processed successfully via RazorpayX!");
    } else if (request) { triggerToast("Payout request rejected."); }
  };

  const handleSaveDefaultPricing = (type, val) => {
    setPricingRules(prev => prev.map(r => r.interaction_type === type ? { ...r, coins: val } : r));
    triggerToast("Global pricing configuration updated!");
  };

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCatName || !newCatSlug) return;
    setCategories(prev => [...prev, { id: prev.length + 1, name: newCatName, slug: newCatSlug, isActive: true }]);
    setNewCatName(""); setNewCatSlug("");
    triggerToast(`Niche Category "${newCatName}" created successfully!`);
  };

  const handleCreateBanner = (e) => {
    e.preventDefault();
    if (!newBannerTitle || !newBannerUrl) return;
    setBanners(prev => [...prev, { id: prev.length + 1, title: newBannerTitle, image_url: newBannerUrl, placement: newBannerPlacement, order: prev.length + 1, is_active: true }]);
    setNewBannerTitle(""); setNewBannerUrl("");
    triggerToast("Promotional banner added!");
  };

  const handleCreateStoreItem = (e) => {
    e.preventDefault();
    if (!newStoreName) return;
    setStoreItems(prev => [...prev, { id: prev.length + 1, kind: newStoreKind, name: newStoreName, preview_url: newStoreKind === "frame" ? "🟣" : "🎁", coins: newStoreCoins, creator_id: null, is_active: true }]);
    setNewStoreName("");
    triggerToast("Store catalog item added successfully!");
  };

  const handleResolveTicket = (id) => {
    const text = adminReplyText[id] || "We have resolved this query.";
    setSupportTickets(prev => prev.map(t => t.id === id ? { ...t, status: "resolved", response: text } : t));
    triggerToast("Support ticket status marked as resolved.");
  };

  // ─── Creator Handlers ────────────────────────────────────────────────────────
  const handleCreatorAvailability = (status) => {
    if (!currentUser) return;
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, availability: status } : u));
    setCurrentUser(prev => prev ? { ...prev, availability: status } : null);
    addCreatorActivityLog(currentUser.id, `Availability status toggled to '${status}'`);
    triggerToast(`Availability set to ${status}`);
  };

  const handleLiquidateGifts = () => {
    if (!currentUser) return;
    let coinsEarned = 0;
    Object.keys(creatorGiftsInventory).forEach(giftId => {
      const g = INITIAL_GIFTS.find(item => item.id === Number(giftId));
      const count = creatorGiftsInventory[Number(giftId)] || 0;
      if (g) coinsEarned += g.coins * count;
    });
    if (coinsEarned === 0) { triggerToast("No virtual gifts available in inventory!"); return; }
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, earnings_balance: u.earnings_balance + coinsEarned } : u));
    setCurrentUser(prev => prev ? { ...prev, earnings_balance: prev.earnings_balance + coinsEarned } : null);
    setCreatorGiftsInventory({ 1: 0, 2: 0, 3: 0, 4: 0 });
    const txId = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
    setLedgerLogs(prev => [{ id: txId, wallet_owner: currentUser.full_name + ` (@${currentUser.username})`, account: "earnings", direction: "credit", amount: coinsEarned, reason: "gift", reference: "Liquidated received gift inventory to coin balances", balance_after: currentUser.earnings_balance + coinsEarned, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) }, ...prev]);
    addCreatorActivityLog(currentUser.id, `Liquidated received gift inventory. Earned +${coinsEarned} coins`);
    triggerToast(`Liquidated inventory! Credited +${coinsEarned} coins.`);
  };

  const handleAnswerPaidDM = (id) => {
    const dm = creatorPaidDMs.find(d => d.id === id);
    if (dm && currentUser) {
      setCreatorPaidDMs(prev => prev.map(d => d.id === id ? { ...d, is_answered: true } : d));
      executeDoubleEntry(dm.fan_id, currentUser.id, dm.coins_spent, "chat", `Response to Paid DM queue item #${id}`);
      addCreatorActivityLog(currentUser.id, `Answered Paid DM queue item #${id}`);
      triggerToast("Paid DM answered! Earnings credited.");
    }
  };

  const handleDeliverVoiceNote = (id) => {
    const vn = voiceRequests.find(v => v.id === id);
    if (vn && currentUser) {
      setVoiceRequests(prev => prev.map(v => v.id === id ? { ...v, is_delivered: true, audio_url: "https://fanchat-audio.s3.amazonaws.com/voice_note_delivered.mp3" } : v));
      executeDoubleEntry(4, currentUser.id, vn.coins_spent, "chat", `Delivered Personalized Voice Note requested prompt`);
      addCreatorActivityLog(currentUser.id, `Delivered private personalized Voice Note request #${id}`);
      triggerToast("Voice note delivered! Earnings credited.");
    }
  };

  const handleShoutoutStatus = (id, status) => {
    setShoutoutRequests(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    const req = shoutoutRequests.find(s => s.id === id);
    if (req && currentUser) {
      if (status === "delivered") {
        executeDoubleEntry(4, currentUser.id, req.coins_spent, "chat", `Delivered Birthday Shoutout Custom Video upload`);
        addCreatorActivityLog(currentUser.id, `Personalized Shoutout request #${id} marked as DELIVERED`);
        triggerToast("Personalized Shoutout delivered!");
      } else {
        addCreatorActivityLog(currentUser.id, `Personalized Shoutout request #${id} updated status to '${status}'`);
        triggerToast(`Shoutout status updated: ${status}`);
      }
    }
  };

  const handleCreatorCreatePost = (e) => {
    e.preventDefault();
    if (!newPostCaption || !currentUser) return;
    const item = { id: contentItems.length + 1, creator_id: currentUser.id, creator_name: currentUser.full_name, creator_handle: `@${currentUser.username}`, content_type: newPostType, caption: newPostCaption, media_url: newPostMediaUrl || "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400", thumbnail_url: newPostMediaUrl || "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=100", access: newPostAccess, unlock_coins: newPostAccess === "ppv" ? newPostCoins : 0, required_tier: newPostAccess === "subscribers" ? newPostTier : "", likes: 0, views: 0, is_flagged: false };
    setContentItems(prev => [item, ...prev]);
    addCreatorActivityLog(currentUser.id, `Published new content post: "${newPostCaption.substring(0, 30)}..." (${newPostType}, ${newPostAccess})`);
    setNewPostCaption(""); setNewPostMediaUrl("");
    triggerToast("New content post published!");
  };

  const handleCreatorCreateStoreItem = (e) => {
    e.preventDefault();
    if (!newStoreName || !currentUser) return;
    setStoreItems(prev => [...prev, { id: prev.length + 1, kind: newStoreKind, name: newStoreName, preview_url: newStoreKind === "frame" ? "🟣" : (newStoreKind === "emoji" ? "🎸" : "🎁"), coins: newStoreCoins, creator_id: currentUser.id, is_active: true }]);
    addCreatorActivityLog(currentUser.id, `Added custom store item "${newStoreName}" (${newStoreKind}) for ${newStoreCoins} coins`);
    setNewStoreName("");
    triggerToast("Custom store item added to your creator catalog!");
  };

  const handleSubmitCreatorKyc = (e) => {
    e.preventDefault();
    if (!currentUser || !kycHolderName || !kycUpiId) { triggerToast("Please fill holder name and UPI address!"); return; }
    const sub = { id: kycRequests.length + 1, user_id: currentUser.id, account_holder: kycHolderName, bank_account: kycBankAcc, ifsc: kycIfsc, upi_id: kycUpiId, qr_code: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=${kycUpiId}`, pan_or_doc: kycPanDoc || "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400", status: "pending", remarks: "" };
    setKycRequests(prev => [sub, ...prev]);
    addCreatorActivityLog(currentUser.id, `Submitted KYC verification details for account holder "${kycHolderName}"`);
    setKycHolderName(""); setKycBankAcc(""); setKycIfsc(""); setKycUpiId(""); setKycPanDoc("");
    triggerToast("KYC Application submitted for admin review!");
  };

  const handleRequestPayout = (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (currentUser.earnings_balance < payoutRequestCoins) { triggerToast("Insufficient earnings balance to withdraw!"); return; }
    const req = { id: withdrawals.length + 1, creator_id: currentUser.id, creator_handle: `@${currentUser.username}`, coins: payoutRequestCoins, amount_inr: payoutRequestCoins, method: payoutMethod, status: "pending", payout_reference: "", remarks: "", created_at: new Date().toISOString().replace("T", " ").slice(0, 16) };
    setWithdrawals(prev => [req, ...prev]);
    addCreatorActivityLog(currentUser.id, `Requested payout withdrawal of ${payoutRequestCoins} coins via ${payoutMethod}`);
    triggerToast(`Requested payout withdrawal of ${payoutRequestCoins} coins.`);
  };

  const handleSendLiveMessage = () => {
    if (!liveChatInput) return;
    setLiveChatMsgs(prev => [...prev, { user: currentUser?.username || "Viewer", text: liveChatInput }]);
    setLiveChatInput("");
  };

  const handleBattlePoints = (battleId) => {
    setBattles(prev => prev.map(b => b.id === battleId ? { ...b, points_left: b.points_left + 50 } : b));
    triggerToast("Gained +50 battle points!");
  };

  const handleCreatorGoLive = () => {
    setIsLiveActive(true);
    setLiveChatMsgs([{ user: "SaraDance", text: "Hi Lila! Love the live setup." }, { user: "John_Doe", text: "Can you play some acoustic guitar songs?" }]);
    triggerToast("ZegoCloud streaming connection established. You are live!");
  };

  const handleCreatorLiveGiftSimulate = () => {
    const gift = INITIAL_GIFTS[Math.floor(Math.random() * INITIAL_GIFTS.length)];
    setLiveChatMsgs(prev => [...prev, { user: "SaraDance", text: `🎁 Sent live gift: ${gift.name} ${gift.icon}` }]);
    setCreatorGiftsInventory(prev => ({ ...prev, [gift.id]: (prev[gift.id] || 0) + 1 }));
    triggerToast(`Received gift ${gift.name} from viewer!`);
  };

  // ─── Fan Handlers ────────────────────────────────────────────────────────────
  const handleBuyCoins = (pkg) => {
    if (!currentUser) return;
    const totalCoins = pkg.coins + pkg.bonus_coins;
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, coin_balance: u.coin_balance + totalCoins } : u));
    setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance + totalCoins } : null);
    const txId = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
    setLedgerLogs(prev => [{ id: txId, wallet_owner: currentUser.full_name + ` (@${currentUser.username})`, account: "coin", direction: "credit", amount: totalCoins, reason: "topup", reference: `Razorpay Order Top-up: ${pkg.name} (Price ₹${pkg.price_inr})`, balance_after: currentUser.coin_balance + totalCoins, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) }, ...prev]);
    triggerToast(`Coins purchased successfully! Added +${totalCoins} coins.`);
  };

  const handleUnlockPost = (post) => {
    if (!currentUser) return;
    const ok = executeDoubleEntry(currentUser.id, post.creator_id, post.unlock_coins, "store", `Unlocked pay-per-view item #${post.id}`);
    if (ok) { setContentItems(prev => prev.map(p => p.id === post.id ? { ...p, access: "public", likes: p.likes + 1 } : p)); triggerToast("Premium content unlocked!"); }
  };

  const handleSubscribeCreator = (tier) => {
    if (!currentUser) return;
    const ok = executeDoubleEntry(currentUser.id, tier.creator_id, tier.coins_per_month, "subscription", `Joined ${tier.name} monthly subscription tier`);
    if (ok) { setFanActiveSubs(prev => [...prev, tier.id]); triggerToast(`Subscribed to ${tier.name} tier successfully!`); }
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!fanChatInput || !currentUser) return;
    const cost = 5;
    if (currentUser.coin_balance < cost) { triggerToast("Insufficient coins! Top up wallet to chat."); return; }
    const ok = executeDoubleEntry(currentUser.id, selectedCreatorId, cost, "chat", `1:1 chat message sent to Creator ID #${selectedCreatorId}`);
    if (ok) {
      setFanActiveChatMessages(prev => [...prev, { sender: "fan", text: fanChatInput }]);
      setFanChatInput("");
      setTimeout(() => { setFanActiveChatMessages(prev => [...prev, { sender: "creator", text: "Thank you for the message! Tell me more..." }]); }, 1000);
    }
  };

  const handleSendVirtualGift = (gift) => {
    if (!currentUser) return;
    const ok = executeDoubleEntry(currentUser.id, selectedCreatorId, gift.coins, "gift", `Sent ${gift.name} virtual gift`);
    if (ok) {
      if (selectedCreatorId === 2) setCreatorGiftsInventory(prev => ({ ...prev, [gift.id]: (prev[gift.id] || 0) + 1 }));
      setFanActiveChatMessages(prev => [...prev, { sender: "fan", text: `🎁 Sent Gift: ${gift.name} ${gift.icon}` }]);
      triggerToast(`Sent gift ${gift.name}! Spent ${gift.coins} coins.`);
    }
  };

  const handleSpinWheel = () => {
    if (isSpinning || !currentUser) return;
    const cost = 10;
    if (currentUser.coin_balance < cost) { triggerToast("Wheel spin costs 10 coins!"); return; }
    setIsSpinning(true);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, coin_balance: u.coin_balance - cost } : u));
    setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance - cost } : null);
    const randomDeg = Math.floor(Math.random() * 360) + 720;
    setSpinRotation(prev => prev + randomDeg);
    setTimeout(() => {
      setIsSpinning(false);
      const awards = [50, 0, 100, 5, 20, 0, 200, 10];
      const win = awards[Math.floor(Math.random() * awards.length)];
      if (win > 0) {
        setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, coin_balance: u.coin_balance + win } : u));
        setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance + win } : null);
        const txId = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
        setLedgerLogs(prev => [{ id: txId, wallet_owner: currentUser.full_name + ` (@${currentUser.username})`, account: "coin", direction: "credit", amount: win, reason: "reward", reference: "Won coins on Daily Spin interactive wheel", balance_after: currentUser.coin_balance - cost + win, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) }, ...prev]);
        triggerToast(`Congratulations! You won +${win} coins!`);
      } else { triggerToast("Better luck next time!"); }
    }, 3000);
  };

  const handleApplyReferral = (e) => {
    e.preventDefault();
    if (!referralInput || !currentUser) return;
    const code = referralInput.toUpperCase();
    const matchedCreator = users.find(u => u.referral_code === code);
    if (matchedCreator) {
      setUsers(prev => prev.map(u => { if (u.id === currentUser.id) return { ...u, coin_balance: u.coin_balance + 50 }; if (u.id === matchedCreator.id) return { ...u, referred_count: u.referred_count + 1, earnings_balance: u.earnings_balance + 10 }; return u; }));
      setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance + 50 } : null);
      const txId = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
      setLedgerLogs(prev => [{ id: txId, wallet_owner: currentUser.full_name + ` (@${currentUser.username})`, account: "coin", direction: "credit", amount: 50, reason: "reward", reference: `Referral code reward applied: ${code}`, balance_after: currentUser.coin_balance + 50, created_at: new Date().toISOString().replace("T", " ").slice(0, 16) }, ...prev]);
      setReferralInput("");
      triggerToast("Referral code applied! Received +50 free coins.");
    } else { triggerToast("Invalid referral code!"); }
  };

  const handleInitiateCall = (type) => {
    if (!currentUser) return;
    const rate = type === "audio" ? 15 : 30;
    if (currentUser.coin_balance < rate) { triggerToast(`Calls cost ${rate} coins/minute! Insufficient balance.`); return; }
    setActiveCallSimulator({ type, active: true, creatorName: "Lila Thompson" });
    triggerToast("Initializing ZegoCloud secure connection tokens...");
  };

  const handleEndCall = () => {
    if (!activeCallSimulator || !currentUser) return;
    const elapsedMinutes = Math.max(1, Math.ceil(callDuration / 60));
    const rate = activeCallSimulator.type === "audio" ? 15 : 30;
    const cost = rate * elapsedMinutes;
    executeDoubleEntry(currentUser.id, 2, cost, "call", `Completed ${activeCallSimulator.type} call of ${elapsedMinutes} minutes`);
    setActiveCallSimulator(null);
    triggerToast(`Call ended. Charged ${cost} coins for ${elapsedMinutes} min.`);
  };

  // ─── Context Value ───────────────────────────────────────────────────────────
  const value = {
    // State
    users, setUsers, kycRequests, setKycRequests, coinPackages, ledgerLogs, setLedgerLogs,
    withdrawals, setWithdrawals, pricingRules, contentItems, setContentItems,
    gifts, battles, setBattles, storeItems, setStoreItems, banners, setBanners,
    tutorials, appThemes, setAppThemes, supportTickets, setSupportTickets,
    categories, setCategories, badWordsList, setBadWordsList, aiLogs, setAiLogs,
    broadcastMessages, setBroadcastMessages, matchCriteria, setMatchCriteria,
    creatorActivityLogs, fanConnections, setFanConnections,
    creatorPaidDMs, setCreatorPaidDMs, voiceRequests, setVoiceRequests,
    shoutoutRequests, setShoutoutRequests, creatorTiers, setCreatorTiers,
    creatorGiftsInventory, setCreatorGiftsInventory,
    currentUser, setCurrentUser, isHydrated,
    loginUsername, setLoginUsername, loginPassword, setLoginPassword,
    loginRole, setLoginRole, toastMessage,
    adminTab, setAdminTab, creatorTab, setCreatorTab, fanTab, setFanTab,
    newPostCaption, setNewPostCaption, newPostType, setNewPostType,
    newPostAccess, setNewPostAccess, newPostCoins, setNewPostCoins,
    newPostTier, setNewPostTier, newPostMediaUrl, setNewPostMediaUrl,
    selectedCreatorId, setSelectedCreatorId,
    fanActiveChatMessages, setFanActiveChatMessages, fanChatInput, setFanChatInput,
    isLiveActive, setIsLiveActive, liveChatMsgs, setLiveChatMsgs,
    liveChatInput, setLiveChatInput, liveViewerCount,
    spinRotation, isSpinning,
    newCatName, setNewCatName, newCatSlug, setNewCatSlug,
    newBannerTitle, setNewBannerTitle, newBannerUrl, setNewBannerUrl,
    newBannerPlacement, setNewBannerPlacement,
    newStoreName, setNewStoreName, newStoreKind, setNewStoreKind, newStoreCoins, setNewStoreCoins,
    adminReplyText, setAdminReplyText, pushTitle, setPushTitle, pushBody, setPushBody,
    pushAudience, setPushAudience, newBadWord, setNewBadWord,
    broadcastTitle, setBroadcastTitle, broadcastBody, setBroadcastBody, broadcastAud, setBroadcastAud,
    kycHolderName, setKycHolderName, kycBankAcc, setKycBankAcc, kycIfsc, setKycIfsc,
    kycUpiId, setKycUpiId, kycPanDoc, setKycPanDoc,
    payoutRequestCoins, setPayoutRequestCoins, payoutMethod, setPayoutMethod,
    referralInput, setReferralInput, connectionsSearch, setConnectionsSearch,
    activeCallSimulator, setActiveCallSimulator, callDuration,
    fanActiveSubs, setFanActiveSubs,
    // Handlers
    triggerToast, addCreatorActivityLog, executeDoubleEntry,
    handleSignIn, handleQuickLogin, handleLogout,
    handleKycAction, handleWithdrawalAction, handleSaveDefaultPricing,
    handleCreateCategory, handleCreateBanner, handleCreateStoreItem, handleResolveTicket,
    handleCreatorAvailability, handleLiquidateGifts, handleAnswerPaidDM,
    handleDeliverVoiceNote, handleShoutoutStatus, handleCreatorCreatePost,
    handleCreatorCreateStoreItem, handleSubmitCreatorKyc, handleRequestPayout,
    handleSendLiveMessage, handleBattlePoints, handleCreatorGoLive, handleCreatorLiveGiftSimulate,
    handleBuyCoins, handleUnlockPost, handleSubscribeCreator,
    handleSendChatMessage, handleSendVirtualGift, handleSpinWheel,
    handleApplyReferral, handleInitiateCall, handleEndCall,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
