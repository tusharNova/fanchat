import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorMerch = () => {
  const {
    currentUser,
    storeItems,
    setStoreItems,
    newStoreName,
    setNewStoreName,
    newStoreKind,
    setNewStoreKind,
    newStoreCoins,
    setNewStoreCoins,
    handleCreatorCreateStoreItem,
    triggerToast
  } = useApp();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "24px" }}>
      {/* Add Merch form */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Publish Customized Creator Merch</h3>
        <p style={{ fontSize: "12px", color: "#64748b", marginBottom: "20px" }}>Offer custom emojis, sticker files, profiles frames or digital themes to your fans.</p>
        
        <form onSubmit={handleCreatorCreateStoreItem} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Item Name</label>
            <input type="text" value={newStoreName} onChange={e => setNewStoreName(e.target.value)} placeholder="e.g. Acoustic Guitar Sticker" className="glass-input" style={{ width: "100%", marginTop: "4px" }} required />
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Item Format</label>
            <select value={newStoreKind} onChange={(e) => setNewStoreKind(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
              <option value="emoji">Emoji Token pack</option>
              <option value="sticker">Sticker image file</option>
              <option value="frame">Profile Avatar Border Frame</option>
              <option value="theme">Chat Room Theme Skin</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Price in coins</label>
            <input type="number" value={newStoreCoins} onChange={e => setNewStoreCoins(Number(e.target.value))} className="glass-input" style={{ width: "100%", marginTop: "4px" }} min={10} />
          </div>
          <button type="submit" style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", padding: "12px", fontWeight: 600, cursor: "pointer", marginTop: "12px" }}>
            Upload Customized Merch Item
          </button>
        </form>
      </div>

      {/* Active merch catalogue */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px" }}>My Creator Store Catalog</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {storeItems.filter(item => item.creator_id === currentUser?.id).length === 0 ? (
            <p style={{ color: "#64748b", gridColumn: "span 2" }}>No merch items published yet.</p>
          ) : (
            storeItems.filter(item => item.creator_id === currentUser?.id).map(item => (
              <div key={item.id} style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px", display: "flex", gap: "12px", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ fontSize: "24px" }}>{item.preview_url}</span>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: "14px" }}>{item.name}</h4>
                    <span style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>{item.kind}</span>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, color: "#10b981", fontSize: "14px" }}>{item.coins} coins</div>
                  <button
                    onClick={() => {
                      setStoreItems(prev => prev.filter(i => i.id !== item.id));
                      triggerToast("Merch catalog item deleted.");
                    }}
                    style={{ border: "none", background: "none", color: "#ef4444", fontSize: "11px", fontWeight: 700, cursor: "pointer", marginTop: "4px" }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatorMerch;
