'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Calendar,
  Search,
  PlusCircle,
  Video,
  MapPin,
  Clock,
  Filter,
} from 'lucide-react';
import { INITIAL_DOCTORS } from '@/lib/mock-data';

export default function AppointmentsPage() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const upcomingAppts = [
    {
      id: 'APT-101',
      doctor: INITIAL_DOCTORS[0].name,
      specialty: INITIAL_DOCTORS[0].specialty,
      type: 'In-Person Visit',
      date: 'Tomorrow, Nov 25, 2026',
      time: '10:00 AM',
      location: 'St. Jude Heart Institute · Suite 402',
      status: 'Confirmed',
      avatar: INITIAL_DOCTORS[0].avatar,
    },
    {
      id: 'APT-102',
      doctor: INITIAL_DOCTORS[3].name,
      specialty: INITIAL_DOCTORS[3].specialty,
      type: 'Telehealth Video',
      date: 'Wednesday, Dec 02, 2026',
      time: '02:15 PM',
      location: 'Medora Encrypted Telehealth Room',
      status: 'Confirmed',
      avatar: INITIAL_DOCTORS[3].avatar,
    },
    {
      id: 'APT-103',
      doctor: INITIAL_DOCTORS[4].name,
      specialty: INITIAL_DOCTORS[4].specialty,
      type: 'In-Person Visit',
      date: 'Tuesday, Dec 15, 2026',
      time: '09:00 AM',
      location: 'Medora Central Complex · Suite 104',
      status: 'Scheduled',
      avatar: INITIAL_DOCTORS[4].avatar,
    },
  ];

  const completedAppts = [
    {
      id: 'APT-098',
      doctor: INITIAL_DOCTORS[0].name,
      specialty: INITIAL_DOCTORS[0].specialty,
      type: 'In-Person Visit',
      date: 'Aug 14, 2026',
      time: '11:00 AM',
      location: 'St. Jude Heart Institute · Suite 402',
      status: 'Completed',
      avatar: INITIAL_DOCTORS[0].avatar,
    },
    {
      id: 'APT-095',
      doctor: INITIAL_DOCTORS[1].name,
      specialty: INITIAL_DOCTORS[1].specialty,
      type: 'Telehealth Video',
      date: 'Jun 03, 2026',
      time: '03:30 PM',
      location: 'Telehealth Video Room',
      status: 'Completed',
      avatar: INITIAL_DOCTORS[1].avatar,
    },
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="text-xs font-bold tracking-[0.14em] text-[#0D5C63] uppercase">
            Schedule & Care Management
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#162226]">
            My Consultations
          </h1>
          <p className="text-xs sm:text-sm text-[#55666B]">
            Review your upcoming hospital appointments, join telehealth sessions, or reschedule visits.
          </p>
        </div>

        <Link href="/patient/book-appointment">
          <Button className="h-11 px-6 rounded-xl bg-[#0D5C63] hover:bg-[#093B40] text-white text-xs font-bold transition-all cursor-pointer">
            <PlusCircle className="w-4 h-4 mr-2" /> Book New Consultation
          </Button>
        </Link>
      </div>

      {/* Tabs & Search Toolbar */}
      <div className="bg-white border border-[#DCE4E2] p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#EFF3F1] rounded-lg">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'upcoming'
                ? 'bg-white text-[#0D5C63] shadow-xs'
                : 'text-[#55666B] hover:text-[#162226]'
            }`}
          >
            Upcoming ({upcomingAppts.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'completed'
                ? 'bg-white text-[#0D5C63] shadow-xs'
                : 'text-[#55666B] hover:text-[#162226]'
            }`}
          >
            Completed ({completedAppts.length})
          </button>
          <button
            onClick={() => setActiveTab('cancelled')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'cancelled'
                ? 'bg-white text-[#0D5C63] shadow-xs'
                : 'text-[#55666B] hover:text-[#162226]'
            }`}
          >
            Cancelled (0)
          </button>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search by physician or clinic..."
            className="pl-10 h-10 text-xs bg-[#F7F8F5] rounded-lg"
          />
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {activeTab === 'upcoming' &&
          upcomingAppts.map((appt) => (
            <div
              key={appt.id}
              className="bg-white border border-[#DCE4E2] p-6 sm:p-8 rounded-xl transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-5">
                <img
                  src={appt.avatar}
                  alt={appt.doctor}
                  className="w-14 h-16 rounded-lg object-cover object-top shrink-0 bg-[#EFF3F1]"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-3 py-0.5 rounded-md">
                      {appt.specialty}
                    </span>
                    <Badge variant={appt.type.includes('Video') ? 'secondary' : 'primary'}>
                      {appt.type}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-bold text-[#162226] pt-1">{appt.doctor}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#55666B] pt-1">
                    <span className="flex items-center gap-1 font-semibold text-[#0D5C63]">
                      <Calendar className="w-3.5 h-3.5" /> {appt.date} · {appt.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {appt.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#EFF3F1]">
                {appt.type.includes('Video') ? (
                  <Button className="h-10 px-5 rounded-lg bg-[#0D5C63] hover:bg-[#093B40] text-white text-xs font-bold">
                    <Video className="w-3.5 h-3.5 mr-1.5" /> Join Telehealth Room
                  </Button>
                ) : (
                  <Button className="h-10 px-5 rounded-lg bg-[#0D5C63] hover:bg-[#093B40] text-white text-xs font-bold">
                    Confirm Check-In
                  </Button>
                )}
                <Button variant="ghost" className="h-10 px-4 text-xs font-semibold text-[#55666B] hover:bg-[#EFF3F1] rounded-lg">
                  Reschedule
                </Button>
              </div>
            </div>
          ))}

        {activeTab === 'completed' &&
          completedAppts.map((appt) => (
            <div
              key={appt.id}
              className="bg-white border border-[#DCE4E2] p-6 sm:p-8 rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-5">
                <img
                  src={appt.avatar}
                  alt={appt.doctor}
                  className="w-14 h-16 rounded-lg object-cover object-top shrink-0 bg-[#EFF3F1]"
                />
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-3 py-0.5 rounded-md">
                    {appt.specialty}
                  </span>
                  <h3 className="text-lg font-bold text-[#162226] pt-1">{appt.doctor}</h3>
                  <p className="text-xs text-[#55666B]">
                    Visited on {appt.date} at {appt.time} · {appt.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link href="/patient/medical-records">
                  <Button variant="outline" className="h-10 px-5 rounded-lg text-xs font-bold text-[#0D5C63]">
                    View SOAP Notes & Labs
                  </Button>
                </Link>
              </div>
            </div>
          ))}

        {activeTab === 'cancelled' && (
          <div className="bg-white border border-[#DCE4E2] p-14 rounded-xl text-center space-y-2">
            <p className="text-base font-bold text-[#162226]">No cancelled consultations</p>
            <p className="text-xs text-[#55666B]">Your schedule is clear with zero cancellations.</p>
          </div>
        )}
      </div>
    </div>
  );
}
