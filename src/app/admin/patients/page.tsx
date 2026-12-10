'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CURRENT_PATIENT } from '@/lib/mock-data';
import {
  Users,
  Search,
  Filter,
  Eye,
  Trash2,
  CheckCircle2,
  X,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react';

export default function AdminPatientsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  const initialPatients = [
    {
      ...CURRENT_PATIENT,
      registeredDate: 'Jan 15, 2026',
      totalVisits: 14,
      lastConsultation: 'Nov 14, 2026',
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
      insuranceProvider: 'Aetna Open Choice PPO',
      insuranceId: 'AET-4921048',
      status: 'active',
      registeredDate: 'Feb 03, 2026',
      totalVisits: 8,
      lastConsultation: 'Oct 28, 2026',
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
      insuranceProvider: 'UnitedHealthcare Choice Plus',
      insuranceId: 'UHC-9041284',
      status: 'active',
      registeredDate: 'Mar 19, 2026',
      totalVisits: 11,
      lastConsultation: 'Nov 02, 2026',
    },
    {
      id: 'pat-4',
      name: 'Eleanor Vance',
      email: 'eleanor.vance@example.com',
      phone: '+1 (555) 721-9942',
      dateOfBirth: '1992-08-04',
      gender: 'Female',
      bloodType: 'AB+',
      avatar: 'EV',
      insuranceProvider: 'Cigna Health Care PPO',
      insuranceId: 'CGN-1948201',
      status: 'active',
      registeredDate: 'Apr 22, 2026',
      totalVisits: 5,
      lastConsultation: 'Nov 20, 2026',
    },
  ];

  const [patients, setPatients] = useState(initialPatients);

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.insuranceProvider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Patient Accounts Directory</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Audit registered patients, verify insurance policies, and view longitudinal visit histories.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] shadow-sm flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search by patient name, email, or insurance..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5] rounded-xl"
          />
        </div>

        <span className="text-xs text-[#55666B] font-medium hidden sm:block">
          Total Enrolled: <strong>{patients.length}</strong>
        </span>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-xl border border-[#DCE4E2] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAFBFD] border-b border-[#DCE4E2] text-[#55666B] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">Patient</th>
                <th className="py-4 px-6">Contact</th>
                <th className="py-4 px-6">Insurance Carrier</th>
                <th className="py-4 px-6">Total Visits</th>
                <th className="py-4 px-6">Last Consult</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE4E2]">
              {filtered.map((patient) => (
                <tr key={patient.id} className="hover:bg-[#F7F8F5]/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="relative w-9 h-9 rounded-xl bg-[#D8EFE8] text-[#0D5C63] font-bold flex items-center justify-center shrink-0 overflow-hidden text-xs">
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
                        <p className="font-bold text-[#162226]">{patient.name}</p>
                        <p className="text-[11px] text-[#55666B]">{patient.gender} · DOB: {patient.dateOfBirth}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[#55666B]">
                    <p className="font-semibold text-[#162226]">{patient.email}</p>
                    <p className="text-[11px]">{patient.phone}</p>
                  </td>
                  <td className="py-4 px-6">
                    <p className="font-bold text-[#162226]">{patient.insuranceProvider}</p>
                    <p className="text-[11px] text-[#55666B]">ID: #{patient.insuranceId}</p>
                  </td>
                  <td className="py-4 px-6 font-bold text-[#162226]">
                    {patient.totalVisits} visits
                  </td>
                  <td className="py-4 px-6 text-[#55666B] font-medium">
                    {patient.lastConsultation}
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant="success">Active</Badge>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <Button
                      variant="outline"
                      onClick={() => setSelectedPatient(patient)}
                      className="text-xs font-semibold h-8 px-3"
                    >
                      <Eye className="w-3.5 h-3.5 mr-1" /> View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-md w-full border border-[#DCE4E2] shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Patient Record Overview</h3>
              <button onClick={() => setSelectedPatient(null)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl bg-[#D8EFE8] text-[#0D5C63] font-bold text-base flex items-center justify-center shrink-0 overflow-hidden">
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
                <h4 className="text-base font-bold text-[#162226]">{selectedPatient.name}</h4>
                <p className="text-xs text-[#55666B]">MRN: #{selectedPatient.id.toUpperCase()}</p>
              </div>
            </div>

            <div className="space-y-2 p-3 bg-[#F7F8F5] rounded-xl text-xs">
              <div className="flex justify-between">
                <span className="text-[#55666B]">Insurance Policy:</span>
                <span className="font-bold text-[#162226]">{selectedPatient.insuranceProvider}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55666B]">Policy Number:</span>
                <span className="font-bold text-[#162226]">{selectedPatient.insuranceId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#55666B]">Completed Visits:</span>
                <span className="font-bold text-[#162226]">{selectedPatient.totalVisits}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <Button variant="primary" onClick={() => setSelectedPatient(null)}>
                Done
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
