import React from "react";
import {
  Grid, FileText, MessageSquare, Send, Tv, Flame, Users, Bell,
  Percent, Award, Gift, Zap, Shield, DollarSign, TrendingUp, LogOut
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import FanchatLogo from "../FanchatLogo";

const CreatorSidebar = () => {
  const { creatorTab, setCreatorTab, currentUser, handleLogout } = useApp();

  const NavBtn = ({ tab, icon: Icon, label }) => (
    <button
      onClick={() => setCreatorTab(tab)}
      className={`sidebar-menu-btn-frosted ${creatorTab === tab ? "active" : ""}`}
    >
      <Icon size={16} /> {label}
    </button>
  );

  return (
    <div className="sidebar-frosted" style={{
      width: "280px", color: "var(--text-primary)",
      padding: "24px 16px", display: "flex",
      flexDirection: "column", justifyContent: "space-between",
      height: "100%", overflowY: "auto"
    }}>
      <div>
        {/* Logo */}
        <div style={{ paddingLeft: "8px", marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FanchatLogo size={36} />
            <h2 style={{ fontSize: "22px", fontWeight: 800, background: "linear-gradient(90deg, #ec4899 0%, #6366f1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>fanchat.</h2>
          </div>
          <span style={{ fontSize: "10px", color: "var(--text-secondary)", textTransform: "uppercase", fontWeight: 700, letterSpacing: "1px", marginLeft: "46px", display: "block" }}>Creator Studio</span>
        </div>

        {/* Studio Operations */}
        <div className="sidebar-header-label">Studio Operations</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <NavBtn tab="overview" icon={Grid} label="Studio Overview" />
          <NavBtn tab="content_manager" icon={FileText} label="Content Manager" />
          <NavBtn tab="chats" icon={MessageSquare} label="Priority Paid DMs" />
          <NavBtn tab="custom_requests" icon={Send} label="Custom Requests" />
          <NavBtn tab="live_stream" icon={Tv} label="Go Live Broadcast" />
          <NavBtn tab="battles" icon={Flame} label="Creator Battles" />
          <NavBtn tab="connections" icon={Users} label="My Fans & Connections" />
          <NavBtn tab="admin_alerts" icon={Bell} label="Platform Broadcasts" />
        </div>

        {/* Monetization & Wallet */}
        <div className="sidebar-header-label">Monetization & Wallet</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <NavBtn tab="pricing" icon={Percent} label="Interaction Rates" />
          <NavBtn tab="subscriptions" icon={Award} label="Subscription Tiers" />
          <NavBtn tab="gifts" icon={Gift} label="Virtual Gifts" />
          <NavBtn tab="merch" icon={Zap} label="Creator Store" />
          <NavBtn tab="kyc" icon={Shield} label="KYC Verification" />
          <NavBtn tab="payouts" icon={DollarSign} label="Cash Out Desk" />
          <NavBtn tab="referrals" icon={Users} label="Referrals Hub" />
          <NavBtn tab="activity_logs" icon={TrendingUp} label="Creator Audit Trails" />
        </div>
      </div>

      {/* User & Logout */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "32px", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src={currentUser?.avatar} alt="creator" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "2px solid rgba(236,72,153,0.2)" }} />
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>{currentUser?.full_name}</div>
            <div style={{ fontSize: "11px", color: currentUser?.is_verified_creator ? "#10b981" : "#ef4444", fontWeight: 600 }}>
              {currentUser?.is_verified_creator ? "Verified Creator ✓" : "Verification Pending"}
            </div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "12px", padding: "12px", fontWeight: 600, cursor: "pointer", fontSize: "13px", boxShadow: "0 4px 12px rgba(239,68,68,0.15)" }}
        >
          <LogOut size={14} /> Log Out
        </button>
      </div>
    </div>
  );
};

export default CreatorSidebar;
