'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_APPOINTMENTS, Appointment, saveAppointment } from '@/lib/mock-data';
import {
  CalendarCheck,
  Search,
  Filter,
  Clock,
  Video,
  MapPin,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Eye,
  X,
} from 'lucide-react';

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);

  const filtered = appointments.filter((apt) => {
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (apt: Appointment, newStatus: 'upcoming' | 'completed' | 'cancelled') => {
    const updatedApt: Appointment = { ...apt, status: newStatus };
    const updatedList = saveAppointment(updatedApt);
    setAppointments(updatedList);
    if (selectedApt && selectedApt.id === apt.id) {
      setSelectedApt(updatedApt);
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Central Consultation & Appointment Log</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Real-time master ledger of patient consultations, telehealth links, and billing fee settlements.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search patient, doctor, or complaint..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#55666B] font-medium">Status Filter:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs font-semibold text-[#162226]"
          >
            <option value="all">All Statuses</option>
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Appointments Master Table */}
      <div className="bg-white rounded-xl border border-[#DCE4E2] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F8F5] border-b border-[#DCE4E2] text-[#55666B] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">Patient</th>
                <th className="py-4 px-6">Physician</th>
                <th className="py-4 px-6">Date & Time</th>
                <th className="py-4 px-6">Consultation Type</th>
                <th className="py-4 px-6">Fee</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3F1]">
              {filtered.map((apt) => (
                <tr key={apt.id} className="hover:bg-[#F7F8F5]/60 transition-colors">
                  <td className="py-4 px-6 font-bold text-[#162226]">
                    <div className="flex items-center gap-2.5">
                      <div className="relative w-8 h-8 rounded-lg bg-[#E4F3EF] text-[#0D5C63] font-bold text-xs flex items-center justify-center shrink-0 overflow-hidden">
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
                      <span>{apt.patientName}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[#162226]">
                    <p className="font-semibold">{apt.doctorName}</p>
                    <p className="text-[11px] text-[#55666B]">{apt.doctorSpecialty}</p>
                  </td>
                  <td className="py-4 px-6 text-[#55666B] font-medium">
                    <p className="text-[#162226] font-bold">{apt.date}</p>
                    <p className="text-[11px]">{apt.time}</p>
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant={apt.consultationType === 'video' ? 'secondary' : 'primary'}>
                      {apt.consultationType === 'video' ? 'Telehealth Video' : 'In-Clinic'}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 font-bold text-[#162226]">
                    ${apt.fee}
                  </td>
                  <td className="py-4 px-6">
                    <select
                      value={apt.status}
                      onChange={(e) => updateStatus(apt, e.target.value as any)}
                      className="px-2.5 py-1 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs font-bold text-[#162226]"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedApt(apt)}
                      className="text-xs font-semibold h-8 px-3"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1" /> Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Appointment Detail Modal */}
      {selectedApt && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-md w-full border border-[#DCE4E2] shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Consultation #{selectedApt.id.toUpperCase()}</h3>
              <button onClick={() => setSelectedApt(null)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[#55666B] font-medium">Chief Complaint:</span>
                <p className="font-bold text-[#162226] mt-0.5">{selectedApt.chiefComplaint}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg">
                <div>
                  <span className="text-[#55666B]">Patient:</span>
                  <p className="font-bold text-[#162226]">{selectedApt.patientName}</p>
                </div>
                <div>
                  <span className="text-[#55666B]">Physician:</span>
                  <p className="font-bold text-[#162226]">{selectedApt.doctorName}</p>
                </div>
                <div>
                  <span className="text-[#55666B]">Date & Time:</span>
                  <p className="font-bold text-[#162226]">{selectedApt.date} · {selectedApt.time}</p>
                </div>
                <div>
                  <span className="text-[#55666B]">Location:</span>
                  <p className="font-bold text-[#162226] truncate">{selectedApt.location}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="primary" onClick={() => setSelectedApt(null)}>
                Close Details
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
