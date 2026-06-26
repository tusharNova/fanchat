import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorKyc = () => {
  const {
    currentUser,
    kycRequests,
    kycHolderName,
    setKycHolderName,
    kycBankAcc,
    setKycBankAcc,
    kycIfsc,
    setKycIfsc,
    kycUpiId,
    setKycUpiId,
    kycPanDoc,
    setKycPanDoc,
    handleSubmitCreatorKyc
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Bank & KYC Document Registry</h3>
        <p style={{ fontSize: "13px", color: "#64748b" }}>Registry your banking details and upload a verification document. Platforms approvals are processed within 24 hours.</p>
        
        <form onSubmit={handleSubmitCreatorKyc} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "20px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>Account Holder Name</label>
            <input type="text" value={kycHolderName} onChange={e => setKycHolderName(e.target.value)} placeholder="e.g. Lila Thompson" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>Bank Account Number</label>
            <input type="text" value={kycBankAcc} onChange={e => setKycBankAcc(e.target.value)} placeholder="e.g. 502000088921" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>IFSC Code</label>
            <input type="text" value={kycIfsc} onChange={e => setKycIfsc(e.target.value)} placeholder="e.g. HDFC0000120" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>UPI ID Address</label>
            <input type="text" value={kycUpiId} onChange={e => setKycUpiId(e.target.value)} placeholder="e.g. lila@upi" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <label style={{ fontSize: "12px", fontWeight: 600, color: "#475569" }}>PAN or ID Document URL</label>
            <input type="text" value={kycPanDoc} onChange={e => setKycPanDoc(e.target.value)} placeholder="e.g. https://image-url-link.com" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <button type="submit" style={{ gridColumn: "span 2", backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", padding: "12px", fontWeight: 600, cursor: "pointer", marginTop: "12px" }}>
            Submit Bank KYC Documents for Verification
          </button>
        </form>
      </div>

      {/* Submissions queue display */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>Submissions Review History</h3>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: "#64748b", borderBottom: "1px solid #cbd5e1", fontSize: "12px" }}>
              <th style={{ padding: "10px" }}>Bank Holder</th>
              <th style={{ padding: "10px" }}>Account Number</th>
              <th style={{ padding: "10px" }}>UPI ID</th>
              <th style={{ padding: "10px" }}>Status</th>
              <th style={{ padding: "10px" }}>Admin Remarks</th>
            </tr>
          </thead>
          <tbody>
            {kycRequests.filter(k => k.user_id === currentUser?.id).map(k => (
              <tr key={k.id} style={{ borderBottom: "1px solid #f1f5f9", fontSize: "13px" }}>
                <td style={{ padding: "10px", fontWeight: 600 }}>{k.account_holder}</td>
                <td style={{ padding: "10px" }}>{k.bank_account}</td>
                <td style={{ padding: "10px" }}>{k.upi_id}</td>
                <td style={{ padding: "10px" }}>
                  <span style={{
                    padding: "2px 8px",
                    borderRadius: "12px",
                    fontSize: "11px",
                    fontWeight: 700,
                    backgroundColor: k.status === "approved" ? "#dcfce7" : (k.status === "pending" ? "#f1f5f9" : "#fee2e2"),
                    color: k.status === "approved" ? "#15803d" : (k.status === "pending" ? "#475569" : "#ef4444")
                  }}>{k.status.toUpperCase()}</span>
                </td>
                <td style={{ padding: "10px", color: "#64748b" }}>{k.remarks || "No remarks"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CreatorKyc;
