'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CURRENT_PATIENT } from '@/lib/mock-data';
import {
  Users,
  Search,
  Activity,
  Heart,
  Droplet,
  Phone,
  Mail,
  ShieldCheck,
  FileText,
  Pill,
  Calendar,
  X,
} from 'lucide-react';

export default function DoctorPatientsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  const patientsList = [
    {
      ...CURRENT_PATIENT,
      lastVisit: 'Nov 14, 2026',
      nextVisit: 'Tomorrow, 10:00 AM',
      primaryCondition: 'Primary Hypertension & Hyperlipidemia',
      recentBP: '118/76 mmHg',
      heartRate: '68 bpm',
    },
    {
      id: 'pat-2',
      name: 'Maria Santos',
      email: 'maria.santos@example.com',
      phone: '+1 (555) 492-1084',
      dateOfBirth: '1976-11-20',
      gender: 'Female',
      bloodType: 'O+',
      avatar: 'MS',
      address: '142 Oakridge Ave, Springfield',
      emergencyContact: { name: 'Luis Santos', relationship: 'Spouse', phone: '+1 (555) 492-1080' },
      allergies: ['Sulfa drugs'],
      chronicConditions: ['Type 2 Diabetes Mellitus', 'Coronary Artery Disease'],
      insuranceProvider: 'Aetna Open Choice PPO',
      insuranceId: 'AET-4921048',
      status: 'active',
      lastVisit: 'Oct 28, 2026',
      nextVisit: 'Dec 10, 2026',
      primaryCondition: 'Type 2 Diabetes & CAD',
      recentBP: '124/80 mmHg',
      heartRate: '72 bpm',
    },
    {
      id: 'pat-3',
      name: 'Robert Fox',
      email: 'robert.fox@example.com',
      phone: '+1 (555) 839-2041',
      dateOfBirth: '1965-03-12',
      gender: 'Male',
      bloodType: 'B+',
      avatar: 'RF',
      address: '88 Maple Lane, Springfield',
      emergencyContact: { name: 'Sarah Fox', relationship: 'Daughter', phone: '+1 (555) 839-2049' },
      allergies: ['None known'],
      chronicConditions: ['Paroxysmal Atrial Fibrillation'],
      insuranceProvider: 'UnitedHealthcare Choice Plus',
      insuranceId: 'UHC-9041284',
      status: 'active',
      lastVisit: 'Nov 02, 2026',
      nextVisit: 'Dec 18, 2026',
      primaryCondition: 'Atrial Fibrillation Monitoring',
      recentBP: '128/82 mmHg',
      heartRate: '64 bpm',
    },
  ];

  const filtered = patientsList.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.primaryCondition.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Patient Clinical Registry</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Access longitudinal electronic health records, active vitals, and diagnostic histories.
          </p>
        </div>
      </div>

      {/* Search Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] shadow-sm flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search by patient name, MRN, or condition..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>
        <span className="text-xs text-[#55666B] font-medium hidden sm:block">
          Showing <strong>{filtered.length}</strong> active patients
        </span>
      </div>

      {/* Patient Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((patient) => (
          <Card
            key={patient.id}
            className="border border-[#DCE4E2] bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <CardContent className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl bg-[#D8EFE8] text-[#0D5C63] font-bold text-base flex items-center justify-center shrink-0 overflow-hidden">
                    {patient.avatar && (patient.avatar.startsWith('http') || patient.avatar.startsWith('/')) ? (
                      <img
                        src={patient.avatar}
                        alt={patient.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : null}
                    <span className="select-none">
                      {patient.name?.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#162226]">{patient.name}</h3>
                    <p className="text-xs text-[#55666B]">{patient.gender} · DOB: {patient.dateOfBirth}</p>
                  </div>
                </div>
                <Badge variant="success">Active</Badge>
              </div>

              {/* Primary Condition & Vitals */}
              <div className="p-3 bg-[#F7F8F5] rounded-xl space-y-2 text-xs">
                <div>
                  <span className="text-[#55666B] font-medium">Primary Condition:</span>
                  <p className="font-bold text-[#162226] mt-0.5">{patient.primaryCondition}</p>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#DCE4E2]">
                  <span className="text-[#55666B]">Latest BP: <strong className="text-[#162226]">{patient.recentBP}</strong></span>
                  <span className="text-[#55666B]">HR: <strong className="text-[#162226]">{patient.heartRate}</strong></span>
                </div>
              </div>

              <div className="space-y-1 text-xs text-[#55666B]">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#0D5C63]" />
                  <span className="truncate">{patient.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#0D5C63]" />
                  <span>{patient.phone}</span>
                </div>
              </div>
            </CardContent>

            <div className="p-4 bg-[#FAFBFD] border-t border-[#DCE4E2] flex items-center justify-between gap-2">
              <Button
                variant="outline"
                onClick={() => setSelectedPatient(patient)}
                className="text-xs font-semibold h-9 px-3 flex-1"
              >
                Full Medical Chart
              </Button>
              <Link href={`/doctor/consultation-notes?patientId=${patient.id}`}>
                <Button variant="primary" className="text-xs font-bold h-9 px-3">
                  New SOAP Note
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Patient Detail Drawer / Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-2xl w-full border border-[#DCE4E2] shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-[#DCE4E2]">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl bg-[#D8EFE8] text-[#0D5C63] font-bold text-lg flex items-center justify-center shrink-0 overflow-hidden">
                  {selectedPatient.avatar && (selectedPatient.avatar.startsWith('http') || selectedPatient.avatar.startsWith('/')) ? (
                    <img
                      src={selectedPatient.avatar}
                      alt={selectedPatient.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : null}
                  <span className="select-none">
                    {selectedPatient.name?.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#162226]">{selectedPatient.name}</h3>
                  <p className="text-xs text-[#55666B]">MRN: #{selectedPatient.id.toUpperCase()} · Blood Type: {selectedPatient.bloodType}</p>
                </div>
              </div>
              <button onClick={() => setSelectedPatient(null)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Vitals Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 bg-[#F7F8F5] rounded-xl border border-[#DCE4E2]">
                <span className="text-[10px] uppercase font-bold text-[#55666B]">Blood Pressure</span>
                <p className="text-base font-bold text-[#0D5C63] mt-1">{selectedPatient.recentBP}</p>
              </div>
              <div className="p-3 bg-[#F7F8F5] rounded-xl border border-[#DCE4E2]">
                <span className="text-[10px] uppercase font-bold text-[#55666B]">Heart Rate</span>
                <p className="text-base font-bold text-[#0D5C63] mt-1">{selectedPatient.heartRate}</p>
              </div>
              <div className="p-3 bg-[#F7F8F5] rounded-xl border border-[#DCE4E2]">
                <span className="text-[10px] uppercase font-bold text-[#55666B]">Oxygen Saturation</span>
                <p className="text-base font-bold text-[#0D5C63] mt-1">99%</p>
              </div>
              <div className="p-3 bg-[#F7F8F5] rounded-xl border border-[#DCE4E2]">
                <span className="text-[10px] uppercase font-bold text-[#55666B]">Temperature</span>
                <p className="text-base font-bold text-[#0D5C63] mt-1">98.4 °F</p>
              </div>
            </div>

            {/* Allergies & Chronic Conditions */}
            <div className="space-y-3 text-xs">
              <div>
                <p className="font-bold text-[#162226] mb-1">Documented Allergies:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedPatient.allergies.map((all: string, i: number) => (
                    <Badge key={i} variant="error">{all}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-bold text-[#162226] mb-1">Active Chronic Conditions:</p>
                <div className="flex flex-wrap gap-2">
                  {selectedPatient.chronicConditions.map((cond: string, i: number) => (
                    <Badge key={i} variant="primary">{cond}</Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Insurance Info */}
            <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#DCE4E2] text-xs space-y-1">
              <p className="font-bold text-[#162226]">Insurance Coverage</p>
              <p className="text-[#55666B]">{selectedPatient.insuranceProvider} · Policy ID: {selectedPatient.insuranceId}</p>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <Button variant="ghost" onClick={() => setSelectedPatient(null)}>Close</Button>
              <Link href={`/doctor/consultation-notes?patientId=${selectedPatient.id}`}>
                <Button variant="primary">Proceed to Clinical SOAP Note</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
