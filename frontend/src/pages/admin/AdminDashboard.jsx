import React from "react";
import { useApp } from "../../context/AppContext";
import AdminSidebar from "../../components/admin/AdminSidebar";
import AdminOverview from "./AdminOverview";
import AdminCreators from "./AdminCreators";
import AdminKyc from "./AdminKyc";
import AdminUsers from "./AdminUsers";
import AdminPricing from "./AdminPricing";
import AdminPayouts from "./AdminPayouts";
import AdminLedger from "./AdminLedger";
import AdminCategories from "./AdminCategories";
import AdminBanners from "./AdminBanners";
import AdminGifts from "./AdminGifts";
import AdminTutorials from "./AdminTutorials";
import AdminReports from "./AdminReports";
import AdminCommunication from "./AdminCommunication";
import AdminAiModeration from "./AdminAiModeration";
import AdminLiveMonitor from "./AdminLiveMonitor";
import AdminSystemSettings from "./AdminSystemSettings";

const tabMap = {
  overview: AdminOverview,
  creators: AdminCreators,
  kyc: AdminKyc,
  users: AdminUsers,
  pricing: AdminPricing,
  recharge: AdminPricing, // same component
  gifts: AdminGifts,
  payouts: AdminPayouts,
  ledger: AdminLedger,
  categories: AdminCategories,
  banners: AdminBanners,
  tutorials: AdminTutorials,
  reports: AdminReports,
  push_composer: AdminCommunication,
  sub_admins: AdminSystemSettings,
  communication: AdminCommunication,
  ai_moderation: AdminAiModeration,
  live_monitor: AdminLiveMonitor,
  random_connect: AdminSystemSettings,
  themes_manager: AdminSystemSettings,
  system_settings: AdminSystemSettings,
};

const tabTitles = {
  overview: "Dashboard Overview",
  creators: "Creators Database",
  kyc: "KYC Verification",
  users: "Fan Users Directory",
  pricing: "Coins & Pricing Rules",
  recharge: "Recharge Packages",
  gifts: "Gift Catalogue",
  payouts: "Payouts / Withdrawals",
  ledger: "Global Ledger Journal",
  categories: "Manage Categories",
  banners: "Promotional Banners",
  tutorials: "Tutorial Videos",
  reports: "Reports & Feedbacks",
  push_composer: "Push Composer",
  sub_admins: "Sub-Admins & Permissions",
  communication: "Dispatch & Broadcasts",
  ai_moderation: "AI Content Guard",
  live_monitor: "Monitor Live Rooms",
  random_connect: "Matching Engine Config",
  themes_manager: "Chat Themes Scheduler",
  system_settings: "System Settings",
};

const AdminDashboard = () => {
  const { adminTab, currentUser } = useApp();
  const ActiveTab = tabMap[adminTab] || AdminOverview;

  return (
    <div style={{ display: "flex", width: "100%", height: "100vh" }}>
      <AdminSidebar />

      <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", height: "100%", overflowY: "auto" }}>
        {/* Header */}
        <div style={{ padding: "32px 40px 0", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
          <div>
            <h1 style={{ fontSize: "26px", fontWeight: 700, color: "var(--text-primary)" }}>
              {tabTitles[adminTab] || "Admin Console"}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "13px", marginTop: "4px" }}>
              Logged in as {currentUser?.full_name} — SuperAdmin
            </p>
          </div>
        </div>

        {/* Tab Content */}
        <div style={{ padding: "0 40px 40px" }}>
          <ActiveTab />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
