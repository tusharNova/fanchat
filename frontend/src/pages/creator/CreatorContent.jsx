import React from "react";
import { useApp } from "../../context/AppContext";

const CreatorContent = () => {
  const {
    currentUser, contentItems, setContentItems,
    newPostCaption, setNewPostCaption, newPostType, setNewPostType,
    newPostAccess, setNewPostAccess, newPostCoins, setNewPostCoins,
    newPostTier, setNewPostTier, newPostMediaUrl, setNewPostMediaUrl,
    handleCreatorCreatePost, triggerToast
  } = useApp();

  const myContent = contentItems.filter(c => c.creator_id === currentUser?.id);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Post Creation Form */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Publish New Content Post</h3>
        <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Create stories, reels and posts for your fans.</p>
        <form onSubmit={handleCreatorCreatePost} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Caption</label>
            <textarea value={newPostCaption} onChange={e => setNewPostCaption(e.target.value)} placeholder="Write your post caption..." className="glass-input" style={{ width: "100%", height: "80px", marginTop: "4px", resize: "none" }} required />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Content Type</label>
              <select value={newPostType} onChange={e => setNewPostType(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
                <option value="post">Post</option>
                <option value="reel">Reel</option>
                <option value="story">Story</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: 600 }}>Access Level</label>
              <select value={newPostAccess} onChange={e => setNewPostAccess(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
                <option value="public">Public</option>
                <option value="subscribers">Subscribers Only</option>
                <option value="ppv">Pay-Per-View (PPV)</option>
              </select>
            </div>
            {newPostAccess === "ppv" && (
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Unlock Price (coins)</label>
                <input type="number" value={newPostCoins} onChange={e => setNewPostCoins(Number(e.target.value))} className="glass-input" style={{ width: "100%", marginTop: "4px" }} min={5} />
              </div>
            )}
            {newPostAccess === "subscribers" && (
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600 }}>Required Tier</label>
                <select value={newPostTier} onChange={e => setNewPostTier(e.target.value)} className="glass-input" style={{ width: "100%", marginTop: "4px" }}>
                  <option value="">Any Subscriber</option>
                  <option value="Silver">Silver+</option>
                  <option value="Gold">Gold+</option>
                  <option value="Premium">Premium Only</option>
                </select>
              </div>
            )}
          </div>
          <div>
            <label style={{ fontSize: "12px", fontWeight: 600 }}>Media URL (optional)</label>
            <input type="text" value={newPostMediaUrl} onChange={e => setNewPostMediaUrl(e.target.value)} placeholder="https://images.unsplash.com/..." className="glass-input" style={{ width: "100%", marginTop: "4px" }} />
          </div>
          <button type="submit" style={{ backgroundColor: "#6366f1", color: "#fff", border: "none", borderRadius: "12px", padding: "12px", fontWeight: 700, cursor: "pointer" }}>
            Publish Post
          </button>
        </form>
      </div>

      {/* Content List */}
      <div className="frosted-card">
        <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "16px" }}>My Published Content</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {myContent.map(post => (
            <div key={post.id} style={{ display: "flex", gap: "16px", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", alignItems: "center" }}>
              <img src={post.thumbnail_url} alt={post.caption} style={{ width: "72px", height: "72px", borderRadius: "10px", objectFit: "cover", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, marginBottom: "6px", fontSize: "14px" }}>{post.caption}</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "10px", backgroundColor: "#dbeafe", color: "#1e40af", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>{post.content_type.toUpperCase()}</span>
                  <span style={{ fontSize: "10px", backgroundColor: "#f3e8ff", color: "#7c3aed", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>{post.access.toUpperCase()}</span>
                  {post.unlock_coins > 0 && <span style={{ fontSize: "10px", backgroundColor: "#fef3c7", color: "#d97706", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>{post.unlock_coins}c to unlock</span>}
                </div>
                <div style={{ fontSize: "12px", color: "#64748b", marginTop: "6px" }}>👍 {post.likes} likes · 👁 {post.views} views</div>
              </div>
              <button onClick={() => { setContentItems(prev => prev.filter(p => p.id !== post.id)); triggerToast("Post deleted."); }} style={{ border: "none", background: "none", color: "#ef4444", cursor: "pointer", fontWeight: 700, fontSize: "18px" }}>×</button>
            </div>
          ))}
          {myContent.length === 0 && <p style={{ color: "#94a3b8", textAlign: "center" }}>No posts yet. Create your first post above!</p>}
        </div>
      </div>
    </div>
  );
};

export default CreatorContent;
