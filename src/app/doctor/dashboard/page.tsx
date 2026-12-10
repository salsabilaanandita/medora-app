'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { INITIAL_APPOINTMENTS, INITIAL_DOCTORS } from '@/lib/mock-data';
import {
  Calendar,
  Clock,
  Video,
  MapPin,
  CheckCircle2,
  FileText,
  Users,
  Star,
  ArrowRight,
  Plus,
  Play,
  Pill,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/contexts/auth-context';
import { useCurrentDoctor } from '@/hooks/use-current-doctor';

export default function DoctorDashboardPage() {
  const { currentUser } = useAuth();
  const doctor = useCurrentDoctor();
  const doc = doctor ?? { ...INITIAL_DOCTORS[0], name: currentUser?.name ?? INITIAL_DOCTORS[0].name };
  const doctorAppointments = INITIAL_APPOINTMENTS.filter((a) => a.doctorId === (doctor?.id ?? ''));
  const todayApts = doctorAppointments.filter((a) => a.status === 'upcoming');

  return (
    <div className="space-y-8 font-sans">
      {/* Editorial Welcome Banner with Ambient Lighting */}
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
            Cardiovascular Care Pavilion · Verified Faculty
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good morning, {currentUser?.name ?? doc.name}
          </h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl leading-relaxed">
            You have <strong className="text-white">3 scheduled clinical consultations today</strong>. Next consultation starts at 10:00 AM with Alexander Carter (Follow-up Lipid Panel).
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <Link href="/doctor/appointments">
            <Button className="bg-white hover:bg-[#E4F3EF] text-[#0D5C63] text-xs font-bold h-11 px-5 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer">
              <Play className="w-3.5 h-3.5 mr-1.5 fill-current" /> Start Next Consult
            </Button>
          </Link>
          <Link href="/doctor/schedule">
            <Button
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10 text-xs font-semibold h-11 px-5 rounded-xl cursor-pointer"
            >
              My Hours
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* KPI Cards (Surface Contrast) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Today's Consultations</span>
            <div className="w-9 h-9 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63]">
              <Calendar className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">8</p>
          <p className="text-[11px] text-[#1F7A63] font-semibold">3 Completed · 5 Remaining</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Total Active Patients</span>
            <div className="w-9 h-9 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#1F7A63]">
              <Users className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">428</p>
          <p className="text-[11px] text-[#55666B]">+14 new this month</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Pending SOAP Notes</span>
            <div className="w-9 h-9 rounded-xl bg-[#FFF5F5] flex items-center justify-center text-[#DC5555]">
              <FileText className="w-4 h-4" strokeWidth={1.5} />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">3</p>
          <p className="text-[11px] text-[#DC5555] font-semibold">Requires digital sign-off</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-xs space-y-2 border border-[#DCE4E2]/70 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#55666B] uppercase">Faculty Rating</span>
            <div className="w-9 h-9 rounded-xl bg-[#FFFBF0] flex items-center justify-center text-[#E5A13A]">
              <Star className="w-4 h-4 fill-current" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-[#093B40]">4.92</p>
          <p className="text-[11px] text-[#55666B]">Based on 184 reviews</p>
        </div>
      </motion.div>

      {/* Main Grid: Today's Timeline + Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Today's Schedule Timeline (Col 8) */}
        <div className="lg:col-span-8 bg-white p-8 rounded-xl shadow-xs space-y-6 border border-[#DCE4E2]/70">
          <div className="flex items-center justify-between pb-4 border-b border-[#F7F8F5]">
            <div>
              <h2 className="text-base font-bold text-[#093B40]">Today's Consultations</h2>
              <p className="text-xs text-[#55666B]">Wednesday, November 25, 2026</p>
            </div>
            <Link href="/doctor/appointments">
              <Button variant="ghost" className="text-xs font-bold text-[#0D5C63] hover:bg-[#E4F3EF] rounded-xl">
                All Appointments <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {todayApts.map((apt) => (
              <div
                key={apt.id}
                className="p-6 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF]/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-transparent hover:border-[#0D5C63]/15"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-[#093B40]">{apt.patientName}</h4>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D5C63] bg-white px-2.5 py-0.5 rounded-xl shadow-xs">
                      {apt.consultationType === 'video' ? 'Telehealth HD' : 'In-Clinic'}
                    </span>
                  </div>

                  <p className="text-xs text-[#55666B]">{apt.chiefComplaint}</p>

                  <div className="flex items-center gap-4 text-xs text-[#0D5C63] font-semibold pt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" strokeWidth={1.5} /> {apt.time} ({apt.duration} min)
                    </span>
                    <span className="flex items-center gap-1 text-[#55666B]">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} /> {apt.location}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                  <Link href={`/doctor/consultation-notes?patientId=${apt.patientId}&aptId=${apt.id}`}>
                    <Button className="bg-[#0D5C63] hover:bg-[#093B40] text-white text-xs font-bold h-9 px-4 rounded-xl shadow-xs cursor-pointer">
                      Open Chart / SOAP
                    </Button>
                  </Link>
                  <Link href={`/doctor/prescriptions?patientId=${apt.patientId}`}>
                    <Button variant="ghost" className="text-xs font-semibold h-8 px-3 text-[#1F7A63] hover:bg-white rounded-xl cursor-pointer">
                      <Pill className="w-3.5 h-3.5 mr-1" strokeWidth={1.5} /> Issue Rx
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-xl shadow-xs space-y-4 border border-[#DCE4E2]/70">
            <h3 className="text-sm font-bold text-[#093B40]">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/doctor/consultation-notes" className="block">
                <div className="p-3.5 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] transition-colors flex items-center gap-3 text-xs font-semibold text-[#093B40] cursor-pointer">
                  <FileText className="w-4 h-4 text-[#0D5C63]" strokeWidth={1.5} />
                  <span>Write New SOAP Note</span>
                </div>
              </Link>
              <Link href="/doctor/prescriptions" className="block">
                <div className="p-3.5 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] transition-colors flex items-center gap-3 text-xs font-semibold text-[#093B40] cursor-pointer">
                  <Pill className="w-4 h-4 text-[#1F7A63]" strokeWidth={1.5} />
                  <span>Issue E-Prescription</span>
                </div>
              </Link>
              <Link href="/doctor/schedule" className="block">
                <div className="p-3.5 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] transition-colors flex items-center gap-3 text-xs font-semibold text-[#093B40] cursor-pointer">
                  <Plus className="w-4 h-4 text-[#1F7A63]" strokeWidth={1.5} />
                  <span>Publish Schedule Availability</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
