import React from "react";
import { useApp } from "../../context/AppContext";

const FanChat = () => {
  const {
    currentUser,
    gifts,
    storeItems,
    fanActiveChatMessages,
    fanChatInput,
    setFanChatInput,
    handleInitiateCall,
    handleSendChatMessage,
    handleSendVirtualGift,
    executeDoubleEntry,
    triggerToast
  } = useApp();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px" }}>
      {/* 1:1 chat messages */}
      <div className="frosted-card" style={{ display: "flex", flexDirection: "column", height: "550px" }}>
        <div style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", paddingBottom: "12px", marginBottom: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)" }}>Chat with Lila Thompson</h3>
            <span style={{ fontSize: "11px", color: "#22c55e", fontWeight: 500 }}>Chat message billing active (5 coins/message)</span>
          </div>
          <div style={{ display: "flex", gap: "6px" }}>
            <button onClick={() => handleInitiateCall("audio")} style={{ backgroundColor: "rgba(0,0,0,0.05)", color: "var(--text-primary)", border: "none", borderRadius: "8px", padding: "6px 12px", cursor: "pointer", fontWeight: 600, fontSize: "12px" }}>Voice Call</button>
            <button onClick={() => handleInitiateCall("video")} style={{ backgroundColor: "rgba(0,0,0,0.05)", color: "var(--text-primary)", border: "none", borderRadius: "8px", padding: "6px 12px", cursor: "pointer", fontWeight: 600, fontSize: "12px" }}>Video Call</button>
          </div>
        </div>

        <div style={{ flexGrow: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", padding: "8px" }}>
          {fanActiveChatMessages.map((msg, idx) => (
            <div key={idx} style={{
              alignSelf: msg.sender === "fan" ? "flex-end" : "flex-start",
              backgroundColor: msg.sender === "fan" ? "#ec4899" : "rgba(255,255,255,0.6)",
              color: msg.sender === "fan" ? "#fff" : "var(--text-primary)",
              border: msg.sender === "fan" ? "none" : "1px solid rgba(255,255,255,0.8)",
              borderRadius: "14px",
              padding: "10px 16px",
              maxWidth: "70%",
              fontSize: "14px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.02)"
            }}>
              {msg.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSendChatMessage} style={{ borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: "12px", display: "flex", gap: "8px" }}>
          <input
            type="text"
            placeholder="Type private message..."
            value={fanChatInput}
            onChange={e => setFanChatInput(e.target.value)}
            className="glass-input"
            style={{ flexGrow: 1, padding: "10px 16px" }}
          />
          <button type="submit" style={{ backgroundColor: "#ec4899", color: "#fff", border: "none", borderRadius: "12px", padding: "10px 20px", fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 12px rgba(236, 72, 153, 0.2)" }}>
            Send
          </button>
        </form>
      </div>

      {/* Virtual Gift panel */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "12px", color: "var(--text-primary)" }}>Send Virtual Gift</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          {gifts.map(g => (
            <div
              key={g.id}
              onClick={() => handleSendVirtualGift(g)}
              style={{ border: "1px solid rgba(255, 255, 255, 0.6)", background: "rgba(255, 255, 255, 0.3)", borderRadius: "16px", padding: "12px", textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#ec4899";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.6)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.3)";
              }}
            >
              <div style={{ fontSize: "28px" }}>{g.icon}</div>
              <div style={{ fontSize: "12px", fontWeight: 600, marginTop: "4px", color: "var(--text-primary)" }}>{g.name}</div>
              <div style={{ fontSize: "11px", color: "#db2777", fontWeight: 700, marginTop: "2px" }}>{g.coins} coins</div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)", marginTop: "20px", paddingTop: "16px" }}>
          <h4 style={{ fontSize: "14px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>Premium Store frames & packs</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {storeItems.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", border: "1px solid rgba(255, 255, 255, 0.6)", background: "rgba(255, 255, 255, 0.3)", borderRadius: "12px", padding: "10px 14px" }}>
                <span style={{ fontSize: "13px", color: "var(--text-primary)" }}>{item.preview_url} {item.name} ({item.kind})</span>
                <button
                  onClick={() => {
                    if (currentUser && currentUser.coin_balance >= item.coins) {
                      executeDoubleEntry(currentUser.id, 1, item.coins, "store", `Purchased store item ${item.name} frame/theme`);
                      triggerToast(`Purchased store item ${item.name}!`);
                    } else {
                      triggerToast("Insufficient coins!");
                    }
                  }}
                  style={{ backgroundColor: "#3b82f6", color: "#fff", border: "none", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", cursor: "pointer", fontWeight: 600, boxShadow: "0 4px 12px rgba(59, 130, 246, 0.2)" }}
                >
                  Buy {item.coins}c
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanChat;
