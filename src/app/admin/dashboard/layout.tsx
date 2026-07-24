"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Topbar from "@/components/layout/Topbar";
import { PageLoader } from "@/components/ui/Loader";
import { useAuth } from "@/hooks/useAuth";

const titles: Record<string, string> = {
  "/admin/dashboard": "Overview",
  "/admin/dashboard/departments": "Departments",
  "/admin/dashboard/doctors": "Doctors",
  "/admin/dashboard/appointments": "Appointments",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, checking, logout } = useAuth({ protect: true, redirectTo: "/login" });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-sand-50 dark:bg-ink">
        <PageLoader label="Loading admin console" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-sand-50 dark:bg-ink">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onLogout={logout} />
      <div className="flex min-h-screen flex-1 flex-col">
        <Topbar
          title={titles[pathname] || "Admin"}
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
          onLogout={logout}
        />
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
