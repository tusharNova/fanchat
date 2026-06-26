import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorPricing = () => {
  const {
    currentUser,
    addCreatorActivityLog,
    triggerToast
  } = useApp();

  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Interaction Overrides (Coins Pricing)</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>These values override default rates for messages and audio/video calls initiated by fans.</p>
      
      <div className="rate-inputs-row">
        <div className="rate-input-card">
          <div className="rate-title">Paid Message Rate</div>
          <div className="rate-input-box">
            <input id="rate-msg-field" type="number" defaultValue="5" className="rate-field" />
            <span className="rate-suffix">coins</span>
          </div>
        </div>
        <div className="rate-input-card">
          <div className="rate-title">A/V Chat Per Minute</div>
          <div className="rate-input-box">
            <input id="rate-chat-field" type="number" defaultValue="10" className="rate-field" />
            <span className="rate-suffix">coins</span>
          </div>
        </div>
        <div className="rate-input-card">
          <div className="rate-title">Audio Call / Minute</div>
          <div className="rate-input-box">
            <input id="rate-audio-field" type="number" defaultValue="15" className="rate-field" />
            <span className="rate-suffix">coins</span>
          </div>
        </div>
        <div className="rate-input-card">
          <div className="rate-title">Video Call / Minute</div>
          <div className="rate-input-box">
            <input id="rate-video-field" type="number" defaultValue="30" className="rate-field" />
            <span className="rate-suffix">coins</span>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => {
          const msgVal = document.getElementById("rate-msg-field")?.value || "5";
          const chatVal = document.getElementById("rate-chat-field")?.value || "10";
          const audioVal = document.getElementById("rate-audio-field")?.value || "15";
          const videoVal = document.getElementById("rate-video-field")?.value || "30";
          if (currentUser) {
            addCreatorActivityLog(currentUser.id, `Custom pricing rules updated: Msg: ${msgVal} coins, Chat: ${chatVal}/min, Audio: ${audioVal}/min, Video: ${videoVal}/min`);
          }
          triggerToast("Custom rates overrides updated successfully!");
        }}
        style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", padding: "12px 24px", fontWeight: 600, cursor: "pointer", marginTop: "24px" }}
      >
        Save Interactions Pricing Rules
      </button>
    </div>
  );
};

export default CreatorPricing;
