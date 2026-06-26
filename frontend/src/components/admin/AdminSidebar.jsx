import React from "react";
import {
  Grid, Users, Shield, Tv, Settings, Coins, Gift, DollarSign, TrendingUp,
  Layers, Layout, BookOpen, AlertTriangle, Send, UserCheck, Cpu, LogOut
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import FanchatLogo from "../FanchatLogo";

const AdminSidebar = () => {
  const { adminTab, setAdminTab, currentUser, handleLogout } = useApp();

  const NavBtn = ({ tab, icon: Icon, label }) => (
    <button
      onClick={() => setAdminTab(tab)}
      className={`sidebar-menu-btn-frosted ${adminTab === tab ? "active" : ""}`}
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
            <h2 style={{ fontSize: "22px", fontWeight: 800, background: "linear-gradient(90deg, #6366f1 0%, #ec4899 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>fanchat.</h2>
          </div>
          <span style={{ fontSize: "10px", color: "var(--text-secondary)", textTransform: "uppercase", fontWeight: 700, letterSpacing: "1px", marginLeft: "46px", display: "block" }}>Admin Console</span>
        </div>

        {/* Operations */}
        <div className="sidebar-header-label">Operations</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <NavBtn tab="overview" icon={Grid} label="Dashboard Overview" />
          <NavBtn tab="creators" icon={Users} label="Creators Database" />
          <NavBtn tab="kyc" icon={Shield} label="KYC Verification" />
          <NavBtn tab="users" icon={Users} label="Users Directory" />
          <NavBtn tab="live_monitor" icon={Tv} label="Monitor Live Rooms" />
        </div>

        {/* Money Controls */}
        <div className="sidebar-header-label">Money Controls</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <NavBtn tab="pricing" icon={Settings} label="Coins & Pricing" />
          <NavBtn tab="recharge" icon={Coins} label="Recharge Packs" />
          <NavBtn tab="gifts" icon={Gift} label="Gift Catalogue" />
          <NavBtn tab="payouts" icon={DollarSign} label="Payouts / Withdrawals" />
          <NavBtn tab="ledger" icon={TrendingUp} label="Global Ledger" />
        </div>

        {/* Content & System */}
        <div className="sidebar-header-label">Content & System</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <NavBtn tab="categories" icon={Layers} label="Manage Categories" />
          <NavBtn tab="banners" icon={Layout} label="Promotional Banners" />
          <NavBtn tab="tutorials" icon={BookOpen} label="Tutorial Videos" />
          <NavBtn tab="reports" icon={AlertTriangle} label="Reports & Feedbacks" />
          <NavBtn tab="push_composer" icon={Send} label="Push Composer" />
          <NavBtn tab="sub_admins" icon={UserCheck} label="Sub-Admins Permissions" />
          <NavBtn tab="ai_moderation" icon={Shield} label="AI Content Guard" />
          <NavBtn tab="communication" icon={Send} label="Dispatch & Broadcasts" />
          <NavBtn tab="random_connect" icon={Users} label="Matching Engine Config" />
          <NavBtn tab="themes_manager" icon={Layout} label="Chat Themes Scheduler" />
          <NavBtn tab="system_settings" icon={Cpu} label="System Settings" />
        </div>
      </div>

      {/* User & Logout */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginTop: "32px", borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src={currentUser?.avatar} alt="admin" style={{ width: "36px", height: "36px", borderRadius: "50%", border: "2px solid rgba(99,102,241,0.2)" }} />
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text-primary)" }}>{currentUser?.full_name}</div>
            <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>SuperAdmin</div>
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

export default AdminSidebar;
