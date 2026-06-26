import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorChats = () => {
  const { creatorPaidDMs, handleAnswerPaidDM } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Priority Paid DMs Queue</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Respond to paid fan messages. Earnings credited on answer.</p>
      {creatorPaidDMs.length === 0 ? (
        <p style={{ color: "#94a3b8", textAlign: "center", padding: "40px" }}>No pending paid DMs in queue.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {creatorPaidDMs.map(dm => (
            <div key={dm.id} style={{ border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontWeight: 700, fontSize: "14px" }}>{dm.fan_name}</span>
                  <span style={{ fontSize: "12px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "2px 8px", borderRadius: "8px", fontWeight: 700 }}>+{dm.coins_spent} coins</span>
                </div>
                <p style={{ fontSize: "14px", color: "#475569" }}>{dm.message}</p>
              </div>
              <button
                disabled={dm.is_answered}
                onClick={() => handleAnswerPaidDM(dm.id)}
                style={{ marginLeft: "16px", backgroundColor: dm.is_answered ? "#f1f5f9" : "#6366f1", color: dm.is_answered ? "#94a3b8" : "#fff", border: "none", borderRadius: "10px", padding: "10px 18px", fontWeight: 700, cursor: dm.is_answered ? "default" : "pointer", fontSize: "13px", whiteSpace: "nowrap" }}
              >
                {dm.is_answered ? "✓ Answered" : "Mark as Answered"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CreatorChats;
