import React from "react";
import { useApp } from "../../context/AppContext";

const AdminCreators = () => {
  const { users } = useApp();
  const creators = users.filter(u => u.role === "creator");

  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>Creators Database</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Registered creator accounts directory.</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>
              <th style={{ padding: "12px" }}>Creator</th>
              <th style={{ padding: "12px" }}>Country</th>
              <th style={{ padding: "12px" }}>Instagram Followers</th>
              <th style={{ padding: "12px" }}>YouTube Subs</th>
              <th style={{ padding: "12px" }}>Earnings Balance</th>
              <th style={{ padding: "12px" }}>Availability</th>
              <th style={{ padding: "12px" }}>Verified</th>
            </tr>
          </thead>
          <tbody>
            {creators.map(c => (
              <tr key={c.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "13px" }}>
                <td style={{ padding: "14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img src={c.avatar} alt={c.full_name} style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />
                    <div>
                      <div style={{ fontWeight: 600 }}>{c.full_name}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>@{c.username}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px" }}>{c.country}</td>
                <td style={{ padding: "14px", fontWeight: 600 }}>{c.instagram_followers.toLocaleString()}</td>
                <td style={{ padding: "14px", fontWeight: 600 }}>{c.youtube_subscribers.toLocaleString()}</td>
                <td style={{ padding: "14px", fontWeight: 700, color: "#10b981" }}>₹{c.earnings_balance}</td>
                <td style={{ padding: "14px" }}>
                  <span style={{
                    padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700,
                    backgroundColor: c.availability === "available" ? "#dcfce7" : "#fee2e2",
                    color: c.availability === "available" ? "#15803d" : "#ef4444"
                  }}>{c.availability.toUpperCase()}</span>
                </td>
                <td style={{ padding: "14px" }}>
                  <span style={{
                    padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700,
                    backgroundColor: c.is_verified_creator ? "#dcfce7" : "#fef3c7",
                    color: c.is_verified_creator ? "#15803d" : "#d97706"
                  }}>{c.is_verified_creator ? "✓ Verified" : "Pending"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCreators;
