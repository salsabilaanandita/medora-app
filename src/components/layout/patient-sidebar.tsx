'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  FileText,
  Pill,
  Bell,
  User,
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { LogoutButton } from '@/components/auth/logout-button';

export function PatientSidebar() {
  const pathname = usePathname();
  const { currentUser } = useAuth();
  const userName = currentUser?.name ?? '';
  const userInitials = userName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'P';

  const menuItems = [
    { label: 'Overview', icon: LayoutDashboard, href: '/patient/dashboard' },
    { label: 'My Appointments', icon: Calendar, href: '/patient/appointments' },
    { label: 'Book Appointment', icon: PlusCircle, href: '/patient/book-appointment' },
    { label: 'Medical Records', icon: FileText, href: '/patient/medical-records' },
    { label: 'Prescriptions', icon: Pill, href: '/patient/prescriptions' },
    { label: 'Notifications', icon: Bell, href: '/patient/notifications', badge: '3' },
    { label: 'My Profile', icon: User, href: '/patient/profile' },
  ];

  return (
    <aside data-lenis-prevent className="w-[260px] h-screen sticky top-0 shrink-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden bg-white flex flex-col justify-between p-6 font-sans border-r border-[#DCE4E2]">
      <div className="flex flex-col gap-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex flex-col">
            <Image src="/images/medora-logo.png" alt="MEDORA" width={170} height={41} className="h-8 w-auto" />
            <span className="text-[11px] font-semibold text-[#0D5C63] -mt-1">
              Patient Portal
            </span>
          </div>
        </Link>

        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[#0D5C63] font-semibold bg-[#E4F3EF]'
                    : 'text-[#55666B] hover:text-[#162226] hover:bg-[#F7F8F5]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 stroke-[1.5] ${
                      isActive ? 'text-[#0D5C63]' : 'text-[#55666B]'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#0D5C63] text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#EFF3F1] space-y-3">
        <Link href="/patient/profile" className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F7F8F5] transition-colors">
          <div className="relative w-10 h-10 rounded-lg bg-[#E4F3EF] text-[#0D5C63] font-bold text-xs flex items-center justify-center shrink-0 overflow-hidden">
            <span className="select-none">{userInitials}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#162226] truncate">{userName}</p>
            <p className="text-[11px] text-[#1F7A63] font-medium truncate">Patient Account</p>
          </div>
        </Link>

        <LogoutButton
          label="Sign out"
          className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-[#55666B] hover:text-[#C84B4B] transition-colors"
        />
      </div>
    </aside>
  );
}
