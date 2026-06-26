import React from "react";
import { useApp } from "../../context/AppContext";

const AdminUsers = () => {
  const { users } = useApp();
  const fans = users.filter(u => u.role === "fan");
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>Fan Users Directory</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>All registered fan accounts on the platform.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>
            <th style={{ padding: "12px" }}>User</th>
            <th style={{ padding: "12px" }}>Country</th>
            <th style={{ padding: "12px" }}>Coin Balance</th>
            <th style={{ padding: "12px" }}>Referrals</th>
            <th style={{ padding: "12px" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {fans.map(u => (
            <tr key={u.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "13px" }}>
              <td style={{ padding: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img src={u.avatar} alt={u.full_name} style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover" }} />
                  <div>
                    <div style={{ fontWeight: 600 }}>{u.full_name}</div>
                    <div style={{ fontSize: "11px", color: "#64748b" }}>@{u.username}</div>
                  </div>
                </div>
              </td>
              <td style={{ padding: "14px" }}>{u.country}</td>
              <td style={{ padding: "14px", fontWeight: 700, color: "#6366f1" }}>{u.coin_balance} coins</td>
              <td style={{ padding: "14px" }}>{u.referred_count} fans</td>
              <td style={{ padding: "14px" }}>
                <span style={{ padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, backgroundColor: "#dcfce7", color: "#15803d" }}>ACTIVE</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
