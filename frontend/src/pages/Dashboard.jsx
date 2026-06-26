import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import AdminDashboard from "./admin/AdminDashboard";
import CreatorDashboard from "./creator/CreatorDashboard";
import FanDashboard from "./fan/FanDashboard";
import Toast from "../components/Toast";
import CallOverlay from "../components/CallOverlay";

const DashboardPage = () => {
  const { currentUser, isHydrated, toastMessage } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (isHydrated && !currentUser) {
      navigate("/login");
    }
  }, [currentUser, isHydrated, navigate]);

  if (!isHydrated) {
    return (
      <div style={{
        display: "flex",
        width: "100vw",
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--text-primary)",
        fontSize: "18px",
        fontWeight: 600
      }}>
        Loading Session...
      </div>
    );
  }

  if (!currentUser) return null;

  return (
    <>
      {currentUser.role === "admin" && <AdminDashboard />}
      {currentUser.role === "creator" && <CreatorDashboard />}
      {currentUser.role === "fan" && <FanDashboard />}
      
      {/* Global Overlays */}
      <Toast message={toastMessage} />
      <CallOverlay />
    </>
  );
};

export default DashboardPage;
