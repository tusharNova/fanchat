import React from "react";
import { Cpu, Activity, Globe } from "lucide-react";
import { useApp } from "../../context/AppContext";

const AdminSystemSettings = () => {
  const { appThemes, setAppThemes, matchCriteria, setMatchCriteria, triggerToast } = useApp();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* System Health */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {[
          { icon: Cpu, color: "#4f46e5", label: "Go Gateway Connections", value: "14 WS Connected" },
          { icon: Activity, color: "#2563eb", label: "Redis Caches", value: "Healthy (2ms)" },
          { icon: Globe, color: "#16a34a", label: "Postgres Connection Pool", value: "16 Active Pools" }
        ].map(({ icon: Icon, color, label, value }) => (
          <div key={label} className="frosted-card">
            <Icon size={24} style={{ color, marginBottom: "12px" }} />
            <h4 style={{ fontWeight: 700 }}>{label}</h4>
            <div style={{ fontSize: "22px", fontWeight: 800, marginTop: "12px" }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Platform Themes */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Platform Themes</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
          {appThemes.map(theme => (
            <div key={theme.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "16px" }}>
              <h4 style={{ fontWeight: 700 }}>{theme.name}</h4>
              <div style={{ display: "flex", gap: "8px", margin: "10px 0" }}>
                {[theme.primary_color, theme.secondary_color, theme.background_color].map((c, i) => (
                  <span key={i} style={{ width: "20px", height: "20px", borderRadius: "4px", backgroundColor: c, border: "1px solid #e2e8f0" }} />
                ))}
              </div>
              <span style={{ fontSize: "11px", backgroundColor: theme.is_time_based ? "#fef3c7" : "#dcfce7", color: theme.is_time_based ? "#d97706" : "#15803d", padding: "2px 8px", borderRadius: "8px", fontWeight: 700 }}>
                {theme.is_time_based ? "TIME-BASED" : "STATIC ACTIVE"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Match Engine */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Matching Engine Configuration</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Configure criteria for fan-creator random connections.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
            <input type="checkbox" checked={matchCriteria.autoPair} onChange={e => setMatchCriteria(prev => ({ ...prev, autoPair: e.target.checked }))} />
            Enable Random Connect Lobby
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Default Niche Category</label>
              <select value={matchCriteria.filterCategory} onChange={e => setMatchCriteria(prev => ({ ...prev, filterCategory: e.target.value }))} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
                {["Music", "Gaming", "Fitness", "Astrology"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Minimum Subscriber Level</label>
              <select value={matchCriteria.minTier} onChange={e => setMatchCriteria(prev => ({ ...prev, minTier: e.target.value }))} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
                <option value="">Any User</option>
                <option value="Silver">Silver Only</option>
                <option value="Gold">Gold Only</option>
              </select>
            </div>
          </div>
          <button onClick={() => triggerToast("Matchmaking config updated!")} style={{ padding: "12px", backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", fontWeight: 700, cursor: "pointer", marginTop: "8px" }}>
            Save Matchmaker Config
          </button>
        </div>
      </div>

      {/* Sub-Admin RBAC */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Sub-Admin Permissions & RBAC</h3>
        <div style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "16px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontWeight: 700 }}>Sub-Admin Role: KYC Auditor</span>
            <span style={{ padding: "2px 8px", borderRadius: "6px", backgroundColor: "#e0f2fe", color: "#0369a1", fontSize: "11px", fontWeight: 700 }}>ACTIVE</span>
          </div>
          <div style={{ marginTop: "12px", fontSize: "13px" }}>
            <strong>Permissions:</strong> <code style={{ backgroundColor: "#f8fafc", padding: "2px 6px", borderRadius: "4px" }}>["kyc.approve", "kyc.reject", "support.read"]</code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSystemSettings;
