import React from "react";
import { useApp } from "../../context/AppContext";

const AdminCategories = () => {
  const { categories, setCategories, newCatName, setNewCatName, newCatSlug, setNewCatSlug, handleCreateCategory } = useApp();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Category Management</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Manage niche categories for creator discovery and content filtering.</p>
        <form onSubmit={handleCreateCategory} style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
          <input type="text" value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="Category Name" className="glass-input" style={{ flex: 1 }} required />
          <input type="text" value={newCatSlug} onChange={e => setNewCatSlug(e.target.value)} placeholder="slug-value" className="glass-input" style={{ flex: 1 }} required />
          <button type="submit" style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "10px", padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>Add</button>
        </form>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {categories.map(cat => (
            <div key={cat.id} style={{ border: "1px solid rgba(255,255,255,0.6)", background: "rgba(255,255,255,0.3)", borderRadius: "16px", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 700 }}>{cat.name}</div>
                <div style={{ fontSize: "11px", color: "#64748b" }}>/{cat.slug}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ padding: "3px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, backgroundColor: cat.isActive ? "#dcfce7" : "#fee2e2", color: cat.isActive ? "#15803d" : "#ef4444" }}>{cat.isActive ? "Active" : "Off"}</span>
                <button onClick={() => setCategories(prev => prev.filter(c => c.id !== cat.id))} style={{ border: "none", background: "none", color: "#ef4444", cursor: "pointer", fontWeight: 700, fontSize: "14px" }}>×</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminCategories;
