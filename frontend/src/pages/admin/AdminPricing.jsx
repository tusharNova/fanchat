import React from "react";
import { useApp } from "../../context/AppContext";

const AdminPricing = () => {
  const { pricingRules, coinPackages, handleSaveDefaultPricing } = useApp();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>Global Interaction Pricing Rules</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Set default coin rates for different interaction types across all creators.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px" }}>
          {pricingRules.map(rule => (
            <div key={rule.interaction_type} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "20px" }}>
              <h4 style={{ fontWeight: 700, marginBottom: "12px", textTransform: "capitalize" }}>
                {rule.interaction_type.replace(/_/g, " ")}
              </h4>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <input
                  type="number"
                  defaultValue={rule.coins}
                  id={`pricing-${rule.interaction_type}`}
                  className="glass-input"
                  style={{ width: "100px", padding: "8px" }}
                />
                <span style={{ fontSize: "14px", fontWeight: 600 }}>coins</span>
                <button
                  onClick={() => {
                    const el = document.getElementById(`pricing-${rule.interaction_type}`);
                    handleSaveDefaultPricing(rule.interaction_type, Number(el.value));
                  }}
                  style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontWeight: 600, cursor: "pointer", fontSize: "13px" }}
                >Save</button>
              </div>
              <p style={{ fontSize: "11px", color: "#64748b", marginTop: "8px" }}>
                Platform Commission: {rule.commission_percent}%
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Coin Recharge Packages</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {coinPackages.map(pkg => (
            <div key={pkg.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "20px", textAlign: "center" }}>
              <h4 style={{ fontWeight: 700, marginBottom: "8px" }}>{pkg.name}</h4>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "#6366f1" }}>{pkg.coins}</div>
              <div style={{ fontSize: "12px", color: "#64748b" }}>coins</div>
              {pkg.bonus_coins > 0 && <div style={{ fontSize: "12px", color: "#10b981", fontWeight: 700, marginTop: "4px" }}>+{pkg.bonus_coins} bonus</div>}
              <div style={{ fontSize: "16px", fontWeight: 700, marginTop: "12px", color: "#1e293b" }}>₹{pkg.price_inr}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPricing;
