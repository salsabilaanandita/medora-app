import React from 'react';
import { AdminSidebar } from '@/components/layout/admin-sidebar';
import { AdminTopbar } from '@/components/layout/admin-topbar';
import { AuthGuard } from '@/components/auth/auth-guard';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard role="admin">
    <div className="h-screen flex bg-[#F7F8F5] text-[#162226]">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0 min-h-0 h-screen">
        <AdminTopbar />
        <main data-lenis-prevent className="flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-6 md:p-8 max-w-[1240px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
    </AuthGuard>
  );
}
