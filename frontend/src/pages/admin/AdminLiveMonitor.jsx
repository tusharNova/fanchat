import React from "react";
import { Eye, Users, Tv } from "lucide-react";
import { useApp } from "../../context/AppContext";

const AdminLiveMonitor = () => {
  const { users } = useApp();
  const liveCreators = users.filter(u => u.role === "creator" && u.availability === "available");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Live Rooms Monitor</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "24px" }}>Real-time overview of active creator live streams.</p>
        {liveCreators.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px", color: "#94a3b8" }}>
            <Tv size={48} style={{ margin: "0 auto 16px", opacity: 0.3 }} />
            <p style={{ fontWeight: 600 }}>No live streams currently active.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {liveCreators.map(creator => (
              <div key={creator.id} style={{ border: "2px solid rgba(239,68,68,0.3)", background: "rgba(255,255,255,0.3)", borderRadius: "20px", overflow: "hidden" }}>
                <div style={{ height: "120px", background: "linear-gradient(135deg, #1e293b, #334155)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <span style={{ color: "#ef4444", fontWeight: 800, fontSize: "12px", backgroundColor: "#ef4444", color: "#fff", padding: "3px 8px", borderRadius: "6px", position: "absolute", top: "8px", left: "8px" }}>● LIVE</span>
                  <Tv size={32} style={{ color: "#fff", opacity: 0.4 }} />
                  <div style={{ position: "absolute", bottom: "8px", right: "8px", display: "flex", alignItems: "center", gap: "4px", color: "#fff", fontSize: "11px", fontWeight: 700 }}>
                    <Eye size={12} /> {Math.floor(Math.random() * 200 + 50)}
                  </div>
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img src={creator.avatar} alt={creator.full_name} style={{ width: "32px", height: "32px", borderRadius: "50%" }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "13px" }}>{creator.full_name}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>@{creator.username}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Creator Availability Status</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {users.filter(u => u.role === "creator").map(c => (
            <div key={c.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", backgroundColor: "rgba(255,255,255,0.4)", borderRadius: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img src={c.avatar} alt={c.full_name} style={{ width: "36px", height: "36px", borderRadius: "50%" }} />
                <div>
                  <div style={{ fontWeight: 600 }}>{c.full_name}</div>
                  <div style={{ fontSize: "11px", color: "#64748b" }}>@{c.username}</div>
                </div>
              </div>
              <span style={{ padding: "4px 12px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, backgroundColor: c.availability === "available" ? "#dcfce7" : "#fee2e2", color: c.availability === "available" ? "#15803d" : "#ef4444" }}>
                {c.availability === "available" ? "● ONLINE" : "○ BUSY"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminLiveMonitor;
