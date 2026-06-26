import React from "react";
import { useApp } from "../../context/AppContext";

const FanLiveArena = () => {
  const {
    currentUser,
    setCurrentUser,
    battles,
    setBattles,
    setUsers,
    triggerToast
  } = useApp();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Active live stream matches */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>Creator Battles Arena</h3>
        {battles.map(b => (
          <div key={b.id} className="battle-arena-card">
            <div className="battle-header">
              <div>
                <h4 style={{ fontSize: "18px", fontWeight: 700 }}>{b.title}</h4>
                <span style={{ fontSize: "12px", opacity: 0.8 }}>Ends: {b.ends_at}</span>
              </div>
              <div className="battle-badge">Active Battle</div>
            </div>

            <div className="battle-versus-container">
              <div className="battle-contender">
                <div className="battle-avatar-ring">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" alt="left contender" className="battle-contender-img" />
                </div>
                <span className="battle-contender-name">{b.creator_left}</span>
                <span className="battle-score">{b.points_left} votes</span>
              </div>

              <span className="battle-vs-badge">VS</span>

              <div className="battle-contender">
                <div className="battle-avatar-ring rival">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" alt="right contender" className="battle-contender-img" />
                </div>
                <span className="battle-contender-name">{b.creator_right}</span>
                <span className="battle-score rival">{b.points_right} votes</span>
              </div>
            </div>

            {/* Vote meter bar */}
            <div className="battle-meter-bg">
              <div className="battle-meter-fill-left" style={{ width: `${(b.points_left / (b.points_left + b.points_right)) * 100}%` }}></div>
              <div className="battle-meter-fill-right" style={{ width: `${(b.points_right / (b.points_left + b.points_right)) * 100}%` }}></div>
            </div>

            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              <button
                onClick={() => {
                  if (currentUser && currentUser.coin_balance >= 10) {
                    setUsers(prev => prev.map(u => (u.id === currentUser.id ? { ...u, coin_balance: u.coin_balance - 10 } : u)));
                    setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance - 10 } : null);
                    setBattles(prev => prev.map(item => item.id === b.id ? { ...item, points_left: item.points_left + 10 } : item));
                    triggerToast("Voted for LilaGlow with 10 coins!");
                  } else {
                    triggerToast("Insufficient coins!");
                  }
                }}
                style={{
                  backgroundColor: "#ec4899",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px 20px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(236, 72, 153, 0.2)"
                }}
              >
                Support LilaGlow (10 Coins)
              </button>
              <button
                onClick={() => {
                  if (currentUser && currentUser.coin_balance >= 10) {
                    setUsers(prev => prev.map(u => (u.id === currentUser.id ? { ...u, coin_balance: u.coin_balance - 10 } : u)));
                    setCurrentUser(prev => prev ? { ...prev, coin_balance: prev.coin_balance - 10 } : null);
                    setBattles(prev => prev.map(item => item.id === b.id ? { ...item, points_right: item.points_right + 10 } : item));
                    triggerToast("Voted for PixelMaster with 10 coins!");
                  } else {
                    triggerToast("Insufficient coins!");
                  }
                }}
                style={{
                  backgroundColor: "#3b82f6",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  padding: "10px 20px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(59, 130, 246, 0.2)"
                }}
              >
                Support PixelMaster (10 Coins)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FanLiveArena;
