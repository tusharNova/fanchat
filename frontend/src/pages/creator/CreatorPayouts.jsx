import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorPayouts = () => {
  const {
    currentUser,
    withdrawals,
    payoutRequestCoins,
    setPayoutRequestCoins,
    payoutMethod,
    setPayoutMethod,
    handleRequestPayout
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Request Withdrawal Cash Out</h3>
        <p style={{ fontSize: "13px", color: "#64748b" }}>Cash out coins from your virtual wallet. Platforms redeem exchange rate is ₹1 INR per 1 coin.</p>
        
        <form onSubmit={handleRequestPayout} style={{ display: "flex", gap: "16px", alignItems: "flex-end", marginTop: "24px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 700, color: "#475569" }}>Coins to Redeem</label>
            <input
              type="number"
              value={payoutRequestCoins}
              onChange={e => setPayoutRequestCoins(Number(e.target.value))}
              className="glass-input" style={{ width: "100%", marginTop: "4px" }}
              min={100}
              max={currentUser?.earnings_balance || 0}
            />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 700, color: "#475569" }}>Transfer Channel</label>
            <select
              value={payoutMethod}
              onChange={(e) => setPayoutMethod(e.target.value)}
              className="glass-input"
              style={{ padding: "10px", marginTop: "4px" }}
            >
              <option value="upi">UPI ID Transfer</option>
              <option value="bank">Bank Wire Transfer</option>
            </select>
          </div>
          <button type="submit" style={{ backgroundColor: "#10b981", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "10px", fontWeight: 700, cursor: "pointer", fontSize: "14px", boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)" }}>
            Submit Withdrawal Request
          </button>
        </form>
      </div>

      {/* Cashout records */}
      <div className="frosted-card">
        <h4 style={{ fontWeight: 700, marginBottom: "16px", fontSize: "16px" }}>Withdrawal Request Ledger Log</h4>
        <div className="table-responsive">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: "#64748b", borderBottom: "1px solid #cbd5e1", fontSize: "12px" }}>
                <th style={{ padding: "10px" }}>Date</th>
                <th style={{ padding: "10px" }}>Redeemed Coins</th>
                <th style={{ padding: "10px" }}>INR Value</th>
                <th style={{ padding: "10px" }}>Transfer method</th>
                <th style={{ padding: "10px" }}>Transfer status</th>
                <th style={{ padding: "10px" }}>Payout Reference</th>
              </tr>
            </thead>
            <tbody>
              {withdrawals.filter(w => w.creator_id === currentUser?.id).map(w => (
                <tr key={w.id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                  <td style={{ padding: "10px" }}>{w.created_at}</td>
                  <td style={{ padding: "10px", fontWeight: 600 }}>{w.coins} coins</td>
                  <td style={{ padding: "10px", color: "#10b981", fontWeight: 700 }}>₹{w.amount_inr}</td>
                  <td style={{ padding: "10px" }}>{w.method.toUpperCase()}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{
                      padding: "2px 8px",
                      borderRadius: "12px",
                      fontSize: "11px",
                      fontWeight: 700,
                      backgroundColor: w.status === "paid" ? "#dcfce7" : (w.status === "pending" ? "#f1f5f9" : "#fee2e2"),
                      color: w.status === "paid" ? "#15803d" : (w.status === "pending" ? "#475569" : "#ef4444")
                    }}>{w.status.toUpperCase()}</span>
                  </td>
                  <td style={{ padding: "10px", color: "#64748b" }}>{w.payout_reference || "Processing..."}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CreatorPayouts;
