import React from "react";
import { useApp } from "../../context/AppContext";

const AdminGifts = () => {
  const { gifts } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Virtual Gift Catalogue</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "24px" }}>All available virtual gifts fans can send to creators during streams and chats.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px" }}>
        {gifts.map(g => (
          <div key={g.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "20px", padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>{g.icon}</div>
            <h4 style={{ fontWeight: 700, marginBottom: "8px" }}>{g.name}</h4>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#f59e0b" }}>{g.coins} coins</div>
            <div style={{ marginTop: "12px" }}>
              <span style={{ padding: "3px 12px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, backgroundColor: g.is_active ? "#dcfce7" : "#fee2e2", color: g.is_active ? "#15803d" : "#ef4444" }}>{g.is_active ? "Active" : "Disabled"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGifts;
