import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorGifts = () => {
  const {
    gifts,
    creatorGiftsInventory,
    handleLiquidateGifts
  } = useApp();

  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Received Virtual Gifts Inventory</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Convert received emoji tokens sent by fans in streams or chats into withdrawable creator coins.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", marginBottom: "24px" }}>
        {gifts.map(g => {
          const count = creatorGiftsInventory[g.id] || 0;
          return (
            <div key={g.id} style={{ border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", textAlign: "center", backgroundColor: "#fff" }}>
              <div style={{ fontSize: "40px" }}>{g.icon}</div>
              <h4 style={{ fontWeight: 700, fontSize: "15px", marginTop: "12px" }}>{g.name}</h4>
              <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>Coins Value: {g.coins} coins</div>
              <div style={{ fontSize: "24px", fontWeight: 800, color: "#6366f1", marginTop: "16px" }}>{count} Received</div>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleLiquidateGifts}
        style={{
          backgroundColor: "#10b981",
          color: "#fff",
          border: "none",
          borderRadius: "12px",
          padding: "14px 28px",
          fontWeight: 700,
          cursor: "pointer",
          fontSize: "14px"
        }}
      >
        Liquidate All to Earnings Balance
      </button>
    </div>
  );
};

export default CreatorGifts;
