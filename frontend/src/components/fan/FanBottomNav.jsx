import React from "react";
import { Home, BookOpen, MessageSquare, Tv, Coins } from "lucide-react";
import { useApp } from "../../context/AppContext";

const FanBottomNav = () => {
  const { fanTab, setFanTab } = useApp();

  const tabs = [
    { id: "home", icon: Home, label: "Discover" },
    { id: "feeds_subs", icon: BookOpen, label: "Feeds" },
    { id: "chat_store", icon: MessageSquare, label: "Chat" },
    { id: "live_arena", icon: Tv, label: "Live" },
    { id: "wallet_games", icon: Coins, label: "Wallet" },
  ];

  return (
    <div style={{
      position: "fixed",
      bottom: 0, left: 0, right: 0,
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(16px)",
      borderTop: "1px solid rgba(255, 255, 255, 0.5)",
      display: "flex",
      justifyContent: "space-around",
      padding: "12px 0 16px",
      zIndex: 20,
      boxShadow: "0 -4px 20px rgba(0,0,0,0.04)"
    }}>
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setFanTab(id)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: fanTab === id ? "#06b6d4" : "var(--text-muted)",
            fontWeight: fanTab === id ? 700 : 500,
            fontSize: "11px",
            transition: "all 0.2s",
            padding: "4px 16px",
            borderRadius: "12px",
            backgroundColor: fanTab === id ? "rgba(6,182,212,0.08)" : "transparent"
          }}
        >
          <Icon size={20} />
          {label}
        </button>
      ))}
    </div>
  );
};

export default FanBottomNav;
