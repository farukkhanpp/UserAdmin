"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { PageLoader } from "@/components/ui/Loader";
import { useAuth } from "@/hooks/useAuth";

const titles: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/doctors": "Find doctors",
  "/dashboard/appointments": "Appointment history",
  "/dashboard/nearby": "Nearby diagnostics",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, checking, logout } = useAuth({ protect: true, redirectTo: "/login" });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand-50 dark:bg-ink">
        <PageLoader label="Loading your dashboard" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-sand-50 dark:bg-ink">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onLogout={logout} />
      <div className="flex min-h-screen flex-1 flex-col">
        <Topbar
          title={titles[pathname] || "Dashboard"}
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
          onLogout={logout}
        />
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
