import React from "react";
import { useApp } from "../../context/AppContext";

const FanWallet = () => {
  const {
    currentUser,
    setCurrentUser,
    coinPackages,
    spinRotation,
    isSpinning,
    referralInput,
    setReferralInput,
    setUsers,
    setLedgerLogs,
    handleBuyCoins,
    handleSpinWheel,
    handleApplyReferral,
    triggerToast
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Coin Shop packages top-up */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Purchase Wallet Coin Packages</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {coinPackages.map(pkg => (
            <div key={pkg.id} style={{ border: "1px solid rgba(255, 255, 255, 0.6)", background: "rgba(255, 255, 255, 0.3)", borderRadius: "16px", padding: "16px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <h4 style={{ fontWeight: 700, color: "var(--text-primary)" }}>{pkg.name}</h4>
                <div style={{ fontSize: "24px", fontWeight: 800, margin: "8px 0", color: "#db2777" }}>
                  {pkg.coins} coins
                </div>
                {pkg.bonus_coins > 0 && (
                  <span style={{ fontSize: "11px", color: "#22c55e", fontWeight: 700 }}>Bonus: +{pkg.bonus_coins}c</span>
                )}
              </div>
              <button
                onClick={() => handleBuyCoins(pkg)}
                style={{
                  backgroundColor: "var(--primary-purple)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px",
                  fontWeight: 600,
                  cursor: "pointer",
                  marginTop: "16px",
                  boxShadow: "0 4px 12px rgba(99, 102, 241, 0.2)"
                }}
              >
                Buy ₹{pkg.price_inr}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Spin the Wheel and Lucky Raffle draws */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
        <div className="frosted-card">
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>Daily Spin Wheel</h3>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Pay 10 coins to spin the wheel of fortune and win coin bonuses!</p>
          
          <div className="spin-wheel-wrapper">
            <div className="spin-wheel-canvas-container">
              <div className="spin-pointer"></div>
              <div className="spin-wheel-center"></div>
              <div className="spin-wheel-plate" style={{ transform: `rotate(${spinRotation}deg)`, backgroundImage: "conic-gradient(#f43f5e 0deg 45deg, #3b82f6 45deg 90deg, #10b981 90deg 135deg, #f59e0b 135deg 180deg, #8b5cf6 180deg 225deg, #ec4899 225deg 270deg, #06b6d4 270deg 315deg, #14b8a6 315deg 360deg)" }}>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(22deg) translateY(-80px)", position: "absolute" }}>50c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(67deg) translateY(-80px)", position: "absolute" }}>0c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(112deg) translateY(-80px)", position: "absolute" }}>100c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(157deg) translateY(-80px)", position: "absolute" }}>5c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(202deg) translateY(-80px)", position: "absolute" }}>20c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(247deg) translateY(-80px)", position: "absolute" }}>0c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(292deg) translateY(-80px)", position: "absolute" }}>200c</span>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: "12px", transform: "rotate(337deg) translateY(-80px)", position: "absolute" }}>10c</span>
              </div>
            </div>
            <button
              onClick={handleSpinWheel}
              disabled={isSpinning}
              style={{
                backgroundColor: isSpinning ? "#cbd5e1" : "#ec4899",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                padding: "12px 28px",
                fontWeight: 700,
                cursor: isSpinning ? "default" : "pointer",
                boxShadow: isSpinning ? "none" : "0 4px 12px rgba(236, 72, 153, 0.2)"
              }}
            >
              {isSpinning ? "Spinning..." : "Spin Wheel (10 Coins)"}
            </button>
          </div>
        </div>

        <div className="frosted-card">
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>Lucky Draw Raffle</h3>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Enter active raffle to win platforms jackpot reward pools.</p>
          <div style={{ border: "1px solid rgba(255, 255, 255, 0.6)", background: "rgba(255, 255, 255, 0.3)", borderRadius: "16px", padding: "16px", marginTop: "16px" }}>
            <h4 style={{ fontWeight: 700, color: "var(--text-primary)" }}>Weekly Platform Mega Draw</h4>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#10b981", margin: "8px 0" }}>Prize Pool: 1500 Coins</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
              <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Ticket Price: 25 Coins</span>
              <button
                onClick={() => {
                  if (currentUser && currentUser.coin_balance >= 25) {
                    setUsers(prev => prev.map(u => (u.id === currentUser.id ? { ...u, coin_balance: u.coin_balance - 25 } : u)));
                    setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance - 25 } : null);
                    
                    // Ledger log
                    const txId = `TXN-${Math.floor(Math.random() * 90000) + 10000}`;
                    const log = {
                      id: txId,
                      wallet_owner: currentUser.full_name + ` (@${currentUser.username})`,
                      account: "coin",
                      direction: "debit",
                      amount: 25,
                      reason: "store",
                      reference: "Purchased ticket for Weekly Platform Mega Draw raffle",
                      balance_after: currentUser.coin_balance - 25,
                      created_at: new Date().toISOString().replace("T", " ").slice(0, 16)
                    };
                    setLedgerLogs(prev => [log, ...prev]);
                    triggerToast("Raffle ticket purchased! Wallet debited.");
                  } else {
                    triggerToast("Insufficient coins!");
                  }
                }}
                style={{ backgroundColor: "#10b981", color: "#fff", border: "none", borderRadius: "8px", padding: "6px 12px", fontWeight: 600, cursor: "pointer", fontSize: "12px", boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)" }}
              >
                Buy Ticket
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Referrals Code applicator */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>Enter Referral Invite Code</h3>
        <p style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Receive 50 free bonus coins by entering a valid creator code below.</p>
        <form onSubmit={handleApplyReferral} style={{ display: "flex", gap: "12px", marginTop: "16px", maxWidth: "480px" }}>
          <input
            type="text"
            placeholder="e.g. LILA500"
            value={referralInput}
            onChange={e => setReferralInput(e.target.value)}
            className="glass-input"
            style={{ padding: "10px 16px", flexGrow: 1 }}
          />
          <button type="submit" style={{ backgroundColor: "#ec4899", color: "#fff", border: "none", borderRadius: "10px", padding: "10px 20px", fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 12px rgba(236, 72, 153, 0.2)" }}>
            Apply Code
          </button>
        </form>
      </div>
    </div>
  );
};

export default FanWallet;
