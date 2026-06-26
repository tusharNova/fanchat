import React from "react";
import { useApp } from "../../context/AppContext";

const AdminKyc = () => {
  const { kycRequests, handleKycAction } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>KYC Verification Desk</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "24px" }}>
          Review creator banking and identity documents for payout eligibility.
        </p>
        {kycRequests.map(r => (
          <div key={r.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "20px", marginBottom: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h4 style={{ fontWeight: 700, fontSize: "15px", marginBottom: "4px" }}>Account Holder: {r.account_holder}</h4>
                <p style={{ fontSize: "12px", color: "#64748b" }}>Bank Account: {r.bank_account} | IFSC: {r.ifsc}</p>
                <p style={{ fontSize: "12px", color: "#64748b" }}>UPI: {r.upi_id}</p>
              </div>
              <span style={{
                padding: "4px 12px", borderRadius: "20px", fontSize: "11px", fontWeight: 700,
                backgroundColor: r.status === "approved" ? "#dcfce7" : r.status === "rejected" ? "#fee2e2" : "#fef3c7",
                color: r.status === "approved" ? "#15803d" : r.status === "rejected" ? "#ef4444" : "#d97706"
              }}>{r.status.toUpperCase()}</span>
            </div>

            {/* Documents */}
            <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
              <div>
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>QR Code</p>
                <img src={r.qr_code} alt="QR" style={{ width: "80px", height: "80px", borderRadius: "8px", border: "1px solid #e2e8f0" }} />
              </div>
              <div>
                <p style={{ fontSize: "11px", fontWeight: 700, color: "#475569", marginBottom: "6px" }}>PAN / ID Doc</p>
                <img src={r.pan_or_doc} alt="doc" style={{ width: "120px", height: "80px", borderRadius: "8px", objectFit: "cover", border: "1px solid #e2e8f0" }} />
              </div>
            </div>

            {r.status === "pending" && (
              <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                <button
                  onClick={() => handleKycAction(r.id, "approved")}
                  style={{ backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontWeight: 600, cursor: "pointer", fontSize: "13px" }}
                >
                  ✓ Approve KYC
                </button>
                <button
                  onClick={() => handleKycAction(r.id, "rejected")}
                  style={{ backgroundColor: "#ef4444", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 16px", fontWeight: 600, cursor: "pointer", fontSize: "13px" }}
                >
                  ✗ Reject
                </button>
              </div>
            )}
            {r.status !== "pending" && r.remarks && (
              <p style={{ marginTop: "12px", fontSize: "12px", color: "#64748b" }}><strong>Remarks:</strong> {r.remarks}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminKyc;
