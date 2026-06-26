import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorSubscriptions = () => {
  const { creatorTiers, setCreatorTiers, currentUser, addCreatorActivityLog, triggerToast } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Tiered Subscription Configurations</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Configure monthly coin rates and perks for each subscription level.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        {creatorTiers.map(tier => (
          <div key={tier.id} className="frosted-card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h4 style={{ fontWeight: 700, fontSize: "16px" }}>{tier.name} Tier</h4>
              <span style={{ fontSize: "11px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "2px 8px", borderRadius: "8px", fontWeight: 700 }}>Tier #{tier.id}</span>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center", margin: "16px 0" }}>
              <input
                type="number"
                value={tier.coins_per_month}
                onChange={e => setCreatorTiers(prev => prev.map(t => t.id === tier.id ? { ...t, coins_per_month: Number(e.target.value) } : t))}
                className="glass-input"
                style={{ width: "90px", padding: "8px", fontWeight: 700 }}
              />
              <span style={{ fontSize: "14px", fontWeight: 600 }}>coins / month</span>
            </div>
            <div>
              <label style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-secondary)" }}>Level Perks</label>
              <textarea
                value={tier.perks}
                onChange={e => setCreatorTiers(prev => prev.map(t => t.id === tier.id ? { ...t, perks: e.target.value } : t))}
                className="glass-input"
                style={{ width: "100%", height: "60px", padding: "8px", fontSize: "12px", resize: "none", marginTop: "4px" }}
              />
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          if (currentUser) addCreatorActivityLog(currentUser.id, "Subscription tier rates adjusted.");
          triggerToast("Subscription tiers saved!");
        }}
        style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", padding: "12px 24px", fontWeight: 600, cursor: "pointer", marginTop: "24px" }}
      >
        Save Tier Adjustments
      </button>
    </div>
  );
};

export default CreatorSubscriptions;
