import React from "react";
import { CheckCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

const FanHome = () => {
  const {
    users,
    banners,
    tutorials,
    setSelectedCreatorId,
    setFanTab,
    handleInitiateCall
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Promotional banner carousel */}
      <div style={{ display: "flex", overflowX: "auto", gap: "16px" }}>
        {banners.map(b => (
          <div key={b.id} className="frosted-card" style={{
            flex: "0 0 450px",
            height: "180px",
            padding: 0,
            borderRadius: "24px",
            overflow: "hidden",
            position: "relative",
            border: "1px solid rgba(255, 255, 255, 0.4)"
          }}>
            <img src={b.image_url} alt="promotion" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)",
              padding: "20px",
              display: "flex",
              alignItems: "flex-end",
              color: "#fff"
            }}>
              <h4 style={{ fontWeight: 700, fontSize: "16px" }}>{b.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {/* Onboarding tutorials list */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Fanchat Tutorials Quick Guide</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {tutorials.filter(t => t.audience !== "creator").map(t => (
            <div key={t.id} style={{ background: "rgba(255, 255, 255, 0.4)", border: "1px solid rgba(255, 255, 255, 0.6)", borderRadius: "16px", padding: "16px", backdropFilter: "blur(4px)" }}>
              <h4 style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>{t.title}</h4>
              <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px" }}>{t.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Creator profiles list */}
      <div>
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Explore Top Creators</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {users.filter(u => u.role === "creator").map(c => (
            <div key={c.id} className="frosted-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <img src={c.avatar} alt="avatar" style={{ width: "48px", height: "48px", borderRadius: "50%", border: "2px solid rgba(255, 255, 255, 0.8)" }} />
                <div>
                  <div style={{ fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", color: "var(--text-primary)" }}>
                    {c.full_name}
                    {c.is_verified_creator && <CheckCircle size={14} style={{ color: "#3b82f6" }} />}
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>@{c.username}</span>
                </div>
              </div>
              <p style={{ fontSize: "13px", color: "#475569", flexGrow: 1, minHeight: "40px" }}>{c.bio}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(0, 0, 0, 0.05)", paddingTop: "12px", marginTop: "12px" }}>
                <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: 500 }}>Availability: <span style={{ color: c.availability === "available" ? "#10b981" : c.availability === "busy" ? "#ef4444" : "#64748b" }}>{c.availability.toUpperCase()}</span></span>
                <button
                  onClick={() => {
                    setSelectedCreatorId(c.id);
                    setFanTab("chat_store");
                  }}
                  style={{ backgroundColor: "#ec4899", color: "#fff", border: "none", borderRadius: "10px", padding: "8px 16px", fontWeight: 600, fontSize: "12px", cursor: "pointer", boxShadow: "0 4px 12px rgba(236, 72, 153, 0.2)" }}
                >
                  Open Chats
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Random match matcher */}
      <div style={{ background: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)", borderRadius: "24px", padding: "32px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 12px 32px rgba(139, 92, 246, 0.2)" }}>
        <div>
          <h3 style={{ fontSize: "20px", fontWeight: 800 }}>Need a random match?</h3>
          <p style={{ fontSize: "13px", opacity: 0.9, marginTop: "4px" }}>Click to securely match and start a metered live ZegoCloud call with an available online creator.</p>
        </div>
        <button
          onClick={() => handleInitiateCall("video")}
          style={{ backgroundColor: "#fff", color: "#ec4899", border: "none", borderRadius: "12px", padding: "12px 24px", fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 24px rgba(255, 255, 255, 0.2)" }}
        >
          Match & Call Now
        </button>
      </div>
    </div>
  );
};

export default FanHome;
