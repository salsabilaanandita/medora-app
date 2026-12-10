'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ConsultationBookingFlow } from '@/components/medora/consultation-booking-flow';

function BookAppointmentContent() {
  const searchParams = useSearchParams();
  const doctorId = searchParams.get('doctorId') || undefined;
  const specialty = searchParams.get('specialty') || undefined;
  const modeParam = searchParams.get('mode');
  const mode = modeParam === 'video' || modeParam === 'in-person' ? modeParam : undefined;

  return (
    <div className="space-y-8 font-sans max-w-4xl">
      <div className="space-y-1">
        <span className="text-xs font-semibold tracking-[0.14em] text-[#0D5C63] uppercase">
          Reservation Flow
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#162226]">
          Schedule a Consultation
        </h1>
        <p className="text-sm text-[#55666B]">
          Complete your clinical booking with board-certified MEDORA physicians.
        </p>
      </div>

      <ConsultationBookingFlow
        initialDoctorId={doctorId}
        initialSpecialty={specialty}
        initialMode={mode}
      />
    </div>
  );
}

export default function BookAppointmentPage() {
  return (
    <Suspense fallback={<div className="min-h-[400px] bg-[#F7F8F5]" />}>
      <BookAppointmentContent />
    </Suspense>
  );
}
