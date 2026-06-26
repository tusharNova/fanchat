import React from "react";
import { useApp } from "../../context/AppContext";
import CreatorSidebar from "../../components/creator/CreatorSidebar";
import CreatorOverview from "./CreatorOverview";
import CreatorContent from "./CreatorContent";
import CreatorChats from "./CreatorChats";
import CreatorRequests from "./CreatorRequests";
import CreatorLiveStream from "./CreatorLiveStream";
import CreatorBattles from "./CreatorBattles";
import CreatorConnections from "./CreatorConnections";
import CreatorAdminAlerts from "./CreatorAdminAlerts";
import CreatorPricing from "./CreatorPricing";
import CreatorSubscriptions from "./CreatorSubscriptions";
import CreatorGifts from "./CreatorGifts";
import CreatorMerch from "./CreatorMerch";
import CreatorKyc from "./CreatorKyc";
import CreatorPayouts from "./CreatorPayouts";
import CreatorReferrals from "./CreatorReferrals";
import CreatorActivityLogs from "./CreatorActivityLogs";

const tabMap = {
  overview: CreatorOverview,
  content_manager: CreatorContent,
  chats: CreatorChats,
  custom_requests: CreatorRequests,
  live_stream: CreatorLiveStream,
  battles: CreatorBattles,
  connections: CreatorConnections,
  admin_alerts: CreatorAdminAlerts,
  pricing: CreatorPricing,
  subscriptions: CreatorSubscriptions,
  gifts: CreatorGifts,
  merch: CreatorMerch,
  kyc: CreatorKyc,
  payouts: CreatorPayouts,
  referrals: CreatorReferrals,
  activity_logs: CreatorActivityLogs,
};

const CreatorDashboard = () => {
  const { creatorTab, currentUser, handleCreatorAvailability } = useApp();
  const ActiveTab = tabMap[creatorTab] || CreatorOverview;

  return (
    <div style={{ display: "flex", width: "100%", height: "100vh" }}>
      <CreatorSidebar />

      {/* Creator Workspace Content */}
      <div style={{ flexGrow: 1, padding: "40px", overflowY: "auto", display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)" }}>Creator Studio Dashboard</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Manage content publications, live streams, fan requests, and double-entry earnings cashouts.</p>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.2)", color: "#047857", padding: "10px 20px", borderRadius: "12px", fontWeight: 700, fontSize: "14px" }}>
              Earnings Balance: {currentUser?.earnings_balance || 0} coins
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <button onClick={() => handleCreatorAvailability("available")} style={{ padding: "8px 16px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.6)", fontSize: "12px", fontWeight: 700, backgroundColor: currentUser?.availability === "available" ? "#dcfce7" : "rgba(255,255,255,0.4)", color: currentUser?.availability === "available" ? "#15803d" : "var(--text-primary)", cursor: "pointer", backdropFilter: "blur(4px)", transition: "all 0.2s" }}>Available</button>
              <button onClick={() => handleCreatorAvailability("busy")} style={{ padding: "8px 16px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.6)", fontSize: "12px", fontWeight: 700, backgroundColor: currentUser?.availability === "busy" ? "#fee2e2" : "rgba(255,255,255,0.4)", color: currentUser?.availability === "busy" ? "#b91c1c" : "var(--text-primary)", cursor: "pointer", backdropFilter: "blur(4px)", transition: "all 0.2s" }}>Busy</button>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Content */}
        <div style={{ flexGrow: 1 }}>
          <ActiveTab />
        </div>
      </div>
    </div>
  );
};

export default CreatorDashboard;
