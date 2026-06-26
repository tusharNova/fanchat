import React from "react";
import { useApp } from "../../context/AppContext";

const AdminLedger = () => {
  const { ledgerLogs } = useApp();
  return (
    <div className="frosted-card">
      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>Global Ledger Journal</h3>
      <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Immutable double-entry transaction records across all wallets.</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ fontSize: "11px", color: "#64748b", borderBottom: "1px solid #e2e8f0", textAlign: "left" }}>
              <th style={{ padding: "10px" }}>TXN ID</th>
              <th style={{ padding: "10px" }}>Wallet Owner</th>
              <th style={{ padding: "10px" }}>Account</th>
              <th style={{ padding: "10px" }}>Direction</th>
              <th style={{ padding: "10px" }}>Amount</th>
              <th style={{ padding: "10px" }}>Reason</th>
              <th style={{ padding: "10px" }}>Reference</th>
              <th style={{ padding: "10px" }}>Balance After</th>
              <th style={{ padding: "10px" }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {ledgerLogs.map(l => (
              <tr key={l.id} style={{ borderBottom: "1px solid #f8fafc", fontSize: "12px" }}>
                <td style={{ padding: "10px", fontFamily: "monospace", color: "#6366f1", whiteSpace: "nowrap" }}>{l.id}</td>
                <td style={{ padding: "10px", maxWidth: "160px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.wallet_owner}</td>
                <td style={{ padding: "10px" }}>
                  <span style={{ padding: "2px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: 700, backgroundColor: l.account === "coin" ? "#dbeafe" : "#dcfce7", color: l.account === "coin" ? "#1e40af" : "#15803d" }}>{l.account}</span>
                </td>
                <td style={{ padding: "10px" }}>
                  <span style={{ padding: "2px 8px", borderRadius: "6px", fontSize: "10px", fontWeight: 700, backgroundColor: l.direction === "credit" ? "#dcfce7" : "#fee2e2", color: l.direction === "credit" ? "#15803d" : "#ef4444" }}>{l.direction}</span>
                </td>
                <td style={{ padding: "10px", fontWeight: 700, color: l.direction === "credit" ? "#10b981" : "#ef4444" }}>
                  {l.direction === "credit" ? "+" : "-"}{l.amount}c
                </td>
                <td style={{ padding: "10px" }}>{l.reason}</td>
                <td style={{ padding: "10px", fontSize: "11px", color: "#64748b", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.reference}</td>
                <td style={{ padding: "10px", fontWeight: 600 }}>{l.balance_after}c</td>
                <td style={{ padding: "10px", whiteSpace: "nowrap", color: "#94a3b8" }}>{l.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLedger;
