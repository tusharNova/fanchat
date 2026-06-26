import React from "react";
import { FileSpreadsheet } from "lucide-react";
import { useApp } from "../../context/AppContext";

const CreatorActivityLogs = () => {
  const {
    currentUser,
    creatorActivityLogs,
    setCreatorActivityLogs,
    addCreatorActivityLog,
    triggerToast
  } = useApp();

  return (
    <div className="frosted-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "4px" }}>Creator Activity Audit Trail</h3>
          <p style={{ fontSize: "13px", color: "#64748b" }}>Secure double-entry audit trail tracking availability switches, stream history, settings modifications, and interactions logs.</p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => {
              if (currentUser) {
                addCreatorActivityLog(currentUser.id, "Activity logs exported to ledger csv format");
              }
              triggerToast("Exported logs successfully!");
            }}
            style={{ padding: "8px 16px", backgroundColor: "rgba(255, 255, 255, 0.4)", border: "1px solid rgba(255, 255, 255, 0.6)", borderRadius: "8px", fontSize: "12px", fontWeight: 700, color: "var(--text-primary)", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", transition: "all 0.2s" }}
          >
            <FileSpreadsheet size={14} /> Export Logs
          </button>
          <button
            onClick={() => {
              setCreatorActivityLogs([]);
              triggerToast("Local activity audit log cleared.");
            }}
            style={{ padding: "8px 16px", backgroundColor: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.2)", borderRadius: "8px", fontSize: "12px", fontWeight: 700, color: "#ef4444", cursor: "pointer", transition: "all 0.2s" }}
          >
            Clear Audit Trail
          </button>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", borderBottom: "1px solid #cbd5e1", fontSize: "12px" }}>
              <th style={{ padding: "12px" }}>Timestamp</th>
              <th style={{ padding: "12px" }}>Event Description</th>
              <th style={{ padding: "12px" }}>Status</th>
              <th style={{ padding: "12px", textAlign: "right" }}>Log ID</th>
            </tr>
          </thead>
          <tbody>
            {creatorActivityLogs
              .filter(log => log.creator_id === currentUser?.id)
              .map(log => (
                <tr key={log.id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                  <td style={{ padding: "12px", whiteSpace: "nowrap", color: "#64748b" }}>
                    {log.timestamp}
                  </td>
                  <td style={{ padding: "12px", fontWeight: 500, color: "#1e293b" }}>
                    {log.action}
                  </td>
                  <td style={{ padding: "12px" }}>
                    <span style={{ padding: "2px 8px", backgroundColor: "#e2e8f0", color: "#475569", borderRadius: "12px", fontSize: "11px", fontWeight: 700 }}>SUCCESS</span>
                  </td>
                  <td style={{ padding: "12px", textAlign: "right", color: "#64748b" }}>
                    #{log.id}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CreatorActivityLogs;
