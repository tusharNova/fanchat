import React from "react";
import { useApp } from "../../context/AppContext";

const AdminTutorials = () => {
  const { tutorials } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Tutorial Videos</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "24px" }}>Platform onboarding tutorials displayed to fans and creators.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {tutorials.map(t => (
          <div key={t.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                <h4 style={{ fontWeight: 700 }}>{t.title}</h4>
                <span style={{ fontSize: "10px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>{t.audience.toUpperCase()}</span>
              </div>
              <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.5 }}>{t.body}</p>
            </div>
            <span style={{ marginLeft: "20px", padding: "3px 12px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, backgroundColor: t.is_active ? "#dcfce7" : "#fee2e2", color: t.is_active ? "#15803d" : "#ef4444", whiteSpace: "nowrap" }}>{t.is_active ? "Active" : "Hidden"}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTutorials;
