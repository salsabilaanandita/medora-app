'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Calendar,
  Clock,
  Plus,
  Video,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  X,
} from 'lucide-react';

export default function DoctorSchedulePage() {
  const [selectedDay, setSelectedDay] = useState('Wednesday');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSlot, setNewSlot] = useState({
    day: 'Wednesday',
    startTime: '04:00 PM',
    endTime: '04:30 PM',
    type: 'video' as 'video' | 'in-person',
  });
  const [addedNotice, setAddedNotice] = useState(false);

  const days = [
    { name: 'Monday', date: 'Nov 23', slots: 6, booked: 5 },
    { name: 'Tuesday', date: 'Nov 24', slots: 8, booked: 7 },
    { name: 'Wednesday', date: 'Nov 25', slots: 8, booked: 6, active: true },
    { name: 'Thursday', date: 'Nov 26', slots: 7, booked: 4 },
    { name: 'Friday', date: 'Nov 27', slots: 5, booked: 5 },
    { name: 'Saturday', date: 'Nov 28', slots: 4, booked: 2 },
  ];

  const timeSlots = [
    { time: '09:00 AM - 09:30 AM', patient: 'Robert Vance', type: 'in-person', status: 'completed' },
    { time: '09:30 AM - 10:00 AM', patient: 'Maria Santos', type: 'video', status: 'completed' },
    { time: '10:00 AM - 10:30 AM', patient: 'Alexander Chen', type: 'in-person', status: 'upcoming' },
    { time: '11:00 AM - 11:30 AM', patient: 'Eleanor Davis', type: 'video', status: 'upcoming' },
    { time: '01:30 PM - 02:00 PM', patient: 'Open Available Slot', type: 'in-person', status: 'available' },
    { time: '02:00 PM - 02:30 PM', patient: 'Thomas Wright', type: 'in-person', status: 'upcoming' },
    { time: '03:00 PM - 03:30 PM', patient: 'Open Available Slot', type: 'video', status: 'available' },
    { time: '04:00 PM - 04:30 PM', patient: 'Open Available Slot', type: 'video', status: 'available' },
  ];

  const handleAddSlot = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAddModal(false);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 3000);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">My Clinical Schedule</h1>
          <p className="text-xs text-[#55666B] mt-1">Manage weekly clinic availability, appointment buffers, and telehealth video slots.</p>
        </div>

        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="text-xs font-bold h-10 px-4"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Availability Slot
        </Button>
      </div>

      {addedNotice && (
        <div className="p-4 bg-[#E4F3EF] border border-[#CBE4DD] rounded-xl flex items-center gap-3 text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
          <span>New availability slot successfully published to patient directory!</span>
        </div>
      )}

      {/* Week Selector Ribbon */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2]">
        <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2] mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#0D5C63]" />
            <h3 className="text-sm font-bold text-[#162226]">Week of Nov 23 - Nov 29, 2026</h3>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg border border-[#DCE4E2] text-[#55666B] hover:bg-[#F7F8F5]">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg border border-[#DCE4E2] text-[#55666B] hover:bg-[#F7F8F5]">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {days.map((day) => {
            const isSelected = selectedDay === day.name;
            return (
              <button
                key={day.name}
                onClick={() => setSelectedDay(day.name)}
                className={`p-3.5 rounded-xl text-left border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#0D5C63] bg-[#E4F3EF]'
                    : 'border-[#DCE4E2] bg-white hover:bg-[#F7F8F5]'
                }`}
              >
                <p className="text-xs text-[#55666B] font-medium">{day.date}</p>
                <p className={`text-sm font-bold mt-0.5 ${isSelected ? 'text-[#0D5C63]' : 'text-[#162226]'}`}>
                  {day.name}
                </p>
                <div className="mt-2 text-[11px] font-semibold text-[#55666B]">
                  <span>{day.booked}/{day.slots} Booked</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Daily Time Slot Breakdown */}
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#DCE4E2] space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2]">
          <div>
            <h2 className="text-base font-bold text-[#162226]">{selectedDay}'s Daily Roster</h2>
            <p className="text-xs text-[#55666B]">Showing all scheduled consultations and open booking slots</p>
          </div>
          <Badge variant="secondary">8 Time Slots</Badge>
        </div>

        <div className="space-y-3">
          {timeSlots.map((slot, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                slot.status === 'available'
                  ? 'border-dashed border-[#0D5C63]/40 bg-[#F7F8F5]'
                  : slot.status === 'completed'
                  ? 'border-[#DCE4E2] bg-[#F7F8F5] opacity-75'
                  : 'border-[#DCE4E2] bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#162226]">{slot.time}</span>
                    <Badge variant={slot.type === 'video' ? 'secondary' : 'primary'}>
                      {slot.type === 'video' ? 'Telehealth' : 'In-Clinic'}
                    </Badge>
                  </div>
                  <p className="text-xs text-[#55666B] mt-0.5">
                    {slot.status === 'available' ? (
                      <span className="text-[#1F7A63] font-semibold">Available for Patient Booking</span>
                    ) : (
                      `Patient: ${slot.patient}`
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {slot.status === 'available' ? (
                  <Button variant="outline" className="text-xs font-semibold h-8 px-3 text-[#C84B4B] hover:bg-[#FDF2F2]">
                    Block Slot
                  </Button>
                ) : slot.status === 'completed' ? (
                  <Badge variant="neutral">Completed</Badge>
                ) : (
                  <Button variant="primary" className="text-xs font-bold h-8 px-3">
                    View Chart
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Availability Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-md w-full border border-[#DCE4E2] shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Add Availability Slot</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSlot} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#162226]">Day of Week</label>
                <select
                  value={newSlot.day}
                  onChange={(e) => setNewSlot({ ...newSlot, day: e.target.value })}
                  className="w-full h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs font-medium"
                >
                  <option>Monday</option>
                  <option>Tuesday</option>
                  <option>Wednesday</option>
                  <option>Thursday</option>
                  <option>Friday</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#162226]">Start Time</label>
                  <Input
                    value={newSlot.startTime}
                    onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                    className="bg-[#F7F8F5] text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#162226]">End Time</label>
                  <Input
                    value={newSlot.endTime}
                    onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                    className="bg-[#F7F8F5] text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#162226]">Consultation Type</label>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setNewSlot({ ...newSlot, type: 'in-person' })}
                    className={`p-2.5 rounded-lg border text-center ${
                      newSlot.type === 'in-person' ? 'border-[#0D5C63] bg-[#E4F3EF] text-[#0D5C63]' : 'border-[#DCE4E2] text-[#55666B]'
                    }`}
                  >
                    In-Clinic
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewSlot({ ...newSlot, type: 'video' })}
                    className={`p-2.5 rounded-lg border text-center ${
                      newSlot.type === 'video' ? 'border-[#0D5C63] bg-[#E4F3EF] text-[#0D5C63]' : 'border-[#DCE4E2] text-[#55666B]'
                    }`}
                  >
                    Telehealth Video
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Publish Slot
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
