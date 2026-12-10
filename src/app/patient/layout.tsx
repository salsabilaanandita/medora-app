import React from "react";
import { PatientSidebar } from "@/components/layout/patient-sidebar";
import { PatientTopbar } from "@/components/layout/patient-topbar";
import { AuthGuard } from "@/components/auth/auth-guard";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="patient">
    <div className="flex h-screen bg-[#F7F8F5] text-[#162226]">
      {/* 260px Sidebar */}
      <PatientSidebar />

      {/* Main Content Area (1180px) */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 h-screen">
        <PatientTopbar />
        <main data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-9 flex flex-col gap-6 max-w-[1200px] w-full">
          {children}
        </main>
      </div>
    </div>
    </AuthGuard>
  );
}
