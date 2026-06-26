import React from "react";
import { useApp } from "../../context/AppContext";

const AdminAiModeration = () => {
  const { aiLogs, setAiLogs, badWordsList, setBadWordsList, newBadWord, setNewBadWord, triggerToast } = useApp();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>AI Moderation Configuration</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Configure automatic safety scanners and bad word filters.</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          <div>
            <h4 style={{ fontWeight: 700, fontSize: "14px", marginBottom: "12px" }}>Global Filter Settings</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {["Enable Auto-Moderation Guard", "Auto-delete Profanity Messages", "Image Safety Validation"].map((label, i) => (
                <label key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: 600 }}>
                  <input type="checkbox" defaultChecked={i < 2} /> {label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontWeight: 700, fontSize: "14px", marginBottom: "8px" }}>Blacklisted Words</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
              {badWordsList.map((word, idx) => (
                <span key={idx} style={{ padding: "4px 10px", backgroundColor: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.8)", borderRadius: "8px", fontSize: "12px", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px" }}>
                  {word}
                  <span onClick={() => setBadWordsList(prev => prev.filter(w => w !== word))} style={{ color: "#ef4444", cursor: "pointer", fontWeight: 800 }}>×</span>
                </span>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (!newBadWord) return; setBadWordsList(prev => [...prev, newBadWord]); setNewBadWord(""); triggerToast("Word added to blacklist!"); }} style={{ display: "flex", gap: "8px" }}>
              <input type="text" value={newBadWord} onChange={e => setNewBadWord(e.target.value)} placeholder="Add word..." className="glass-input" style={{ flexGrow: 1 }} />
              <button type="submit" style={{ padding: "8px 16px", backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>Add</button>
            </form>
          </div>
        </div>
      </div>

      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>AI Scanned Content Violation Logs</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", borderBottom: "1px solid #cbd5e1", fontSize: "12px" }}>
              {["Handle", "Violation", "Detail", "Date", "Status", "Action"].map(h => <th key={h} style={{ padding: "10px" }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {aiLogs.map(log => (
              <tr key={log.id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                <td style={{ padding: "10px", fontWeight: 600 }}>{log.user_handle}</td>
                <td style={{ padding: "10px" }}>
                  <span style={{ padding: "2px 8px", borderRadius: "8px", fontSize: "11px", fontWeight: 700, backgroundColor: log.violation_type === "Profanity" ? "#fee2e2" : "#fef3c7", color: log.violation_type === "Profanity" ? "#ef4444" : "#d97706" }}>{log.violation_type}</span>
                </td>
                <td style={{ padding: "10px", fontStyle: "italic" }}>"{log.detail}"</td>
                <td style={{ padding: "10px" }}>{log.timestamp}</td>
                <td style={{ padding: "10px" }}><span style={{ textTransform: "uppercase", fontWeight: 700, fontSize: "11px", color: log.status === "flagged" ? "#ef4444" : "#10b981" }}>{log.status}</span></td>
                <td style={{ padding: "10px" }}>
                  {log.status === "flagged" ? (
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={() => { setAiLogs(prev => prev.map(l => l.id === log.id ? { ...l, status: "allowed" } : l)); triggerToast("Content approved!"); }} style={{ padding: "4px 8px", backgroundColor: "#dcfce7", color: "#15803d", border: "none", borderRadius: "6px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>Allow</button>
                      <button onClick={() => { setAiLogs(prev => prev.map(l => l.id === log.id ? { ...l, status: "deleted" } : l)); triggerToast("Content deleted!"); }} style={{ padding: "4px 8px", backgroundColor: "#fee2e2", color: "#b91c1c", border: "none", borderRadius: "6px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>Delete</button>
                    </div>
                  ) : <span style={{ fontSize: "12px", color: "#64748b" }}>Resolved</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAiModeration;
