import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Sparkles, Users, UserCheck, DollarSign, Gift, ChevronLeft } from "lucide-react";
import { useApp } from "../context/AppContext";
import FanchatLogo from "../components/FanchatLogo";

const Login = () => {
  const {
    users,
    loginUsername,
    setLoginUsername,
    loginPassword,
    setLoginPassword,
    loginRole,
    setLoginRole,
    handleSignIn,
    handleQuickLogin,
    currentUser
  } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard");
    }
  }, [currentUser, navigate]);

  return (
    <div style={{
      display: "flex",
      width: "100%",
      height: "100vh",
      alignItems: "center",
      justifyContent: "center",
      background: "transparent",
      overflowY: "auto",
      padding: "40px 20px",
      transition: "all 0.5s ease",
      zIndex: 1,
      position: "relative"
    }}>
      {/* 1. PORTAL SELECTION CARD */}
      {loginRole === "select" && (
        <div style={{
          width: "1000px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          animation: "fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)"
        }}>
          <div style={{ marginBottom: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <FanchatLogo size={72} />
              <h1 style={{ fontSize: "48px", fontWeight: 800, background: "linear-gradient(90deg, #6366f1 0%, #ec4899 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "inline-block" }}>fanchat.</h1>
            </div>
            <p style={{ fontSize: "16px", color: "var(--text-secondary)", marginTop: "8px", fontWeight: 600 }}>Select Portal Workspace to Begin Session</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "30px", width: "100%" }}>
            {/* Admin Card */}
            <div
              onClick={() => setLoginRole("admin")}
              className="frosted-card"
              style={{
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "360px",
                textAlign: "center"
              }}
            >
              <div>
                <div style={{ width: "50px", height: "50px", borderRadius: "16px", backgroundColor: "rgba(99, 102, 241, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <Shield size={24} style={{ color: "#6366f1" }} />
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "var(--text-primary)" }}>Admin Workspace</h3>
                <p style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                  Audit platform operations, manage KYC verification desk, review global ledgers, and manage categories listings.
                </p>
              </div>
              <button style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "none",
                background: "#6366f1",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "13.5px",
                marginTop: "24px"
              }}>
                Open Admin Workspace
              </button>
            </div>

            {/* Creator Card */}
            <div
              onClick={() => setLoginRole("creator")}
              className="frosted-card"
              style={{
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "360px",
                textAlign: "center"
              }}
            >
              <div>
                <div style={{ width: "50px", height: "50px", borderRadius: "16px", backgroundColor: "rgba(236, 72, 153, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <Sparkles size={24} style={{ color: "#ec4899" }} />
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "var(--text-primary)" }}>Creator Studio</h3>
                <p style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                  Publish content reels, answer priority paid messages, broadcast live streams, and manage payout cash outs.
                </p>
              </div>
              <button style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "none",
                background: "linear-gradient(90deg, #ec4899 0%, #6366f1 100%)",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "13.5px",
                marginTop: "24px"
              }}>
                Open Creator Studio
              </button>
            </div>

            {/* Fan Card */}
            <div
              onClick={() => setLoginRole("fan")}
              className="frosted-card"
              style={{
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "360px",
                textAlign: "center"
              }}
            >
              <div>
                <div style={{ width: "50px", height: "50px", borderRadius: "16px", backgroundColor: "rgba(6, 182, 212, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                  <Users size={24} style={{ color: "#06b6d4" }} />
                </div>
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px", color: "var(--text-primary)" }}>Fan Lobby</h3>
                <p style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                  Discover top creators, view locked content, send virtual gifts, chat, play games, and top up coin packages.
                </p>
              </div>
              <button style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "none",
                background: "#06b6d4",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
                fontSize: "13.5px",
                marginTop: "24px"
              }}>
                Open Fan Portal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. ADMIN PORTAL LOGIN */}
      {loginRole === "admin" && (
        <div className="frosted-card" style={{
          width: "900px",
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          overflow: "hidden",
          padding: 0,
          animation: "fadeIn 0.4s ease"
        }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(99, 102, 241, 0.03) 100%)",
            color: "var(--text-primary)",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: "1px solid rgba(255, 255, 255, 0.3)"
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FanchatLogo size={48} />
                <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#6366f1" }}>fanchat. admin</h1>
              </div>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "8px" }}>
                Secure platform governance dashboard controls.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <Shield size={20} style={{ color: "#6366f1" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>System Configs & Pools</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <UserCheck size={20} style={{ color: "#6366f1" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Creator KYC Audits</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <DollarSign size={20} style={{ color: "#6366f1" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Immutable Ledger Journal</span>
              </div>
            </div>

            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              Secured by SHA-256 SSL. Portal #1.
            </div>
          </div>

          <div style={{ padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                onClick={() => { setLoginRole("select"); setLoginUsername(""); setLoginPassword(""); }}
                style={{ display: "flex", alignItems: "center", gap: "6px", color: "#6366f1", fontSize: "13px", fontWeight: 700, cursor: "pointer", marginBottom: "20px" }}
              >
                <ChevronLeft size={14} /> Back to selection
              </div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>Admin Security Portal</h2>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>
                Username: <code style={{ backgroundColor: "rgba(99,102,241,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#6366f1" }}>admin_fanchat</code>, Password: <code style={{ backgroundColor: "rgba(99,102,241,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#6366f1" }}>Fanchat@123</code>
              </p>

              <form onSubmit={handleSignIn} style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)" }}>Admin Username</label>
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="admin_fanchat"
                    className="glass-input"
                    style={{ width: "100%", padding: "12px 16px", marginTop: "6px", fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)" }}>Password</label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="glass-input"
                    style={{ width: "100%", padding: "12px 16px", marginTop: "6px", fontSize: "14px" }}
                  />
                </div>
                <button type="submit" style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: "14px", marginTop: "8px", boxShadow: "0 8px 24px rgba(99, 102, 241, 0.2)" }}>
                  Authenticate Admin Session
                </button>
              </form>
            </div>

            <div style={{ marginTop: "24px" }}>
              <h3 style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "10px" }}>Admin Preset</h3>
              {users.filter(u => u.role === "admin").map(u => (
                <div
                  key={u.id}
                  onClick={() => handleQuickLogin(u)}
                  style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.5)", cursor: "pointer", transition: "all 0.2s" }}
                >
                  <img src={u.avatar} alt={u.full_name} style={{ width: "32px", height: "32px", borderRadius: "50%" }} />
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{u.full_name}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>Role: {u.role.toUpperCase()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. CREATOR PORTAL LOGIN */}
      {loginRole === "creator" && (
        <div className="frosted-card" style={{
          width: "900px",
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          overflow: "hidden",
          padding: 0,
          animation: "fadeIn 0.4s ease"
        }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(236, 72, 153, 0.08) 0%, rgba(236, 72, 153, 0.03) 100%)",
            color: "var(--text-primary)",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: "1px solid rgba(255, 255, 255, 0.3)"
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FanchatLogo size={48} />
                <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#ec4899" }}>fanchat. creator</h1>
              </div>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "8px" }}>
                Creator studio portal workspace panel.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <Sparkles size={20} style={{ color: "#ec4899" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Live Video streaming broadcasting</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <MessageSquare size={20} style={{ color: "#ec4899" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Priority Fan Chats & DMs</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <Sparkles size={20} style={{ color: "#ec4899" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Merchandising Store catalog</span>
              </div>
            </div>

            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              Broadcaster studio access node. Portal #2.
            </div>
          </div>

          <div style={{ padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                onClick={() => { setLoginRole("select"); setLoginUsername(""); setLoginPassword(""); }}
                style={{ display: "flex", alignItems: "center", gap: "6px", color: "#ec4899", fontSize: "13px", fontWeight: 700, cursor: "pointer", marginBottom: "20px" }}
              >
                <ChevronLeft size={14} /> Back to selection
              </div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>Creator Studio Sign In</h2>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>
                Username: <code style={{ backgroundColor: "rgba(236,72,153,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#ec4899" }}>LilaGlow</code> or <code style={{ backgroundColor: "rgba(236,72,153,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#ec4899" }}>PixelMaster</code>, Password: <code style={{ backgroundColor: "rgba(236,72,153,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#ec4899" }}>Fanchat@123</code>
              </p>

              <form onSubmit={handleSignIn} style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)" }}>Creator Username / Handle</label>
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="e.g. LilaGlow"
                    className="glass-input"
                    style={{ width: "100%", padding: "12px 16px", marginTop: "6px", fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)" }}>Password</label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="glass-input"
                    style={{ width: "100%", padding: "12px 16px", marginTop: "6px", fontSize: "14px" }}
                  />
                </div>
                <button type="submit" style={{ background: "linear-gradient(90deg, #ec4899 0%, #6366f1 100%)", color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: "14px", marginTop: "8px", boxShadow: "0 8px 24px rgba(236, 72, 153, 0.2)" }}>
                  Enter Creator Studio
                </button>
              </form>
            </div>

            <div style={{ marginTop: "24px" }}>
              <h3 style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "10px" }}>Creator Presets</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {users.filter(u => u.role === "creator").map(u => (
                  <div
                    key={u.id}
                    onClick={() => handleQuickLogin(u)}
                    style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.5)", cursor: "pointer", transition: "all 0.2s" }}
                  >
                    <img src={u.avatar} alt={u.full_name} style={{ width: "28px", height: "28px", borderRadius: "50%" }} />
                    <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      <div style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-primary)" }}>{u.full_name}</div>
                      <div style={{ fontSize: "9px", color: "var(--text-secondary)" }}>@{u.username}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. FAN PORTAL LOGIN */}
      {loginRole === "fan" && (
        <div className="frosted-card" style={{
          width: "900px",
          display: "grid",
          gridTemplateColumns: "1fr 1.2fr",
          overflow: "hidden",
          padding: 0,
          animation: "fadeIn 0.4s ease"
        }}>
          <div style={{
            background: "linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(6, 182, 212, 0.03) 100%)",
            color: "var(--text-primary)",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: "1px solid rgba(255, 255, 255, 0.3)"
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <FanchatLogo size={48} />
                <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#06b6d4" }}>fanchat. fan</h1>
              </div>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginTop: "8px" }}>
                Connect and support your favorite creators.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <Users size={20} style={{ color: "#06b6d4" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Private Chats & custom interactions</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <Gift size={20} style={{ color: "#06b6d4" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Interactive virtual emojis & gifts</span>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", color: "var(--text-primary)" }}>
                <Sparkles size={20} style={{ color: "#06b6d4" }} />
                <span style={{ fontSize: "13px", fontWeight: 600 }}>Minigames & Spin the Wheel</span>
              </div>
            </div>

            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              Platform community lobby access. Portal #3.
            </div>
          </div>

          <div style={{ padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div
                onClick={() => { setLoginRole("select"); setLoginUsername(""); setLoginPassword(""); }}
                style={{ display: "flex", alignItems: "center", gap: "6px", color: "#06b6d4", fontSize: "13px", fontWeight: 700, cursor: "pointer", marginBottom: "20px" }}
              >
                <ChevronLeft size={14} /> Back to selection
              </div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text-primary)" }}>Fan Portal Login</h2>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginTop: "4px" }}>
                Username: <code style={{ backgroundColor: "rgba(6,182,212,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#06b6d4" }}>SaraDance</code>, Password: <code style={{ backgroundColor: "rgba(6,182,212,0.06)", padding: "2px 6px", borderRadius: "4px", color: "#06b6d4" }}>Fanchat@123</code>
              </p>

              <form onSubmit={handleSignIn} style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)" }}>Username</label>
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="e.g. SaraDance"
                    className="glass-input"
                    style={{ width: "100%", padding: "12px 16px", marginTop: "6px", fontSize: "14px" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)" }}>Password</label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="glass-input"
                    style={{ width: "100%", padding: "12px 16px", marginTop: "6px", fontSize: "14px" }}
                  />
                </div>
                <button type="submit" style={{ backgroundColor: "#06b6d4", color: "#fff", border: "none", borderRadius: "12px", padding: "14px", fontWeight: 700, cursor: "pointer", fontSize: "14px", marginTop: "8px", boxShadow: "0 8px 24px rgba(6, 182, 212, 0.2)" }}>
                  Enter Fan Lobby
                </button>
              </form>
            </div>

            <div style={{ marginTop: "24px" }}>
              <h3 style={{ fontSize: "12px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "10px" }}>Fan Preset</h3>
              {users.filter(u => u.role === "fan").map(u => (
                <div
                  key={u.id}
                  onClick={() => handleQuickLogin(u)}
                  style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.5)", cursor: "pointer", transition: "all 0.2s" }}
                >
                  <img src={u.avatar} alt={u.full_name} style={{ width: "32px", height: "32px", borderRadius: "50%" }} />
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>{u.full_name}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>Role: {u.role.toUpperCase()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
