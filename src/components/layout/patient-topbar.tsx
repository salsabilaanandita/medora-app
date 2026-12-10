'use client';

import { Search, Bell, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/contexts/auth-context";

export function PatientTopbar() {
  const { currentUser } = useAuth();
  const userName = currentUser?.name ?? "";
  const initials = userName.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "P";
  return (
    <header className="h-[72px] bg-white border-b border-[#DCE4E2] px-6 sm:px-9 flex items-center justify-between shrink-0 font-sans">
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-[#162226]">Good morning, {userName}</h2>
        <p className="text-xs text-[#55666B]">
          Personal health summary and scheduled consultations.
        </p>
      </div>

      <div className="w-[340px] hidden lg:block">
        <Input
          placeholder="Search records, doctors, prescriptions..."
          icon={<Search className="w-4 h-4 stroke-[1.5]" />}
          className="h-10 text-xs bg-[#F7F8F5]"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative w-10 h-10 rounded-lg border border-[#DCE4E2] bg-white flex items-center justify-center text-[#55666B] hover:bg-[#F7F8F5] transition-colors cursor-pointer"
        >
          <Bell className="w-5 h-5 stroke-[1.5]" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#C84B4B]" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer p-1 rounded-lg hover:bg-[#F7F8F5] transition-colors">
          <div className="w-9 h-9 rounded-lg bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center font-bold text-xs">
            {initials}
          </div>
          <ChevronDown className="w-4 h-4 text-[#55666B] stroke-[1.5]" />
        </div>
      </div>
    </header>
  );
}
