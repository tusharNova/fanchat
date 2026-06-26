import React from "react";
import { Bell, CheckCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

const CreatorAdminAlerts = () => {
  const {
    currentUser,
    broadcastMessages,
    addCreatorActivityLog,
    triggerToast
  } = useApp();

  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Official Admin Announcements & Alerts</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "24px" }}>Urgent system alerts, policy changes, and broadcast dispatches sent directly by Fanchat administration.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {broadcastMessages
          .filter(msg => msg.audience === "all" || msg.audience === "creator")
          .map(msg => (
            <div key={msg.id} style={{ display: "flex", gap: "16px", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "20px", backgroundColor: "#f8fafc" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "12px", backgroundColor: "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", color: "#ef4444", flexShrink: 0 }}>
                <Bell size={20} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                  <h4 style={{ fontWeight: 700, fontSize: "15px", color: "#0f172a" }}>{msg.title}</h4>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>{msg.timestamp}</span>
                </div>
                <p style={{ fontSize: "13px", color: "#334155", lineHeight: 1.5, marginBottom: "16px" }}>{msg.body}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "11px", backgroundColor: "#e2e8f0", color: "#475569", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>
                    Target: {msg.audience.toUpperCase()}
                  </span>
                  <button
                    onClick={() => {
                      if (currentUser) {
                        addCreatorActivityLog(currentUser.id, `Acknowledged admin announcement: "${msg.title}"`);
                      }
                      triggerToast("Announcement marked as read and acknowledged.");
                    }}
                    style={{ padding: "6px 12px", backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "8px", fontSize: "11px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                  >
                    <CheckCircle size={12} /> Acknowledge Alert
                  </button>
                </div>
              </div>
            </div>
          ))}
        {broadcastMessages.filter(msg => msg.audience === "all" || msg.audience === "creator").length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 0", color: "#94a3b8" }}>
            <Bell size={36} style={{ marginBottom: "12px", opacity: 0.5 }} />
            <div style={{ fontSize: "14px", fontWeight: 600 }}>No system broadcasts received yet.</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatorAdminAlerts;
