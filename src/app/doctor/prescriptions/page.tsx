'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_PRESCRIPTIONS, CURRENT_PATIENT, savePrescription, Prescription } from '@/lib/mock-data';
import { useCurrentDoctor } from '@/hooks/use-current-doctor';
import {
  Pill,
  Plus,
  Trash2,
  FileCheck,
  Send,
  Building,
  CheckCircle2,
  ShieldCheck,
  Printer,
  Calendar,
} from 'lucide-react';

export default function DoctorPrescriptionsPage() {
  const doctor = useCurrentDoctor();
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);
  const [issuedNotice, setIssuedNotice] = useState(false);

  // Builder State
  const [patientName, setPatientName] = useState('Alexander Chen');
  const [pharmacy, setPharmacy] = useState('Walgreens Pharmacy #4192 · 128 Main St');
  const [medications, setMedications] = useState([
    {
      name: 'Atorvastatin Calcium',
      dosage: '20 mg',
      frequency: 'Once daily at bedtime',
      duration: '90 days',
      instructions: 'Take 1 tablet by mouth daily in evening. Avoid grapefruit juice.',
      refillsLeft: 3,
    },
    {
      name: 'Metoprolol Succinate ER',
      dosage: '25 mg',
      frequency: 'Once daily in morning',
      duration: '90 days',
      instructions: 'Take with or after breakfast. Swallow whole, do not crush.',
      refillsLeft: 2,
    },
  ]);

  const handleAddMedication = () => {
    setMedications([
      ...medications,
      {
        name: '',
        dosage: '',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take as directed.',
        refillsLeft: 1,
      },
    ]);
  };

  const handleRemoveMedication = (index: number) => {
    setMedications(medications.filter((_, i) => i !== index));
  };

  const handleIssueRx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctor) return;
    const newRx: Prescription = {
      id: `rx-${Date.now()}`,
      patientId: 'pat-1',
      patientName: patientName,
      doctorId: doctor.id,
      doctorName: doctor.name,
      appointmentId: 'apt-101',
      issuedDate: new Date().toISOString().split('T')[0],
      status: 'active',
      pharmacy: pharmacy,
      medications: medications,
    };

    const updated = savePrescription(newRx);
    setPrescriptions(updated);
    setIssuedNotice(true);
    setTimeout(() => setIssuedNotice(false), 4000);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">E-Prescription Management & Builder</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Generate DEA & HIPAA compliant digital prescriptions and transmit directly to accredited pharmacies.
          </p>
        </div>
      </div>

      {issuedNotice && (
        <div className="p-4 bg-[#E4F3EF] border border-[#CBE4DD] rounded-xl flex items-center justify-between text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
            <span>Prescription digitally signed and transmitted to {pharmacy}!</span>
          </div>
          <Link href="/patient/prescriptions" className="underline font-bold">
            View in Patient Portal →
          </Link>
        </div>
      )}

      {/* Main Grid: Rx Builder Form (Col 8) + Past Rx List (Col 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Prescription Builder */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-xl border border-[#DCE4E2] space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2]">
            <div className="flex items-center gap-2">
              <Pill className="w-5 h-5 text-[#0D5C63]" />
              <h2 className="text-base font-bold text-[#162226]">New Electronic Prescription (Rx)</h2>
            </div>
            <span className="text-xs font-semibold text-[#0D5C63] bg-[#E4F3EF] px-3 py-1 rounded-lg">
              Surescripts Network Connected
            </span>
          </div>

          <form onSubmit={handleIssueRx} className="space-y-6">
            {/* Patient & Pharmacy Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#162226]">Target Patient</label>
                <Input
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="bg-[#F7F8F5] text-xs font-semibold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#162226]">Fulfillment Pharmacy</label>
                <Input
                  value={pharmacy}
                  onChange={(e) => setPharmacy(e.target.value)}
                  className="bg-[#F7F8F5] text-xs"
                />
              </div>
            </div>

            {/* Dynamic Medication Rows */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#162226] uppercase tracking-wider">
                  Medications & Dosages ({medications.length})
                </label>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddMedication}
                  className="text-xs font-semibold h-8 px-3 text-[#0D5C63] border-[#0D5C63]/30"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" /> Add Medication Row
                </Button>
              </div>

              {medications.map((med, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border border-[#DCE4E2] bg-[#F7F8F5] space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0D5C63]">Medication #{index + 1}</span>
                    {medications.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMedication(index)}
                        className="text-[#C84B4B] hover:text-[#C84B4B]/80 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#55666B]">Drug Name</label>
                      <Input
                        required
                        placeholder="e.g. Atorvastatin Calcium"
                        value={med.name}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[index].name = e.target.value;
                          setMedications(updated);
                        }}
                        className="bg-white text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6B7C93]">Dosage & Strength</label>
                      <Input
                        required
                        placeholder="e.g. 20 mg"
                        value={med.dosage}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[index].dosage = e.target.value;
                          setMedications(updated);
                        }}
                        className="bg-white text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6B7C93]">Frequency</label>
                      <Input
                        required
                        placeholder="e.g. Once daily at bedtime"
                        value={med.frequency}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[index].frequency = e.target.value;
                          setMedications(updated);
                        }}
                        className="bg-white text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6B7C93]">Supply Duration</label>
                      <Input
                        placeholder="e.g. 90 days"
                        value={med.duration}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[index].duration = e.target.value;
                          setMedications(updated);
                        }}
                        className="bg-white text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6B7C93]">Refills Authorized</label>
                      <Input
                        type="number"
                        min="0"
                        max="11"
                        value={med.refillsLeft}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[index].refillsLeft = Number(e.target.value);
                          setMedications(updated);
                        }}
                        className="bg-white text-xs"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-[#6B7C93]">Patient Instructions (Sig)</label>
                      <Input
                        placeholder="e.g. Take with water"
                        value={med.instructions}
                        onChange={(e) => {
                          const updated = [...medications];
                          updated[index].instructions = e.target.value;
                          setMedications(updated);
                        }}
                        className="bg-white text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Submit & Sign */}
            <div className="pt-4 border-t border-[#DCE4E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#55666B]">
                <ShieldCheck className="w-4 h-4 text-[#1F7A63]" />
                <span>DEA E-Prescribe Digital Token Attached</span>
              </div>

              <Button type="submit" variant="primary" disabled={!doctor} className="text-xs font-bold h-11 px-6">
                <Send className="w-4 h-4 mr-2" /> Issue & Transmit Prescription
              </Button>
            </div>
          </form>
        </div>

        {/* Existing Prescriptions List (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-[#DCE4E2] space-y-4">
            <h3 className="text-sm font-bold text-[#162226]">Recent Prescriptions Issued</h3>

            <div className="space-y-3">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="p-4 rounded-lg bg-[#F7F8F5] border border-[#DCE4E2] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#162226]">{rx.patientName}</span>
                    <Badge variant={rx.status === 'active' ? 'success' : 'neutral'}>
                      {rx.status.toUpperCase()}
                    </Badge>
                  </div>

                  <div className="space-y-1 pt-1">
                    {rx.medications.map((m, i) => (
                      <p key={i} className="font-semibold text-[#0D5C63]">
                        • {m.name} {m.dosage} ({m.refillsLeft} refills)
                      </p>
                    ))}
                  </div>

                  <p className="text-[11px] text-[#55666B] pt-1">
                    Issued: {rx.issuedDate} · {rx.pharmacy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
