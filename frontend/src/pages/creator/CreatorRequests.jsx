import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorRequests = () => {
  const { voiceRequests, shoutoutRequests, handleDeliverVoiceNote, handleShoutoutStatus } = useApp();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Voice Notes */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Voice Note Requests</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Record personalized voice messages for fans.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {voiceRequests.map(v => (
            <div key={v.id} style={{ border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: 700 }}>Fan: {v.fan_name}</span>
                <span style={{ fontSize: "12px", backgroundColor: "#dcfce7", color: "#15803d", padding: "2px 8px", borderRadius: "8px", fontWeight: 700 }}>+{v.coins_spent} coins</span>
              </div>
              <p style={{ fontSize: "14px", color: "#475569", marginBottom: "16px" }}>Prompt: "{v.prompt}"</p>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  disabled={v.is_delivered}
                  onClick={() => handleDeliverVoiceNote(v.id)}
                  style={{ backgroundColor: v.is_delivered ? "#f1f5f9" : "#6366f1", color: v.is_delivered ? "#94a3b8" : "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", cursor: v.is_delivered ? "default" : "pointer", fontWeight: 600, fontSize: "12px" }}
                >
                  {v.is_delivered ? "Audio Record Sent ✓" : "Record & Upload Audio"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Shoutouts */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Video Shoutout Requests</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Personalized video greetings — birthdays, congratulations.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {shoutoutRequests.map(s => (
            <div key={s.id} style={{ border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700 }}>Fan: {s.fan_name}</span>
                <span style={{ textTransform: "uppercase", fontSize: "10px", fontWeight: 700, padding: "2px 8px", borderRadius: "6px",
                  backgroundColor: s.status === "delivered" ? "#dcfce7" : s.status === "declined" ? "#fee2e2" : s.status === "accepted" ? "#dbeafe" : "#fef3c7",
                  color: s.status === "delivered" ? "#15803d" : s.status === "declined" ? "#ef4444" : s.status === "accepted" ? "#1e40af" : "#d97706"
                }}>{s.status}</span>
              </div>
              <p style={{ fontSize: "13px", marginTop: "8px" }}><strong>Occasion:</strong> {s.occasion}</p>
              <p style={{ fontSize: "12px", color: "#64748b", marginTop: "2px" }}><strong>Instructions:</strong> "{s.instructions}"</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
                <span style={{ fontWeight: 700, color: "#10b981" }}>Fee: +{s.coins_spent} Coins</span>
                {s.status === "requested" && (
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button onClick={() => handleShoutoutStatus(s.id, "accepted")} style={{ backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 10px", fontWeight: 600, cursor: "pointer", fontSize: "12px" }}>Accept</button>
                    <button onClick={() => handleShoutoutStatus(s.id, "declined")} style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 10px", fontWeight: 600, cursor: "pointer", fontSize: "12px" }}>Decline</button>
                  </div>
                )}
                {s.status === "accepted" && (
                  <button onClick={() => handleShoutoutStatus(s.id, "delivered")} style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 12px", fontWeight: 600, cursor: "pointer", fontSize: "12px" }}>Upload Shoutout Video</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreatorRequests;
