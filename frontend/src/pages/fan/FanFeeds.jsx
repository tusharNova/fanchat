import React from "react";
import { Lock } from "lucide-react";
import { useApp } from "../../context/AppContext";

const FanFeeds = () => {
  const {
    contentItems,
    creatorTiers,
    fanActiveSubs,
    handleUnlockPost,
    handleSubscribeCreator
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Feeds grid PPV lock */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Premium Creator Feeds</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {contentItems.map(post => {
            const isLocked = post.access === "ppv";
            return (
              <div key={post.id} style={{ background: "rgba(255, 255, 255, 0.4)", border: "1px solid rgba(255, 255, 255, 0.6)", borderRadius: "18px", overflow: "hidden", position: "relative" }}>
                {isLocked ? (
                  <div style={{ position: "relative", height: "180px", backgroundColor: "#1e293b" }}>
                    {/* Blurred Image Mockup */}
                    <img src={post.media_url} alt="locked" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(15px)", opacity: 0.6 }} />
                    <div style={{
                      position: "absolute",
                      top: 0, left: 0, width: "100%", height: "100%",
                      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                      color: "#fff", padding: "16px", textAlign: "center"
                    }}>
                      <Lock size={32} style={{ color: "#fb7185", marginBottom: "8px" }} />
                      <h4 style={{ fontWeight: 700, fontSize: "14px" }}>Locked PPV Content</h4>
                      <button
                        onClick={() => handleUnlockPost(post)}
                        style={{
                          backgroundColor: "#f43f5e",
                          color: "#fff",
                          border: "none",
                          borderRadius: "8px",
                          padding: "6px 12px",
                          fontWeight: 700,
                          fontSize: "12px",
                          marginTop: "12px",
                          cursor: "pointer",
                          boxShadow: "0 4px 12px rgba(244, 63, 94, 0.3)"
                        }}
                      >
                        Unlock with {post.unlock_coins} coins
                      </button>
                    </div>
                  </div>
                ) : (
                  <div style={{ height: "180px" }}>
                    <img src={post.media_url} alt="unlocked" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                )}
                <div style={{ padding: "16px" }}>
                  <div style={{ fontWeight: 700, color: "var(--text-primary)" }}>{post.creator_name}</div>
                  <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px" }}>{post.caption}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subscriptions Centre */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Join Creator Fan Club Tiers</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
          {creatorTiers.map(tier => {
            const isSubbed = fanActiveSubs.includes(tier.id);
            return (
              <div key={tier.id} style={{ background: "rgba(255, 255, 255, 0.4)", border: "1px solid rgba(255, 255, 255, 0.6)", borderRadius: "18px", padding: "24px", position: "relative" }}>
                <h4 style={{ fontSize: "20px", fontWeight: 800, color: tier.name === "Gold" ? "#d97706" : "var(--text-primary)" }}>
                  {tier.name} Subscription Level
                </h4>
                <div style={{ fontSize: "28px", fontWeight: 800, margin: "12px 0", color: "#db2777" }}>
                  {tier.coins_per_month} coins <span style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 400 }}>/ month</span>
                </div>
                <p style={{ fontSize: "13px", color: "#475569", marginBottom: "20px" }}><strong>Perks:</strong> {tier.perks}</p>
                
                <button
                  disabled={isSubbed}
                  onClick={() => handleSubscribeCreator(tier)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "12px",
                    backgroundColor: isSubbed ? "#e2e8f0" : "#db2777",
                    color: isSubbed ? "#94a3b8" : "#fff",
                    border: "none",
                    fontWeight: 700,
                    cursor: isSubbed ? "default" : "pointer",
                    boxShadow: isSubbed ? "none" : "0 4px 12px rgba(219, 39, 119, 0.2)"
                  }}
                >
                  {isSubbed ? "Active Subscription ✓" : "Unlock Tier Now"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FanFeeds;
