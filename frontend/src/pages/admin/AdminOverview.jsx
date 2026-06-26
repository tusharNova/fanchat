import React from "react";
import {
  Users, DollarSign, TrendingUp, Activity, Eye, Coins, Star,
  Shield, CheckCircle, Clock, XCircle
} from "lucide-react";
import { useApp } from "../../context/AppContext";

const AdminOverview = () => {
  const { users, kycRequests, withdrawals, ledgerLogs, contentItems, battles } = useApp();

  const creators = users.filter(u => u.role === "creator");
  const fans = users.filter(u => u.role === "fan");
  const totalEarnings = ledgerLogs.filter(l => l.direction === "credit" && l.account === "earnings").reduce((s, l) => s + l.amount, 0);
  const pendingKyc = kycRequests.filter(k => k.status === "pending").length;
  const pendingPayouts = withdrawals.filter(w => w.status === "pending").length;

  const metrics = [
    { label: "Total Creators", value: creators.length, icon: Star, color: "#ec4899", bg: "rgba(236,72,153,0.08)" },
    { label: "Fan Members", value: fans.length, icon: Users, color: "#06b6d4", bg: "rgba(6,182,212,0.08)" },
    { label: "Platform Revenue", value: `₹${totalEarnings.toLocaleString()}`, icon: DollarSign, color: "#10b981", bg: "rgba(16,185,129,0.08)" },
    { label: "Total Ledger Entries", value: ledgerLogs.length, icon: TrendingUp, color: "#6366f1", bg: "rgba(99,102,241,0.08)" },
    { label: "Active Content Posts", value: contentItems.length, icon: Eye, color: "#f59e0b", bg: "rgba(245,158,11,0.08)" },
    { label: "KYC Pending", value: pendingKyc, icon: Shield, color: "#8b5cf6", bg: "rgba(139,92,246,0.08)" },
    { label: "Pending Payouts", value: pendingPayouts, icon: Activity, color: "#ef4444", bg: "rgba(239,68,68,0.08)" },
    { label: "Active Battles", value: battles.filter(b => b.status === "active").length, icon: Coins, color: "#f97316", bg: "rgba(249,115,22,0.08)" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* KPI Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {metrics.map((m, i) => (
          <div key={i} className="frosted-card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: 600 }}>{m.label}</span>
              <div style={{ backgroundColor: m.bg, borderRadius: "10px", padding: "8px" }}>
                <m.icon size={16} style={{ color: m.color }} />
              </div>
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-primary)" }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Ledger + KYC Queue */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px" }}>
        {/* Recent Transactions */}
        <div className="frosted-card">
          <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Recent Ledger Transactions</h3>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0" }}>
                <th style={{ padding: "8px", textAlign: "left" }}>TXN ID</th>
                <th style={{ padding: "8px", textAlign: "left" }}>Wallet Owner</th>
                <th style={{ padding: "8px", textAlign: "left" }}>Type</th>
                <th style={{ padding: "8px", textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {ledgerLogs.slice(0, 6).map(l => (
                <tr key={l.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "12px" }}>
                  <td style={{ padding: "10px", fontFamily: "monospace", color: "#6366f1" }}>{l.id}</td>
                  <td style={{ padding: "10px", maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.wallet_owner}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ padding: "2px 8px", borderRadius: "8px", fontSize: "10px", fontWeight: 700,
                      backgroundColor: l.direction === "credit" ? "#dcfce7" : "#fee2e2",
                      color: l.direction === "credit" ? "#15803d" : "#ef4444"
                    }}>{l.direction.toUpperCase()}</span>
                  </td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: 700, color: l.direction === "credit" ? "#10b981" : "#ef4444" }}>
                    {l.direction === "credit" ? "+" : "-"}{l.amount}c
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* KYC Queue */}
        <div className="frosted-card">
          <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>KYC Verification Queue</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {kycRequests.slice(0, 5).map(k => (
              <div key={k.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", backgroundColor: "rgba(255,255,255,0.5)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.6)" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "13px" }}>{k.account_holder}</div>
                  <div style={{ fontSize: "11px", color: "#64748b" }}>{k.upi_id}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700,
                  color: k.status === "approved" ? "#15803d" : k.status === "rejected" ? "#ef4444" : "#d97706"
                }}>
                  {k.status === "approved" ? <CheckCircle size={12} /> : k.status === "rejected" ? <XCircle size={12} /> : <Clock size={12} />}
                  {k.status.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Creators table preview */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Top Creators Overview</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0" }}>
              <th style={{ padding: "10px", textAlign: "left" }}>Creator</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Country</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Followers</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Earnings Balance</th>
              <th style={{ padding: "10px", textAlign: "left" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {creators.map(c => (
              <tr key={c.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "13px" }}>
                <td style={{ padding: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img src={c.avatar} alt={c.full_name} style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover" }} />
                    <div>
                      <div style={{ fontWeight: 600 }}>{c.full_name}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>@{c.username}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "12px" }}>{c.country}</td>
                <td style={{ padding: "12px" }}>{(c.instagram_followers + c.youtube_subscribers).toLocaleString()}</td>
                <td style={{ padding: "12px", fontWeight: 700, color: "#10b981" }}>₹{c.earnings_balance}</td>
                <td style={{ padding: "12px" }}>
                  <span style={{ padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700,
                    backgroundColor: c.is_verified_creator ? "#dcfce7" : "#fef3c7",
                    color: c.is_verified_creator ? "#15803d" : "#d97706"
                  }}>{c.is_verified_creator ? "Verified" : "Pending KYC"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOverview;
