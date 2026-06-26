import React from "react";
import { Users, DollarSign, MessageSquare, TrendingUp, Flame, Eye } from "lucide-react";
import { useApp } from "../../context/AppContext";

const CreatorOverview = () => {
  const {
    currentUser, contentItems, creatorPaidDMs, voiceRequests, shoutoutRequests,
    creatorActivityLogs, ledgerLogs
  } = useApp();

  if (!currentUser) return null;
  const myContent = contentItems.filter(c => c.creator_id === currentUser.id);
  const pendingRequests = creatorPaidDMs.filter(d => !d.is_answered).length +
    voiceRequests.filter(v => !v.is_delivered).length +
    shoutoutRequests.filter(s => s.status !== "delivered").length;

  const myLedger = ledgerLogs.filter(l => l.wallet_owner.includes(currentUser.username)).slice(0, 5);

  const metrics = [
    { label: "Total Fans & Followers", value: (currentUser.instagram_followers + currentUser.youtube_subscribers).toLocaleString(), icon: Users, color: "#6366f1" },
    { label: "Earnings Balance", value: `₹${currentUser.earnings_balance}`, icon: DollarSign, color: "#10b981" },
    { label: "Active Fan Requests", value: `${pendingRequests} Pending`, icon: MessageSquare, color: "#ec4899" },
    { label: "Published Content", value: myContent.length, icon: Eye, color: "#f59e0b" },
    { label: "Total Views", value: myContent.reduce((s, c) => s + c.views, 0).toLocaleString(), icon: TrendingUp, color: "#06b6d4" },
    { label: "Referral Earnings", value: `+${currentUser.referral_earnings}c`, icon: Flame, color: "#f97316" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {metrics.map((m, i) => (
          <div key={i} className="frosted-card" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", color: "var(--text-secondary)", fontWeight: 600 }}>{m.label}</span>
              <m.icon size={16} style={{ color: m.color }} />
            </div>
            <div style={{ fontSize: "26px", fontWeight: 800 }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Ledger */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Recent Earnings Transactions</h3>
        {myLedger.length === 0 ? (
          <p style={{ color: "#94a3b8", fontSize: "13px" }}>No transactions yet.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>
                <th style={{ padding: "8px" }}>TXN ID</th>
                <th style={{ padding: "8px" }}>Reason</th>
                <th style={{ padding: "8px" }}>Direction</th>
                <th style={{ padding: "8px", textAlign: "right" }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {myLedger.map(l => (
                <tr key={l.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "12px" }}>
                  <td style={{ padding: "10px", fontFamily: "monospace", color: "#6366f1" }}>{l.id}</td>
                  <td style={{ padding: "10px" }}>{l.reason}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ padding: "2px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: 700, backgroundColor: l.direction === "credit" ? "#dcfce7" : "#fee2e2", color: l.direction === "credit" ? "#15803d" : "#ef4444" }}>{l.direction}</span>
                  </td>
                  <td style={{ padding: "10px", textAlign: "right", fontWeight: 700, color: l.direction === "credit" ? "#10b981" : "#ef4444" }}>
                    {l.direction === "credit" ? "+" : "-"}{l.amount}c
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Activity Log */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Creator Audit Trail</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {creatorActivityLogs.filter(l => l.creator_id === currentUser.id).slice(0, 8).map(l => (
            <div key={l.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", backgroundColor: "rgba(255,255,255,0.4)", borderRadius: "10px", fontSize: "13px" }}>
              <span>{l.action}</span>
              <span style={{ color: "#94a3b8", fontSize: "11px", whiteSpace: "nowrap", marginLeft: "12px" }}>{l.timestamp}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreatorOverview;
