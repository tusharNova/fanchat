import React from "react";
import { useApp } from "../../context/AppContext";

const AdminCommunication = () => {
  const {
    broadcastMessages, setBroadcastMessages, broadcastTitle, setBroadcastTitle,
    broadcastBody, setBroadcastBody, broadcastAud, setBroadcastAud,
    pushTitle, setPushTitle, pushBody, setPushBody, pushAudience, setPushAudience,
    triggerToast
  } = useApp();

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastBody) return;
    const item = {
      id: broadcastMessages.length + 1, title: broadcastTitle, body: broadcastBody,
      audience: broadcastAud, timestamp: new Date().toISOString().replace("T", " ").slice(0, 16)
    };
    setBroadcastMessages(prev => [item, ...prev]);
    setBroadcastTitle(""); setBroadcastBody("");
    triggerToast("Broadcast announcement dispatched!");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Broadcast Composer */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Send Platform Broadcast</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Send alerts and announcements directly to user dashboards.</p>
        <form onSubmit={handleBroadcast} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Title</label>
              <input type="text" value={broadcastTitle} onChange={e => setBroadcastTitle(e.target.value)} placeholder="Announcement title..." className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Target Audience</label>
              <select value={broadcastAud} onChange={e => setBroadcastAud(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
                <option value="all">Everyone</option>
                <option value="creator">Creators Only</option>
                <option value="fan">Fans Only</option>
              </select>
            </div>
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Message Body</label>
            <textarea value={broadcastBody} onChange={e => setBroadcastBody(e.target.value)} placeholder="Write your message..." className="glass-input" style={{ width: "100%", height: "80px", marginTop: "4px", resize: "none" }} required />
          </div>
          <button type="submit" style={{ padding: "12px", backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", fontWeight: 700, cursor: "pointer" }}>
            Broadcast Alert
          </button>
        </form>
      </div>

      {/* FCM Push Composer */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Push Notification Composer</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Simulate FCM Cloud Messages to user device pools.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "500px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Notification Title</label>
            <input type="text" placeholder="e.g. Lila Thompson is live!" value={pushTitle} onChange={e => setPushTitle(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }} />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Message Body</label>
            <textarea placeholder="Notification body..." value={pushBody} onChange={e => setPushBody(e.target.value)} className="glass-input" style={{ width: "100%", height: "70px", marginTop: "4px", resize: "none" }} />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Target</label>
            <select value={pushAudience} onChange={e => setPushAudience(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
              <option value="all">All Devices</option>
              <option value="creator">Creators Only</option>
              <option value="fan">Fans Only</option>
            </select>
          </div>
          <button onClick={() => { if (!pushTitle || !pushBody) { triggerToast("Fill all fields!"); return; } triggerToast(`FCM notification sent to: ${pushAudience}`); setPushTitle(""); setPushBody(""); }} style={{ backgroundColor: "#4f46e5", color: "#fff", border: "none", padding: "12px", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>
            Simulate Push Broadcast
          </button>
        </div>
      </div>

      {/* Sent Announcements */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>Sent Announcements</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {broadcastMessages.map(msg => (
            <div key={msg.id} style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <h4 style={{ fontWeight: 700 }}>{msg.title}</h4>
                  <span style={{ fontSize: "10px", backgroundColor: "#f1f5f9", padding: "2px 8px", borderRadius: "8px", fontWeight: 700 }}>{msg.audience.toUpperCase()}</span>
                </div>
                <p style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>{msg.body}</p>
                <span style={{ fontSize: "11px", color: "#94a3b8" }}>{msg.timestamp}</span>
              </div>
              <button onClick={() => setBroadcastMessages(prev => prev.filter(m => m.id !== msg.id))} style={{ padding: "6px 12px", backgroundColor: "#fee2e2", color: "#ef4444", border: "none", borderRadius: "8px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminCommunication;
