import React from "react";
import { useApp } from "../../context/AppContext";

const AdminBanners = () => {
  const { banners, setBanners, newBannerTitle, setNewBannerTitle, newBannerUrl, setNewBannerUrl, newBannerPlacement, setNewBannerPlacement, handleCreateBanner } = useApp();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Promotional Banners</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Create and manage promotional banners displayed across the fan app.</p>
        <form onSubmit={handleCreateBanner} style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr auto", gap: "12px", marginBottom: "24px", alignItems: "end" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Banner Title</label>
            <input type="text" value={newBannerTitle} onChange={e => setNewBannerTitle(e.target.value)} placeholder="e.g. Double Coins Week!" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Image URL</label>
            <input type="text" value={newBannerUrl} onChange={e => setNewBannerUrl(e.target.value)} placeholder="https://..." className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Placement</label>
            <select value={newBannerPlacement} onChange={e => setNewBannerPlacement(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
              <option value="home">Home</option>
              <option value="discovery">Discovery</option>
              <option value="wallet">Wallet</option>
              <option value="live">Live</option>
            </select>
          </div>
          <button type="submit" style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", padding: "11px 20px", fontWeight: 700, cursor: "pointer" }}>Add</button>
        </form>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {banners.map(b => (
            <div key={b.id} style={{ display: "flex", gap: "16px", alignItems: "center", border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "16px" }}>
              <img src={b.image_url} alt={b.title} style={{ width: "120px", height: "64px", borderRadius: "10px", objectFit: "cover" }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ fontWeight: 700 }}>{b.title}</h4>
                <span style={{ fontSize: "11px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>Placement: {b.placement}</span>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <span style={{ padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, backgroundColor: b.is_active ? "#dcfce7" : "#fee2e2", color: b.is_active ? "#15803d" : "#ef4444" }}>{b.is_active ? "Active" : "Hidden"}</span>
                <button onClick={() => setBanners(prev => prev.filter(x => x.id !== b.id))} style={{ border: "none", background: "none", color: "#ef4444", cursor: "pointer", fontWeight: 700 }}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminBanners;
