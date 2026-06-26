import React from "react";
import { useApp } from "../../context/AppContext";

const AdminReports = () => {
  const { supportTickets, adminReplyText, setAdminReplyText, handleResolveTicket } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Platform Support Tickets Desk</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Resolve reported issues from fan users.</p>
      {supportTickets.map(t => (
        <div key={t.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", padding: "16px", borderRadius: "16px", marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700 }}>Ticket #{t.id} from {t.user_handle}</span>
            <span style={{ padding: "2px 8px", borderRadius: "6px", fontSize: "11px", fontWeight: 700, backgroundColor: t.status === "open" ? "#fee2e2" : "#dcfce7", color: t.status === "open" ? "#ef4444" : "#15803d" }}>{t.status.toUpperCase()}</span>
          </div>
          <p style={{ marginTop: "8px", fontSize: "14px" }}><strong>Subject:</strong> {t.subject}</p>
          <p style={{ fontSize: "13px", color: "#64748b" }}>{t.message}</p>
          {t.status === "open" ? (
            <div style={{ display: "flex", gap: "10px", marginTop: "12px" }}>
              <input
                type="text"
                placeholder="Enter resolution response..."
                value={adminReplyText[t.id] || ""}
                onChange={e => setAdminReplyText(prev => ({ ...prev, [t.id]: e.target.value }))}
                className="glass-input"
                style={{ flexGrow: 1 }}
              />
              <button onClick={() => handleResolveTicket(t.id)} style={{ backgroundColor: "#4f46e5", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontWeight: 600, cursor: "pointer" }}>Resolve</button>
            </div>
          ) : (
            <div style={{ marginTop: "8px", backgroundColor: "#f8fafc", padding: "8px", borderRadius: "6px", fontSize: "12px" }}>
              <strong>Resolution response:</strong> {t.response}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminReports;
