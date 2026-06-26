import React from "react";
import { Search } from "lucide-react";
import { useApp } from "../../context/AppContext";

const CreatorConnections = () => {
  const {
    currentUser,
    fanConnections,
    setFanConnections,
    connectionsSearch,
    setConnectionsSearch,
    addCreatorActivityLog,
    triggerToast
  } = useApp();

  return (
    <div className="frosted-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "4px" }}>My Fans & Connections Directory</h3>
          <p style={{ fontSize: "13px", color: "#64748b" }}>Monitor subscriber levels, interaction values, and reward active fans.</p>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              placeholder="Search fans..."
              value={connectionsSearch}
              onChange={(e) => setConnectionsSearch(e.target.value)}
              className="glass-input"
              style={{ padding: "8px 12px 8px 36px", fontSize: "13px", width: "220px" }}
            />
            <Search size={14} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#64748b" }} />
          </div>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", borderBottom: "1px solid #cbd5e1", fontSize: "12px" }}>
              <th style={{ padding: "12px" }}>Fan Profile</th>
              <th style={{ padding: "12px" }}>Subscription Tier</th>
              <th style={{ padding: "12px" }}>Lifetime Coin Spend</th>
              <th style={{ padding: "12px" }}>Join Date</th>
              <th style={{ padding: "12px" }}>Activity Status</th>
              <th style={{ padding: "12px", textAlign: "right" }}>Interactions</th>
            </tr>
          </thead>
          <tbody>
            {fanConnections
              .filter(fan => fan.name.toLowerCase().includes(connectionsSearch.toLowerCase()) || fan.handle.toLowerCase().includes(connectionsSearch.toLowerCase()))
              .map(fan => (
                <tr key={fan.id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                  <td style={{ padding: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img src={fan.avatar} alt="avatar" style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover" }} />
                      <div>
                        <div style={{ fontWeight: 600 }}>{fan.name}</div>
                        <div style={{ fontSize: "11px", color: "#64748b" }}>{fan.handle}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px" }}>
                    {fan.subscriptionTier !== "None" ? (
                      <span style={{
                        padding: "4px 10px",
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: 700,
                        backgroundColor: fan.subscriptionTier === "Gold" ? "#fef3c7" : "#f3f4f6",
                        color: fan.subscriptionTier === "Gold" ? "#d97706" : "#374151"
                      }}>{fan.subscriptionTier} Tier</span>
                    ) : (
                      <span style={{ color: "#94a3b8", fontSize: "12px" }}>Non-Subscriber</span>
                    )}
                  </td>
                  <td style={{ padding: "12px", fontWeight: 700, color: "#4f46e5" }}>
                    {fan.lifetimeSpend} coins
                  </td>
                  <td style={{ padding: "12px", color: "#64748b" }}>
                    {fan.joinDate}
                  </td>
                  <td style={{ padding: "12px" }}>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "12px",
                      color: fan.lastActive.startsWith("Active 2 mins") || fan.lastActive.startsWith("Active 1 hour") ? "#10b981" : "#64748b"
                    }}>
                      <span style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        backgroundColor: fan.lastActive.startsWith("Active 2 mins") || fan.lastActive.startsWith("Active 1 hour") ? "#10b981" : "#94a3b8"
                      }}></span>
                      {fan.lastActive}
                    </span>
                  </td>
                  <td style={{ padding: "12px", textAlign: "right" }}>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                      <button
                        onClick={() => {
                          if (currentUser) {
                            addCreatorActivityLog(currentUser.id, `Sent private loyalty note to ${fan.name} (${fan.handle})`);
                          }
                          triggerToast(`Loyalty note dispatched to ${fan.name}!`);
                        }}
                        style={{ padding: "6px 12px", backgroundColor: "#e0e7ff", color: "#4f46e5", border: "none", borderRadius: "8px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}
                      >
                        Send Loyalty Perk
                      </button>
                      <button
                        onClick={() => {
                          setFanConnections(prev => prev.map(f => {
                            if (f.id === fan.id) {
                              const nextTier = f.subscriptionTier === "None" ? "Silver" : (f.subscriptionTier === "Silver" ? "Gold" : "None");
                              if (currentUser) {
                                addCreatorActivityLog(currentUser.id, `Manually adjusted subscription tier for ${fan.name} to ${nextTier}`);
                              }
                              return { ...f, subscriptionTier: nextTier };
                            }
                            return f;
                          }));
                          triggerToast(`Subscription tier adjusted for ${fan.name}!`);
                        }}
                        style={{ padding: "6px 12px", backgroundColor: "rgba(255, 255, 255, 0.4)", color: "var(--text-primary)", border: "1px solid rgba(255, 255, 255, 0.6)", borderRadius: "8px", fontSize: "11px", fontWeight: 700, cursor: "pointer", transition: "all 0.2s" }}
                      >
                        Cycle Tier
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CreatorConnections;
