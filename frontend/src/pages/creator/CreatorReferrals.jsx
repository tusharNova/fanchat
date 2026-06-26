import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorReferrals = () => {
  const { currentUser } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Creator Referrals Program</h3>
        <p style={{ fontSize: "13px", color: "#64748b" }}>Refer new fans to top up on fanchat. You get credited 10 coins instantly on every purchase they make.</p>
        
        <div style={{ display: "flex", gap: "24px", marginTop: "24px", alignItems: "center" }}>
          <div style={{ border: "2px dashed #6366f1", padding: "16px 32px", borderRadius: "16px", fontWeight: 800, fontSize: "24px", color: "#4f46e5", backgroundColor: "#f5f3ff" }}>
            CODE: {currentUser?.referral_code}
          </div>
          <div>
            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 700 }}>Total Referred Fans</div>
            <div style={{ fontSize: "28px", fontWeight: 800, marginTop: "4px" }}>{currentUser?.referred_count} Fans</div>
          </div>
          <div>
            <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 700 }}>Lifetime Referral Revenue</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#10b981", marginTop: "4px" }}>+{currentUser?.referral_earnings} coins</div>
          </div>
        </div>
      </div>

      {/* Referrals table logs */}
      <div className="frosted-card">
        <h4 style={{ fontWeight: 700, marginBottom: "16px" }}>Referred Accounts Ledger</h4>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", borderBottom: "1px solid #cbd5e1", fontSize: "12px" }}>
              <th style={{ padding: "10px" }}>Registered Fan</th>
              <th style={{ padding: "10px" }}>Role</th>
              <th style={{ padding: "10px" }}>Registered Country</th>
              <th style={{ padding: "10px" }}>Revenue Credited</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
              <td style={{ padding: "10px", fontWeight: 600 }}>Sara D'Souza (@SaraDance)</td>
              <td style={{ padding: "10px" }}>Fan Member</td>
              <td style={{ padding: "10px" }}>India</td>
              <td style={{ padding: "10px", color: "#10b981", fontWeight: 700 }}>+50 coins</td>
            </tr>
            <tr style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
              <td style={{ padding: "10px", fontWeight: 600 }}>Rahul Sharma (@Rahul10)</td>
              <td style={{ padding: "10px" }}>Fan Member</td>
              <td style={{ padding: "10px" }}>India</td>
              <td style={{ padding: "10px", color: "#10b981", fontWeight: 700 }}>+30 coins</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CreatorReferrals;
