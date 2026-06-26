import React from "react";
import { Tv, Eye, Shield } from "lucide-react";
import { useApp } from "../../context/AppContext";

const CreatorLiveStream = () => {
  const {
    isLiveActive, setIsLiveActive, liveChatMsgs, liveChatInput, setLiveChatInput,
    liveViewerCount, handleCreatorGoLive, handleSendLiveMessage, handleCreatorLiveGiftSimulate
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Go Live Stream Workspace</h3>
        {!isLiveActive ? (
          <div style={{ textAlign: "center", padding: "60px 40px", border: "2px dashed #cbd5e1", borderRadius: "16px" }}>
            <Tv size={48} style={{ color: "#94a3b8", margin: "0 auto 16px" }} />
            <h4 style={{ fontWeight: 700, fontSize: "16px" }}>Ready to stream live to your fans?</h4>
            <p style={{ fontSize: "12px", color: "#64748b", margin: "8px auto 24px", maxWidth: "450px" }}>
              Broadcast real-time audio/video to fans via ZegoCloud network connections. Let users shower you with virtual gifts.
            </p>
            <button onClick={handleCreatorGoLive} style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "10px", padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: "14px" }}>
              Launch ZegoCloud Live Stream
            </button>
          </div>
        ) : (
          <div>
            {/* Live Preview */}
            <div className="live-stream-container" style={{ height: "200px", borderRadius: "16px", background: "linear-gradient(135deg, #1e293b, #334155)", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
              <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", gap: "8px" }}>
                <span style={{ backgroundColor: "#ef4444", color: "#fff", padding: "4px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: 800 }}>● LIVE</span>
                <span style={{ backgroundColor: "rgba(0,0,0,0.4)", color: "#fff", padding: "4px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>
                  <Eye size={12} /> {liveViewerCount} Viewers
                </span>
              </div>
              <div style={{ position: "absolute", bottom: "12px", right: "12px", backgroundColor: "rgba(99,102,241,0.8)", color: "#fff", padding: "4px 10px", borderRadius: "8px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                <Shield size={10} /> ZegoCloud SDK
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>Camera stream mockup...</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
              {/* Live Chat */}
              <div>
                <h4 style={{ fontWeight: 700, marginBottom: "8px" }}>Live Stream Chat Room</h4>
                <div style={{ height: "160px", overflowY: "auto", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "12px", backgroundColor: "#f8fafc" }}>
                  {liveChatMsgs.map((m, idx) => (
                    <div key={idx} style={{ fontSize: "13px", marginBottom: "6px" }}>
                      <strong>{m.user}:</strong> <span style={{ color: "#475569" }}>{m.text}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                  <input type="text" value={liveChatInput} onChange={e => setLiveChatInput(e.target.value)} placeholder="Type in live room chat..." className="glass-input" style={{ flexGrow: 1 }} onKeyDown={e => e.key === "Enter" && handleSendLiveMessage()} />
                  <button onClick={handleSendLiveMessage} style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontWeight: 600, cursor: "pointer" }}>Send</button>
                </div>
              </div>

              {/* Actions */}
              <div>
                <h4 style={{ fontWeight: 700, marginBottom: "8px" }}>Simulator Actions</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <button onClick={handleCreatorLiveGiftSimulate} style={{ backgroundColor: "#f59e0b", color: "#fff", border: "none", borderRadius: "8px", padding: "12px", fontWeight: 600, cursor: "pointer" }}>🎁 Simulate Fan Gift</button>
                  <button onClick={() => setIsLiveActive(false)} style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "8px", padding: "12px", fontWeight: 600, cursor: "pointer" }}>⏹ End Stream</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatorLiveStream;
