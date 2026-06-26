import React from "react";
import { Coins, LogOut } from "lucide-react";
import { useApp } from "../../context/AppContext";
import FanBottomNav from "../../components/fan/FanBottomNav";
import FanHome from "./FanHome";
import FanFeeds from "./FanFeeds";
import FanChat from "./FanChat";
import FanLiveArena from "./FanLiveArena";
import FanWallet from "./FanWallet";

const tabMap = {
  home: FanHome,
  feeds_subs: FanFeeds,
  chat_store: FanChat,
  live_arena: FanLiveArena,
  wallet_games: FanWallet,
};

const tabTitles = {
  home: "Home Discovery",
  feeds_subs: "Premium Feeds",
  chat_store: "Priority Chats & Gifts",
  live_arena: "Live Arena",
  wallet_games: "Spin Wheel & Wallet",
};

const tabDescriptions = {
  home: "Interact with your favorite creators, purchase frames, and join battles",
  feeds_subs: "View exclusive creator content and subscribe to monthly membership tiers",
  chat_store: "Engage in priority 1:1 chat and send virtual gifts to your favorite stars",
  live_arena: "Watch live creator battles and vote for your favorite contenders in real time",
  wallet_games: "Top up your coin balances, play lucky spin games, and apply referrals",
};

const FanDashboard = () => {
  const { fanTab, currentUser, handleLogout } = useApp();
  const ActiveTab = tabMap[fanTab] || FanHome;

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--bg-primary)", display: "flex", flexDirection: "column" }}>
      {/* Scrollable Container with padding for bottom nav */}
      <div style={{ flexGrow: 1, padding: "40px 40px 100px", overflowY: "auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)" }}>
              {tabTitles[fanTab] || "Fan Lobby"}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "4px" }}>
              {tabDescriptions[fanTab] || "Welcome to the fan club portal"}
            </p>
          </div>
          
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            {/* Wallet Balance */}
            <div className="frosted-card" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 20px", color: "#db2777", borderRadius: "14px", fontWeight: 700, border: "1px solid rgba(251, 207, 232, 0.4)", boxShadow: "none", margin: 0 }}>
              <Coins size={16} /> Coin Balance: {currentUser?.coin_balance || 0} c
            </div>
            
            {/* Avatar & Logout */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", borderLeft: "1px solid rgba(0,0,0,0.08)", paddingLeft: "16px" }}>
              <img src={currentUser?.avatar} alt="fan" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "2px solid rgba(236, 72, 153, 0.2)" }} />
              <div style={{ display: "none", sm: "block" }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>{currentUser?.full_name}</div>
              </div>
              <button
                onClick={handleLogout}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#ef4444",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "8px 12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: "12px",
                  boxShadow: "0 4px 12px rgba(239, 68, 68, 0.15)"
                }}
              >
                <LogOut size={12} style={{ marginRight: "4px" }} /> Log Out
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Content */}
        <div>
          <ActiveTab />
        </div>
      </div>

      {/* Fixed Bottom Navigation */}
      <FanBottomNav />
    </div>
  );
};

export default FanDashboard;
