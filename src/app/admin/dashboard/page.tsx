'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { INITIAL_DOCTORS } from '@/lib/mock-data';
import {
  Users,
  Stethoscope,
  CalendarCheck,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  Star,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminDashboardPage() {
  const topDoctors = INITIAL_DOCTORS.slice(0, 4);

  const monthlyTrends = [
    { month: 'Jun', consultations: 2100, height: 45 },
    { month: 'Jul', consultations: 2450, height: 55 },
    { month: 'Aug', consultations: 2800, height: 65 },
    { month: 'Sep', consultations: 3100, height: 75 },
    { month: 'Oct', consultations: 3600, height: 85 },
    { month: 'Nov', consultations: 4200, height: 100 },
  ];

  const specialtyDistribution = [
    { name: 'Cardiology', pct: 28, color: 'bg-[#0D5C63]' },
    { name: 'General Practice', pct: 24, color: 'bg-[#1F7A63]' },
    { name: 'Pediatrics', pct: 18, color: 'bg-[#1F7A63]' },
    { name: 'Dermatology', pct: 16, color: 'bg-[#E5A13A]' },
    { name: 'Neurology', pct: 14, color: 'bg-[#55666B]' },
  ];

  const recentLogs = [
    { text: 'Dr. Sarah Mitchell signed SOAP note for Alexander Carter', time: '12m ago' },
    { text: 'New patient registration: Maria Santos (PPO Verified)', time: '28m ago' },
    { text: 'Prescription Rx-201 transmitted to Walgreens Pharmacy', time: '45m ago' },
    { text: 'Automated nightly HIPAA database audit passed with 0 flags', time: '2h ago' },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Top Banner with Ambient Lighting */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden bg-gradient-to-r from-[#093B40] via-[#0D5C63] to-[#093B40] rounded-[32px] p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-[#093B40]/15"
      >
        {/* Soft Ambient Cyan Lighting Glow */}
        <div className="absolute -top-16 -right-16 w-80 h-80 bg-[#D8EFE8]/20 rounded-xl blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-[#1F7A63]/25 rounded-xl blur-3xl pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 backdrop-blur-md text-xs font-semibold text-white/90">
            <Sparkles className="w-3.5 h-3.5 text-[#D8EFE8]" />
            Platform Command Center · Real-Time Telemetry
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            MEDORA Operations & Telemetry
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl leading-relaxed">
            Real-time insights across clinical consultations, credential compliance, platform revenue, and patient growth.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <Link href="/admin/doctors">
            <Button className="bg-white hover:bg-[#E4F3EF] text-[#093B40] text-xs font-bold h-11 px-5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer">
              Manage Faculty
            </Button>
          </Link>
          <Link href="/admin/appointments">
            <Button
              variant="ghost"
              className="border border-white/30 bg-transparent text-white hover:bg-white/10 text-xs font-semibold h-11 px-5 rounded-xl cursor-pointer"
              style={{ color: '#FFFFFF' }}
            >
              Consultations Log
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Total Patients</span>
            <div className="w-9 h-9 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63]">
              <Users className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">12,480</p>
          <p className="text-[11px] text-[#1F7A63] font-semibold flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} /> +12.4% this month
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Active Doctors</span>
            <div className="w-9 h-9 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#1F7A63]">
              <Stethoscope className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">86</p>
          <p className="text-[11px] text-[#1F7A63] font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} /> 100% Board-Certified
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Consultations</span>
            <div className="w-9 h-9 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63]">
              <CalendarCheck className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">34,290</p>
          <p className="text-[11px] text-[#1F7A63] font-semibold">+8.2% volume growth</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Platform Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#1F7A63]">
              <DollarSign className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">$482,500</p>
          <p className="text-[11px] text-[#1F7A63] font-semibold">+14.6% ARR expansion</p>
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Monthly Consultation Trends (Col 7) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-xl shadow-xs space-y-6 border border-[#DCE4E2]/70">
          <div className="flex items-center justify-between pb-4 border-b border-[#F7F8F5]">
            <div>
              <h2 className="text-base font-bold text-[#093B40]">Monthly Consultation Volume</h2>
              <p className="text-xs text-[#55666B]">Growth trajectory across all clinic branches</p>
            </div>
            <span className="text-xs font-bold text-[#0D5C63] bg-[#E4F3EF] px-3 py-1 rounded-xl">
              +24% vs Q3
            </span>
          </div>

          <div className="pt-4">
            <div className="h-56 flex items-end justify-between gap-4 px-2">
              {monthlyTrends.map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <span className="text-[10px] font-bold text-[#0D5C63] opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.consultations}
                  </span>
                  <div
                    className="w-full bg-[#E4F3EF] group-hover:bg-[#0D5C63] rounded-xl transition-all duration-300"
                    style={{ height: `${item.height * 1.6}px` }}
                  />
                  <span className="text-xs font-semibold text-[#55666B] group-hover:text-[#093B40]">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specialty Breakdown (Col 5) */}
        <div className="lg:col-span-5 bg-white p-8 rounded-xl shadow-xs space-y-6 border border-[#DCE4E2]/70">
          <div className="pb-4 border-b border-[#F7F8F5]">
            <h2 className="text-base font-bold text-[#093B40]">Specialty Distribution</h2>
            <p className="text-xs text-[#55666B]">Proportion of total patient reservations</p>
          </div>

          <div className="space-y-4">
            {specialtyDistribution.map((spec, i) => (
              <div key={i} className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between font-bold">
                  <span className="text-[#093B40]">{spec.name}</span>
                  <span className="text-[#55666B]">{spec.pct}%</span>
                </div>
                <div className="w-full h-2.5 bg-[#F7F8F5] rounded-xl overflow-hidden">
                  <div className={`h-full ${spec.color} rounded-xl`} style={{ width: `${spec.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Doctors Table + Recent Audit Log */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Top Doctors (Col 8) */}
        <div className="lg:col-span-8 bg-white p-8 rounded-xl shadow-xs space-y-6 border border-[#DCE4E2]/70">
          <div className="flex items-center justify-between pb-4 border-b border-[#F7F8F5]">
            <div>
              <h2 className="text-base font-bold text-[#093B40]">Highest Performing Specialists</h2>
              <p className="text-xs text-[#55666B]">Ranked by patient review scores and retention</p>
            </div>
            <Link href="/admin/doctors" className="text-xs font-bold text-[#0D5C63] hover:underline">
              All Doctors →
            </Link>
          </div>

          <div className="space-y-3">
            {topDoctors.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF]/50 transition-colors flex items-center justify-between gap-4 text-xs border border-transparent hover:border-[#0D5C63]/15"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-10 h-10 rounded-xl object-cover object-top shrink-0 border border-[#DCE4E2]"
                  />
                  <div>
                    <h4 className="font-bold text-[#093B40]">{doc.name}</h4>
                    <p className="text-[#55666B]">{doc.specialty} · {doc.hospital}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 font-bold text-[#093B40]">
                    <Star className="w-3.5 h-3.5 fill-[#E5A13A] text-[#E5A13A]" />
                    <span>{doc.rating}</span>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audit Log (Col 4) */}
        <div className="lg:col-span-4 bg-white p-8 rounded-xl shadow-xs space-y-4 border border-[#DCE4E2]/70">
          <h3 className="text-sm font-bold text-[#093B40]">Audit & Activity Stream</h3>

          <div className="space-y-3">
            {recentLogs.map((log, i) => (
              <div key={i} className="p-3.5 rounded-xl bg-[#F7F8F5] space-y-1 text-xs">
                <p className="text-[#093B40] font-medium leading-relaxed">{log.text}</p>
                <p className="text-[11px] text-[#55666B] font-semibold">{log.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
