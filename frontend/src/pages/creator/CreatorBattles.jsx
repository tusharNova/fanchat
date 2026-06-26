import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorBattles = () => {
  const { battles, currentUser, handleBattlePoints } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Active Creator Battle Arena</h3>
      {battles.map(b => (
        <div key={b.id} style={{ border: "2px solid rgba(245,158,11,0.3)", borderRadius: "20px", background: "linear-gradient(135deg, rgba(245,158,11,0.05), rgba(239,68,68,0.05))", padding: "24px", marginBottom: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <div>
              <h4 style={{ fontSize: "18px", fontWeight: 700 }}>{b.title}</h4>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Ends: {b.ends_at}</span>
            </div>
            <span style={{ backgroundColor: "#dcfce7", color: "#15803d", padding: "4px 12px", borderRadius: "10px", fontSize: "11px", fontWeight: 800 }}>Active Battle</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "20px", alignItems: "center", marginBottom: "20px" }}>
            <div style={{ textAlign: "center" }}>
              <img src={currentUser?.avatar} alt="left" style={{ width: "60px", height: "60px", borderRadius: "50%", border: "3px solid #6366f1", margin: "0 auto 8px" }} />
              <div style={{ fontWeight: 700 }}>{b.creator_left} (You)</div>
              <div style={{ fontSize: "20px", fontWeight: 800, color: "#6366f1" }}>{b.points_left} votes</div>
            </div>
            <span style={{ fontWeight: 900, fontSize: "24px", color: "#f59e0b" }}>VS</span>
            <div style={{ textAlign: "center" }}>
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" alt="right" style={{ width: "60px", height: "60px", borderRadius: "50%", border: "3px solid #ef4444", margin: "0 auto 8px" }} />
              <div style={{ fontWeight: 700 }}>{b.creator_right}</div>
              <div style={{ fontSize: "20px", fontWeight: 800, color: "#ef4444" }}>{b.points_right} votes</div>
            </div>
          </div>

          {/* Vote Progress Bar */}
          <div style={{ height: "10px", borderRadius: "5px", overflow: "hidden", display: "flex", marginBottom: "16px" }}>
            <div style={{ width: `${(b.points_left / (b.points_left + b.points_right)) * 100}%`, background: "#6366f1", transition: "width 0.5s" }} />
            <div style={{ flex: 1, background: "#ef4444", transition: "all 0.5s" }} />
          </div>

          <button onClick={() => handleBattlePoints(b.id)} style={{ backgroundColor: "#f59e0b", color: "#fff", border: "none", borderRadius: "10px", padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>
            Promote & Vote (+50 Points)
          </button>
        </div>
      ))}
    </div>
  );
};

export default CreatorBattles;
