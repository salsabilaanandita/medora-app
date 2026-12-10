'use client';

import React from 'react';
import { Search, Bell } from 'lucide-react';
import { Input } from '@/components/ui/input';

export function DoctorTopbar() {
  return (
    <header className="h-[72px] bg-white border-b border-[#DCE4E2] px-6 flex items-center justify-between sticky top-0 z-30 font-sans">
      <div>
        <h2 className="text-base font-bold text-[#162226]">Clinical Practice Workspace</h2>
        <p className="text-xs text-[#55666B]">St. Jude Heart Institute · Cardiology Dept</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#E4F3EF] text-xs font-semibold text-[#0D5C63]">
          <span className="w-2 h-2 rounded-full bg-[#1F7A63] animate-pulse" />
          <span>Telehealth On-Call Active</span>
        </div>

        <div className="relative w-64 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search patient, MRN, or lab..."
            className="pl-9 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-lg text-[#55666B] hover:bg-[#F7F8F5] transition-colors cursor-pointer"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C84B4B]" />
        </button>

        <div className="flex items-center gap-2.5 pl-2 border-l border-[#DCE4E2]">
          <img
            src="/images/doctors/sarah-mitchell.jpg"
            alt="Dr. Sarah Mitchell"
            className="w-9 h-9 rounded-lg object-cover object-top border border-[#DCE4E2]"
          />
        </div>
      </div>
    </header>
  );
}
