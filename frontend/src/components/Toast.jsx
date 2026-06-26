import React from "react";
import { Sparkle } from "lucide-react";

const Toast = ({ message }) => {
  if (!message) return null;
  return (
    <div style={{
      position: "fixed",
      top: "24px",
      right: "24px",
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      color: "var(--text-primary)",
      padding: "12px 24px",
      borderRadius: "16px",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
      zIndex: 100,
      fontWeight: 600,
      fontSize: "14px",
      border: "1px solid rgba(255,255,255,0.6)",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      backdropFilter: "blur(12px)",
      animation: "fadeIn 0.3s ease"
    }}>
      <Sparkle size={16} style={{ color: "#6366f1" }} />
      {message}
    </div>
  );
};

export default Toast;
