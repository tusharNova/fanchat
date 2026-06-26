import React from "react";
import { Shield, Video } from "lucide-react";
import { useApp } from "../context/AppContext";

const CallOverlay = () => {
  const { activeCallSimulator, callDuration, handleEndCall } = useApp();

  if (!activeCallSimulator) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0,
      width: "100vw", height: "100vh",
      backgroundColor: "rgba(15, 23, 42, 0.4)",
      backdropFilter: "blur(16px)",
      zIndex: 99,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-primary)"
    }}>
      <div className="frosted-card" style={{ padding: "32px", width: "480px", textAlign: "center" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          backgroundColor: "rgba(99,102,241,0.08)", color: "#6366f1",
          padding: "6px 12px", borderRadius: "20px",
          fontSize: "12px", fontWeight: 700, marginBottom: "16px"
        }}>
          <Shield size={12} /> ZegoCloud Secure Line
        </div>

        <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>
          {activeCallSimulator.type === "video" ? "Video Call with" : "Voice Call with"}
        </h2>
        <h3 style={{ color: "#6366f1", fontSize: "18px", marginBottom: "24px" }}>
          {activeCallSimulator.creatorName}
        </h3>

        {activeCallSimulator.type === "video" && (
          <div style={{
            height: "220px", backgroundColor: "rgba(255,255,255,0.5)",
            borderRadius: "16px", marginBottom: "24px",
            display: "flex", alignItems: "center", justifyContent: "center",
            border: "2px dashed rgba(99,102,241,0.3)"
          }}>
            <Video size={48} style={{ color: "#6366f1" }} />
          </div>
        )}

        <div style={{ fontSize: "20px", fontFamily: "monospace", fontWeight: 700, marginBottom: "12px" }}>
          Duration: {Math.floor(callDuration / 60)}m : {(callDuration % 60).toString().padStart(2, "0")}s
        </div>
        <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "32px" }}>
          Metered call charges: {activeCallSimulator.type === "video" ? "30" : "15"} coins / minute.
        </p>

        <button
          onClick={handleEndCall}
          style={{
            backgroundColor: "#ef4444", color: "#fff",
            border: "none", borderRadius: "16px",
            padding: "16px 32px", fontWeight: 600,
            cursor: "pointer", width: "100%",
            boxShadow: "0 8px 24px rgba(239,68,68,0.2)"
          }}
        >
          Disconnect Call
        </button>
      </div>
    </div>
  );
};

export default CallOverlay;
