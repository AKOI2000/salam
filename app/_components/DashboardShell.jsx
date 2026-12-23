"use client";

import { Toaster } from "react-hot-toast";
import { useDashboard } from "@/app/context/DashboardContext";
import Sidebar from "@/app/_components/Sidebar";
import DashboardHead from "@/app/_components/DashboardHead";

export default function DashboardShell({ children }) {
  const { theme, sidebarCollapsed } = useDashboard();

  return (
    <div
      className={`dashboard ${sidebarCollapsed ? "dashboard--rail" : "dashboard--expanded"}`}
      data-theme={theme}
    >
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3800,
          style: {
            fontSize: "1.45rem",
            padding: "1.2rem 1.8rem",
            minWidth: "28rem",
            borderRadius: "1.2rem",
            background: theme === "dark" ? "#24242b" : "#18181b",
            color: "#f7f6f2",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.22)",
          },
          success: {
            iconTheme: {
              primary: "#f4c84c",
              secondary: "#18181b",
            },
          },
          error: {
            style: {
              background: "#dc2626",
              color: "#ffffff",
            },
          },
        }}
      />

      <Sidebar />

      <div className="dashboard__main">
        <DashboardHead />
        <main className="dashboard__content">{children}</main>
      </div>
    </div>
  );
}
