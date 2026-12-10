'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  Pill,
  HeartPulse,
  PlusCircle,
  MessageSquare,
  FileText,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  Activity,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  X,
  ChevronRight,
  Video,
} from 'lucide-react';
import { INITIAL_DOCTORS, INITIAL_APPOINTMENTS } from '@/lib/mock-data';

export default function PatientDashboardPage() {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS.slice(0, 3));
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInLoading, setCheckInLoading] = useState(false);
  const [showErrorBanner, setShowErrorBanner] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const nextDoc = INITIAL_DOCTORS[0]; // Dr. Sarah Mitchell, MD

  const handleCheckIn = () => {
    setCheckInLoading(true);
    setTimeout(() => {
      setCheckInLoading(false);
      setCheckedIn(true);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 5000);
    }, 600);
  };

  return (
    <div className="space-y-8 font-sans pb-12">
      {/* Dev / Quality Showcase Strip for States (Loading / Empty / Error / Success) */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white border border-[#DCE4E2] rounded-xl text-xs text-[#55666B]">
        <div className="flex items-center gap-2">
          <span className="font-medium text-[#093B40]">Quality Audit States:</span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-xl bg-[#E4F3EF] text-[#0D5C63] font-semibold text-[12px]">
            WCAG AA Compliant
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowSkeleton(!showSkeleton)}
            className={`h-8 px-3 rounded-xl text-xs font-medium transition-colors duration-200 cursor-pointer ${
              showSkeleton
                ? 'bg-[#0D5C63] text-white'
                : 'bg-[#F7F8F5] hover:bg-[#E4F3EF] text-[#162226]'
            }`}
          >
            {showSkeleton ? 'Exit Skeleton' : 'Preview Skeleton (Loading)'}
          </button>
          <button
            onClick={() => setAppointments(appointments.length === 0 ? INITIAL_APPOINTMENTS.slice(0, 3) : [])}
            className={`h-8 px-3 rounded-xl text-xs font-medium transition-colors duration-200 cursor-pointer ${
              appointments.length === 0
                ? 'bg-[#0D5C63] text-white'
                : 'bg-[#F7F8F5] hover:bg-[#E4F3EF] text-[#162226]'
            }`}
          >
            {appointments.length === 0 ? 'Restore Consultations' : 'Simulate Empty State'}
          </button>
          <button
            onClick={() => setShowErrorBanner(!showErrorBanner)}
            className={`h-8 px-3 rounded-xl text-xs font-medium transition-colors duration-200 cursor-pointer ${
              showErrorBanner
                ? 'bg-[#DC5555] text-white'
                : 'bg-[#F7F8F5] hover:bg-[#E4F3EF] text-[#162226]'
            }`}
          >
            {showErrorBanner ? 'Hide Error State' : 'Simulate Sync Error'}
          </button>
        </div>
      </div>

      {/* Error State Banner */}
      {showErrorBanner && (
        <div className="p-4 rounded-xl bg-[#FFF5F5] border border-[#DC5555]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#DC5555]/10 text-[#DC5555] flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle className="w-5 h-5 text-[#DC5555]" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#DC5555]">Electronic Health Record Sync Delayed</h4>
              <p className="text-sm text-[#55666B] mt-0.5 leading-5">
                St. Jude Heart Institute portal is undergoing scheduled maintenance. Some external lab records may update in 15 minutes.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              onClick={() => setShowErrorBanner(false)}
              className="h-9 px-4 rounded-xl bg-[#DC5555] hover:bg-[#BA4444] text-white text-xs font-semibold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} /> Retry Sync
            </Button>
            <button
              onClick={() => setShowErrorBanner(false)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-[#55666B] hover:bg-black/5 cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}

      {/* Success State Toast */}
      {showSuccessToast && (
        <div className="p-4 rounded-xl bg-[#EDF8F3] border border-[#1F7A63]/30 flex items-center justify-between gap-4 transition-all duration-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#1F7A63]/10 text-[#1F7A63] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1F7A63]">Check-In Confirmed: Dr. Sarah Mitchell, MD</p>
              <p className="text-sm text-[#55666B] leading-5">Arrival badge #04 assigned. Please proceed to Suite 402 upon arrival.</p>
            </div>
          </div>
          <button
            onClick={() => setShowSuccessToast(false)}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-[#55666B] hover:bg-[#1F7A63]/10 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      )}

      {/* Page Header (Typography Standard: Page Title 32/40 Semibold) */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium bg-[#E4F3EF] text-[#0D5C63]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0D5C63]" strokeWidth={1.5} />
              HIPAA Verified Patient
            </span>
          </div>
          <h1 className="text-[32px] leading-[40px] font-semibold text-[#093B40] tracking-tight mt-1">
            Welcome back, Alexander.
          </h1>
          <p className="text-sm leading-5 text-[#55666B]">
            Review scheduled consultations, personalized vitals, and continuous care plans.
          </p>
        </div>

        <Link href="/patient/book-appointment">
          <Button
            className="h-11 px-6 rounded-xl bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-semibold shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F7A63] focus-visible:outline-none transition-all duration-200 cursor-pointer"
          >
            <PlusCircle className="w-5 h-5 mr-2 text-white" strokeWidth={1.5} />
            Book New Consultation
          </Button>
        </Link>
      </div>

      {/* Skeleton Loading State View */}
      {showSkeleton ? (
        <div className="space-y-8 animate-pulse">
          {/* Skeleton Hero */}
          <div className="h-56 bg-white border border-[#DCE4E2] rounded-xl p-6" />
          {/* Skeleton Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-36 bg-white border border-[#DCE4E2] rounded-xl" />
            <div className="h-36 bg-white border border-[#DCE4E2] rounded-xl" />
            <div className="h-36 bg-white border border-[#DCE4E2] rounded-xl" />
          </div>
          {/* Skeleton Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 h-80 bg-white border border-[#DCE4E2] rounded-xl" />
            <div className="lg:col-span-5 h-80 bg-white border border-[#DCE4E2] rounded-xl" />
          </div>
        </div>
      ) : (
        <>
          {/* 1. Next Upcoming Consultation Hero Card (Card Padding 24, Radius 16, 1px Border #DCE4E2) */}
          <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow duration-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* Doctor Bio & Scheduled Time */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#E4F3EF] border border-[#DCE4E2]">
                  <img
                    src={nextDoc.avatar}
                    alt={nextDoc.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium bg-[#E4F3EF] text-[#0D5C63]">
                      <Clock className="w-3.5 h-3.5 text-[#0D5C63]" strokeWidth={1.5} />
                      Tomorrow, 10:00 AM – 10:30 AM
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium bg-[#EDF8F3] text-[#1F7A63]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F7A63]" strokeWidth={1.5} />
                      Confirmed by Clinic
                    </span>
                  </div>

                  <h2 className="text-xl font-semibold text-[#093B40]">
                    {nextDoc.name}
                  </h2>
                  <p className="text-sm leading-5 text-[#55666B]">
                    Senior Cardiologist · {nextDoc.hospital}
                  </p>
                  <p className="text-sm font-medium text-[#093B40] flex items-center gap-1.5 pt-0.5">
                    <MapPin className="w-4 h-4 text-[#0D5C63]" strokeWidth={1.5} />
                    In-Person Clinical Consultation · Heart Institute, Suite 402
                  </p>
                </div>
              </div>

              {/* Action Buttons (Height 44px, Radius 12, Clear Hierarchy) */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-2 lg:pt-0">
                {checkedIn ? (
                  <div className="h-11 px-5 rounded-xl bg-[#EDF8F3] border border-[#1F7A63]/30 text-[#1F7A63] text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1F7A63]" strokeWidth={1.5} />
                    <span>Checked In · Pass #04</span>
                  </div>
                ) : (
                  <Button
                    onClick={handleCheckIn}
                    disabled={checkInLoading}
                    className="h-11 px-6 rounded-xl bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-semibold shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F7A63] focus-visible:outline-none transition-all duration-200 cursor-pointer"
                  >
                    {checkInLoading ? (
                      <span className="flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" strokeWidth={1.5} /> Checking in...
                      </span>
                    ) : (
                      'Check-In Online'
                    )}
                  </Button>
                )}

                <Link href="/patient/appointments">
                  <Button
                    variant="outline"
                    className="h-11 px-5 rounded-xl border border-[#DCE4E2] bg-white text-[#162226] hover:bg-[#F7F8F5] hover:text-[#0D5C63] text-sm font-medium active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#1F7A63] focus-visible:outline-none transition-all duration-200 cursor-pointer"
                  >
                    Reschedule
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* 2. Key Vitals & Clinical Stats (Equal-Height Cards, Padding 24, Tabular Figures) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stat Card 1 */}
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col justify-between h-full space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#55666B]">Resting Blood Pressure</span>
                <div className="w-10 h-10 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63]">
                  <HeartPulse className="w-5 h-5 text-[#0D5C63]" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <p className="text-[32px] font-semibold tabular-nums text-[#093B40]">118/76</p>
                <span className="text-sm text-[#55666B]">mmHg · Measured Nov 22</span>
              </div>
              <div className="pt-2 border-t border-[#DCE4E2]/60">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium bg-[#EDF8F3] text-[#1F7A63]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1F7A63]" strokeWidth={1.5} />
                  Optimal Target Range
                </span>
              </div>
            </div>

            {/* Stat Card 2 */}
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col justify-between h-full space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#55666B]">Active Prescriptions</span>
                <div className="w-10 h-10 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#1F7A63]">
                  <Pill className="w-5 h-5 text-[#1F7A63]" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <p className="text-[32px] font-semibold tabular-nums text-[#093B40]">2 Active</p>
                <span className="text-sm text-[#55666B]">Atorvastatin 20mg & Metoprolol 25mg</span>
              </div>
              <div className="pt-2 border-t border-[#DCE4E2]/60">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium bg-[#E4F3EF] text-[#0D5C63]">
                  <Clock className="w-3.5 h-3.5 text-[#0D5C63]" strokeWidth={1.5} />
                  Next Refill in 14 Days
                </span>
              </div>
            </div>

            {/* Stat Card 3 */}
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow duration-200 flex flex-col justify-between h-full space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#55666B]">Recent Diagnostic Panel</span>
                <div className="w-10 h-10 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63]">
                  <FileText className="w-5 h-5 text-[#0D5C63]" strokeWidth={1.5} />
                </div>
              </div>
              <div>
                <p className="text-[32px] font-semibold tabular-nums text-[#093B40]">CMP & Lipids</p>
                <span className="text-sm text-[#55666B]">Quest Diagnostics Lab #Q-84920</span>
              </div>
              <div className="pt-2 border-t border-[#DCE4E2]/60">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-medium bg-[#EDF8F3] text-[#1F7A63]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1F7A63]" strokeWidth={1.5} />
                  Reviewed & Signed Off
                </span>
              </div>
            </div>
          </div>

          {/* 3. Quick Actions Ribbon (Card Padding 24, 44px Touch Targets) */}
          <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs">
            <h3 className="text-[20px] leading-[28px] font-medium text-[#093B40] mb-4">
              Frequent Patient Actions
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/patient/book-appointment" className="group">
                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] border border-transparent hover:border-[#0D5C63]/20 flex flex-col items-center text-center gap-2.5 transition-all duration-200 min-h-[44px]">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#0D5C63] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
                    <Calendar className="w-5 h-5 text-[#0D5C63]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#093B40] group-hover:text-[#0D5C63] transition-colors">
                      Book Consultation
                    </span>
                    <p className="text-xs text-[#55666B] mt-0.5">Select doctor or specialty</p>
                  </div>
                </div>
              </Link>

              <Link href="/patient/prescriptions" className="group">
                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] border border-transparent hover:border-[#0D5C63]/20 flex flex-col items-center text-center gap-2.5 transition-all duration-200 min-h-[44px]">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#1F7A63] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
                    <Pill className="w-5 h-5 text-[#1F7A63]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#093B40] group-hover:text-[#0D5C63] transition-colors">
                      Refill Medication
                    </span>
                    <p className="text-xs text-[#55666B] mt-0.5">Pharmacy transmission</p>
                  </div>
                </div>
              </Link>

              <Link href="/patient/medical-records" className="group">
                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] border border-transparent hover:border-[#0D5C63]/20 flex flex-col items-center text-center gap-2.5 transition-all duration-200 min-h-[44px]">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#0D5C63] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
                    <FileText className="w-5 h-5 text-[#0D5C63]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#093B40] group-hover:text-[#0D5C63] transition-colors">
                      Medical Records
                    </span>
                    <p className="text-xs text-[#55666B] mt-0.5">SOAP notes & lab panels</p>
                  </div>
                </div>
              </Link>

              <Link href="/doctors" className="group">
                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF] border border-transparent hover:border-[#0D5C63]/20 flex flex-col items-center text-center gap-2.5 transition-all duration-200 min-h-[44px]">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#0D5C63] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
                    <MessageSquare className="w-5 h-5 text-[#0D5C63]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-[#093B40] group-hover:text-[#0D5C63] transition-colors">
                      Message Care Team
                    </span>
                    <p className="text-xs text-[#55666B] mt-0.5">Direct clinical concierge</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* 4. Two-Column Layout (12-Column Grid: Col 7 Consultations + Col 5 Care Activity) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Scheduled Consultations (Col 7) */}
            <div className="lg:col-span-7 bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2]">
                <div>
                  <h3 className="text-[20px] leading-[28px] font-medium text-[#093B40]">
                    Scheduled Consultations
                  </h3>
                  <p className="text-sm text-[#55666B]">Upcoming telemedicine and clinic appointments</p>
                </div>
                <Link
                  href="/patient/appointments"
                  className="text-sm font-medium text-[#0D5C63] hover:underline flex items-center gap-1"
                >
                  View All ({appointments.length}) <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>

              {appointments.length === 0 ? (
                /* Empty State */
                <div className="p-12 text-center space-y-4 rounded-xl bg-[#F7F8F5] border border-dashed border-[#DCE4E2]">
                  <div className="w-12 h-12 rounded-xl bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center mx-auto">
                    <Calendar className="w-6 h-6 text-[#0D5C63]" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-semibold text-[#093B40]">No Upcoming Consultations</h4>
                    <p className="text-sm text-[#55666B] max-w-sm mx-auto">
                      You have no active doctor appointments scheduled. Need follow-up medical care?
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link href="/patient/book-appointment">
                      <Button className="h-11 px-5 rounded-xl bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-semibold cursor-pointer">
                        <PlusCircle className="w-4 h-4 mr-2 text-white" strokeWidth={1.5} /> Book Appointment
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF]/50 border border-transparent hover:border-[#0D5C63]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-white border border-[#DCE4E2]">
                          <img
                            src={apt.doctorAvatar || nextDoc.avatar}
                            alt={apt.doctorName}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-base font-semibold text-[#093B40]">{apt.doctorName}</h4>
                          <p className="text-sm text-[#55666B]">{apt.doctorSpecialty}</p>
                          <div className="flex items-center gap-2 pt-1 text-xs text-[#0D5C63] font-medium">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-[#0D5C63]" strokeWidth={1.5} /> {apt.date} · {apt.time}
                            </span>
                            <span>•</span>
                            <span className="inline-flex items-center gap-1">
                              {apt.consultationType === 'video' ? (
                                <>
                                  <Video className="w-3.5 h-3.5 text-[#0D5C63]" strokeWidth={1.5} /> Telehealth HD
                                </>
                              ) : (
                                <>
                                  <MapPin className="w-3.5 h-3.5 text-[#0D5C63]" strokeWidth={1.5} /> In-Clinic
                                </>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link href="/patient/appointments">
                          <Button
                            variant="ghost"
                            className="h-11 px-4 text-sm font-semibold rounded-xl text-[#0D5C63] hover:bg-white transition-colors cursor-pointer"
                          >
                            Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Clinical Activity & Notifications (Col 5) */}
            <div className="lg:col-span-5 bg-white border border-[#DCE4E2] rounded-xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2]">
                <div>
                  <h3 className="text-[20px] leading-[28px] font-medium text-[#093B40]">
                    Recent Health Activity
                  </h3>
                  <p className="text-sm text-[#55666B]">Verified updates and prescriptions</p>
                </div>
                <Link
                  href="/patient/notifications"
                  className="text-sm font-medium text-[#0D5C63] hover:underline flex items-center gap-1"
                >
                  All Logs <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF]/40 transition-colors duration-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#093B40]">Lipid Panel Results Uploaded</span>
                    <span className="text-xs font-medium text-[#55666B]">Yesterday</span>
                  </div>
                  <p className="text-sm text-[#55666B] leading-5">
                    Quest Diagnostics verified total cholesterol 182 mg/dL. Values within target threshold.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF]/40 transition-colors duration-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#093B40]">Prescription Refill Processed</span>
                    <span className="text-xs font-medium text-[#55666B]">2 days ago</span>
                  </div>
                  <p className="text-sm text-[#55666B] leading-5">
                    Atorvastatin 20mg 90-day supply transmitted to Walgreens Pharmacy #4192.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F7F8F5] hover:bg-[#E4F3EF]/40 transition-colors duration-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#093B40]">Cardiovascular SOAP Note Signed</span>
                    <span className="text-xs font-medium text-[#55666B]">Aug 14, 2026</span>
                  </div>
                  <p className="text-sm text-[#55666B] leading-5">
                    Dr. Sarah Mitchell signed off quarterly consultation notes. Normal sinus rhythm confirmed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
