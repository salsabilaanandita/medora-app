'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Stethoscope,
  Users,
  CalendarCheck,
  Layers,
  FileText,
  ShieldCheck,
  Settings,
} from 'lucide-react';
import { LogoutButton } from '@/components/auth/logout-button';

const adminNavItems = [
  { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Doctors', href: '/admin/doctors', icon: Stethoscope },
  { label: 'Patients', href: '/admin/patients', icon: Users },
  { label: 'Appointments', href: '/admin/appointments', icon: CalendarCheck },
  { label: 'Services', href: '/admin/services', icon: Layers },
  { label: 'Articles', href: '/admin/articles', icon: FileText },
  { label: 'Users & Roles', href: '/admin/users', icon: ShieldCheck },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside data-lenis-prevent className="w-[260px] h-screen sticky top-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col justify-between border-r border-[#DCE4E2] bg-white font-sans shrink-0 p-6">
      <div className="flex flex-col gap-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex flex-col">
            <Image src="/images/medora-logo.png" alt="MEDORA" width={170} height={41} className="h-8 w-auto" />
            <span className="text-[11px] font-semibold text-[#0D5C63] -mt-1">
              Admin Console
            </span>
          </div>
        </Link>

        <nav className="flex flex-col gap-1">
          {adminNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/admin/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#093B40] text-white font-semibold'
                    : 'text-[#55666B] hover:bg-[#F7F8F5] hover:text-[#162226]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 stroke-[1.5] ${
                    isActive ? 'text-white' : 'text-[#55666B]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#EFF3F1] space-y-3">
        <div className="flex items-center gap-3 p-2.5 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg">
          <div className="w-9 h-9 rounded-lg bg-[#093B40] text-white font-bold text-xs flex items-center justify-center shrink-0">
            AD
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#162226] truncate">Admin Console</p>
            <p className="text-[11px] text-[#1F7A63] font-medium truncate">Security Audit Active</p>
          </div>
        </div>

        <LogoutButton
          label="Sign out"
          className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#55666B] hover:text-[#C84B4B] transition-colors"
        />
      </div>
    </aside>
  );
}
