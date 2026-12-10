'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Pill, CheckCircle2, Building, Clock, RotateCw } from 'lucide-react';
import { INITIAL_PRESCRIPTIONS, INITIAL_DOCTORS } from '@/lib/mock-data';

export default function PrescriptionsPage() {
  const [refillSuccess, setRefillSuccess] = useState<string | null>(null);

  const activeRx = [
    {
      id: 'RX-201',
      medication: 'Atorvastatin Calcium',
      dosage: '20 mg',
      instructions: 'Take 1 tablet by mouth daily in the evening at bedtime.',
      doctor: INITIAL_DOCTORS[0].name,
      doctorAvatar: INITIAL_DOCTORS[0].avatar,
      refillsLeft: 3,
      pharmacy: 'Walgreens Pharmacy #4192 · 128 Main St',
      prescribedDate: 'Aug 14, 2026',
      status: 'Active',
    },
    {
      id: 'RX-202',
      medication: 'Metoprolol Succinate ER',
      dosage: '25 mg',
      instructions: 'Take 1 tablet daily with breakfast. Do not chew or crush.',
      doctor: INITIAL_DOCTORS[0].name,
      doctorAvatar: INITIAL_DOCTORS[0].avatar,
      refillsLeft: 2,
      pharmacy: 'Walgreens Pharmacy #4192 · 128 Main St',
      prescribedDate: 'Aug 14, 2026',
      status: 'Active',
    },
  ];

  const handleRefill = (med: string) => {
    setRefillSuccess(med);
    setTimeout(() => setRefillSuccess(null), 3000);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Editorial Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold tracking-[0.15em] text-[#0D5C63] uppercase">
          Pharmacy & E-Prescriptions
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#162226]">
          Active Prescriptions
        </h1>
        <p className="text-xs sm:text-sm text-[#55666B]">
          View your currently prescribed medications, dosage instructions, and request instant pharmacy refills.
        </p>
      </div>

      {refillSuccess && (
        <div className="p-4 bg-[#E4F3EF] rounded-xl flex items-center gap-3 text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
          <span>Refill request for {refillSuccess} successfully sent to Walgreens Pharmacy!</span>
        </div>
      )}

      {/* Prescriptions List */}
      <div className="space-y-4">
        {activeRx.map((rx) => (
          <div
            key={rx.id}
            className="bg-white p-7 rounded-xl shadow-xs space-y-5 hover:shadow-md transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-[#E4F3EF] flex items-center justify-center text-[#0D5C63] shrink-0">
                  <Pill className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-[#162226]">{rx.medication}</h3>
                    <Badge variant="primary">{rx.dosage}</Badge>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <p className="text-xs text-[#55666B] pt-1 leading-relaxed">
                    <strong>Instructions:</strong> {rx.instructions}
                  </p>
                </div>
              </div>

              <Button
                onClick={() => handleRefill(rx.medication)}
                className="h-10 px-6 rounded-xl bg-[#0D5C63] hover:bg-[#162226] text-white text-xs font-bold shadow-xs shrink-0 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 mr-2" /> Request Refill ({rx.refillsLeft} Left)
              </Button>
            </div>

            <div className="pt-4 border-t border-[#EFF3F1] flex flex-wrap items-center justify-between gap-4 text-xs text-[#55666B]">
              <div className="flex items-center gap-2.5">
                <img
                  src={rx.doctorAvatar}
                  alt={rx.doctor}
                  className="w-7 h-7 rounded-xl object-cover shrink-0"
                />
                <span>Prescribing Physician: <strong className="text-[#162226]">{rx.doctor}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#0D5C63]" />
                <span>{rx.pharmacy}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
