'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_APPOINTMENTS } from '@/lib/mock-data';
import {
  Calendar,
  Clock,
  Search,
  Filter,
  Video,
  MapPin,
  FileText,
  Pill,
  CheckCircle2,
  XCircle,
  Eye,
} from 'lucide-react';
import { useCurrentDoctor } from '@/hooks/use-current-doctor';

export default function DoctorAppointmentsPage() {
  const doctor = useCurrentDoctor();
  const [activeTab, setActiveTab] = useState<'today' | 'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');

  const doctorAppointments = INITIAL_APPOINTMENTS.filter((a) => a.doctorId === (doctor?.id ?? ''));

  const filtered = doctorAppointments.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeTab === 'today') return matchesSearch && apt.date === '2026-11-25';
    if (activeTab === 'upcoming') return matchesSearch && apt.status === 'upcoming';
    if (activeTab === 'completed') return matchesSearch && apt.status === 'completed';
    if (activeTab === 'cancelled') return matchesSearch && apt.status === 'cancelled';
    return matchesSearch;
  });

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Appointments Management</h1>
          <p className="text-xs text-[#55666B] mt-1">Review scheduled patient visits, start telehealth sessions, and document consultation charts.</p>
        </div>
      </div>

      {/* Tabs & Search Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#F7F8F5] rounded-xl">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'upcoming' ? 'bg-white text-[#0D5C63] shadow-sm' : 'text-[#55666B] hover:text-[#162226]'
            }`}
          >
            Upcoming Consultations ({doctorAppointments.filter((a) => a.status === 'upcoming').length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'completed' ? 'bg-white text-[#0D5C63] shadow-sm' : 'text-[#55666B] hover:text-[#162226]'
            }`}
          >
            Completed
          </button>
          <button
            onClick={() => setActiveTab('cancelled')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'cancelled' ? 'bg-white text-[#0D5C63] shadow-sm' : 'text-[#55666B] hover:text-[#162226]'
            }`}
          >
            Cancelled
          </button>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Filter patient or complaint..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-[#DCE4E2] space-y-3">
            <Calendar className="w-10 h-10 text-[#55666B] mx-auto opacity-50" />
            <h3 className="text-base font-bold text-[#162226]">No consultations found in this category</h3>
            <p className="text-xs text-[#55666B]">All patient appointments will be listed here chronologically.</p>
          </div>
        ) : (
          filtered.map((apt) => (
            <Card key={apt.id} className="border border-[#DCE4E2] bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Patient & Booking Details */}
                <div className="flex items-start gap-4">
                  <div className="relative w-14 h-14 rounded-xl bg-[#D8EFE8] text-[#0D5C63] font-bold text-base flex items-center justify-center shrink-0 overflow-hidden">
                    {apt.patientAvatar && (apt.patientAvatar.startsWith('http') || apt.patientAvatar.startsWith('/')) ? (
                      <img
                        src={apt.patientAvatar}
                        alt={apt.patientName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : null}
                    <span className="select-none">{apt.patientName?.slice(0, 2).toUpperCase() || 'AC'}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-[#162226]">{apt.patientName}</h3>
                      <Badge variant={apt.consultationType === 'video' ? 'secondary' : 'primary'}>
                        {apt.consultationType === 'video' ? 'Telehealth HD' : 'In-Clinic'}
                      </Badge>
                      <Badge
                        variant={
                          apt.status === 'upcoming' ? 'warning' : apt.status === 'completed' ? 'success' : 'neutral'
                        }
                      >
                        {apt.status.toUpperCase()}
                      </Badge>
                    </div>

                    <p className="text-xs text-[#162226] font-medium pt-0.5">
                      <strong>Chief Complaint:</strong> {apt.chiefComplaint}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#55666B] pt-1">
                      <span className="flex items-center gap-1 font-semibold text-[#0D5C63]">
                        <Calendar className="w-3.5 h-3.5" /> {apt.date} · {apt.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {apt.location}
                      </span>
                      <span className="font-semibold text-[#162226]">Fee: ${apt.fee}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0">
                  <Link href={`/doctor/consultation-notes?patientId=${apt.patientId}&aptId=${apt.id}`}>
                    <Button variant="primary" className="text-xs font-bold h-10 px-4 shadow-sm">
                      <FileText className="w-4 h-4 mr-1.5" /> Clinical SOAP Note
                    </Button>
                  </Link>
                  <Link href={`/doctor/prescriptions?patientId=${apt.patientId}`}>
                    <Button variant="outline" className="text-xs font-semibold h-10 px-3 text-[#1F7A63]">
                      <Pill className="w-4 h-4 mr-1.5" /> E-Prescription
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
