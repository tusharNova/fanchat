import React from "react";
import { useApp } from "../../context/AppContext";

const AdminPayouts = () => {
  const { withdrawals, handleWithdrawalAction } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>Withdrawal Queue</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Pending creator payout requests awaiting admin approval.</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>
            <th style={{ padding: "12px" }}>Creator</th>
            <th style={{ padding: "12px" }}>Amount</th>
            <th style={{ padding: "12px" }}>Method</th>
            <th style={{ padding: "12px" }}>Date</th>
            <th style={{ padding: "12px" }}>Status</th>
            <th style={{ padding: "12px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {withdrawals.map(w => (
            <tr key={w.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "13px" }}>
              <td style={{ padding: "12px", fontWeight: 600 }}>{w.creator_handle}</td>
              <td style={{ padding: "12px", fontWeight: 700, color: "#10b981" }}>₹{w.amount_inr} ({w.coins}c)</td>
              <td style={{ padding: "12px" }}>{w.method.toUpperCase()}</td>
              <td style={{ padding: "12px" }}>{w.created_at}</td>
              <td style={{ padding: "12px" }}>
                <span style={{
                  padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700,
                  backgroundColor: w.status === "paid" ? "#dcfce7" : w.status === "pending" ? "#fef3c7" : "#fee2e2",
                  color: w.status === "paid" ? "#15803d" : w.status === "pending" ? "#d97706" : "#ef4444"
                }}>{w.status.toUpperCase()}</span>
              </td>
              <td style={{ padding: "12px" }}>
                {w.status === "pending" && (
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button onClick={() => handleWithdrawalAction(w.id, "paid")} style={{ backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 12px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>Pay Now</button>
                    <button onClick={() => handleWithdrawalAction(w.id, "rejected")} style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "6px", padding: "6px 12px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>Reject</button>
                  </div>
                )}
                {w.status === "paid" && <span style={{ fontSize: "11px", color: "#64748b" }}>{w.payout_reference}</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPayouts;
