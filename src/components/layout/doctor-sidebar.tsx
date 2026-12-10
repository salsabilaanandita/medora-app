'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarDays,
  CalendarCheck2,
  Users,
  FileSpreadsheet,
  Pill,
  UserCheck,
} from 'lucide-react';
import { INITIAL_DOCTORS } from '@/lib/mock-data';
import { useAuth } from '@/contexts/auth-context';
import { useCurrentDoctor } from '@/hooks/use-current-doctor';
import { LogoutButton } from '@/components/auth/logout-button';

const doctorNavItems = [
  { label: 'Overview', href: '/doctor/dashboard', icon: LayoutDashboard },
  { label: 'My Schedule', href: '/doctor/schedule', icon: CalendarDays },
  { label: 'Appointments', href: '/doctor/appointments', icon: CalendarCheck2 },
  { label: 'Patients', href: '/doctor/patients', icon: Users },
  { label: 'Consultation Notes', href: '/doctor/consultation-notes', icon: FileSpreadsheet },
  { label: 'Prescriptions', href: '/doctor/prescriptions', icon: Pill },
  { label: 'Profile', href: '/doctor/profile', icon: UserCheck },
];

export function DoctorSidebar() {
  const pathname = usePathname();
  const { currentUser } = useAuth();
  const doctor = useCurrentDoctor();
  const doc = doctor ?? INITIAL_DOCTORS[0];

  return (
    <aside data-lenis-prevent className="w-[260px] h-screen sticky top-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex flex-col justify-between border-r border-[#DCE4E2] bg-white font-sans shrink-0 p-6">
      <div className="flex flex-col gap-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex flex-col">
            <Image src="/images/medora-logo.png" alt="MEDORA" width={170} height={41} className="h-8 w-auto" />
            <span className="text-[11px] font-semibold text-[#1F7A63] -mt-1">
              Doctor Workspace
            </span>
          </div>
        </Link>

        <nav className="flex flex-col gap-1">
          {doctorNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== '/doctor/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E4F3EF] text-[#0D5C63] font-semibold'
                    : 'text-[#55666B] hover:bg-[#F7F8F5] hover:text-[#162226]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 stroke-[1.5] ${
                    isActive ? 'text-[#0D5C63]' : 'text-[#55666B]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-6 border-t border-[#EFF3F1] space-y-3">
        <Link href="/doctor/profile" className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#F7F8F5] transition-colors">
          <img
            src={doc.avatar}
            alt={currentUser?.name ?? doc.name}
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
            }}
            className="w-10 h-10 rounded-lg object-cover object-top shrink-0"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#162226] truncate">{currentUser?.name ?? doc.name}</p>
            <p className="text-[11px] text-[#0D5C63] font-medium truncate">{doc.specialty}</p>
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
