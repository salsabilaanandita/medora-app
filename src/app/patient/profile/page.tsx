'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/auth-context';
import type { PatientProfile } from '@/lib/auth';
import { CheckCircle2 } from 'lucide-react';

const EMPTY_PROFILE: PatientProfile = {
  name: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
  bloodType: '',
  address: '',
  insuranceProvider: '',
  insuranceId: '',
};

function PatientProfileForm({ initialProfile }: { initialProfile: PatientProfile }) {
  const { updatePatientProfile } = useAuth();
  const [patient, setPatient] = useState(initialProfile);
  const [savedNotice, setSavedNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateField(field: keyof PatientProfile, value: string) {
    setPatient((current) => ({ ...current, [field]: value }));
  }

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    try {
      const updatedUser = updatePatientProfile(patient);
      if (updatedUser.patientProfile) setPatient(updatedUser.patientProfile);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3000);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save profile changes.');
    }
  };

  return (
    <div className="space-y-8 font-sans max-w-4xl">
      <div className="space-y-1">
        <span className="text-xs font-bold tracking-[0.15em] text-[#0D5C63] uppercase">
          Patient Account
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#162226]">
          Patient Profile
        </h1>
        <p className="text-xs sm:text-sm text-[#55666B]">
          Manage the information you provided during registration. Optional details remain blank until you add them.
        </p>
      </div>

      {savedNotice && (
        <div className="p-4 bg-[#E4F3EF] rounded-xl flex items-center gap-3 text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
          <span>Profile changes saved.</span>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-[#A63A3A]">{error}</p>}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-8 rounded-xl shadow-xs space-y-6">
          <div className="flex items-center gap-6 pb-6 border-b border-[#EFF3F1]">
            <div className="w-20 h-20 rounded-xl bg-[#D8EFE8] text-[#0D5C63] font-bold text-xl flex items-center justify-center shrink-0">
              {patient.name.trim().slice(0, 2).toUpperCase() || 'P'}
            </div>
            <div className="space-y-1 min-w-0">
              <h3 className="text-xl font-bold text-[#162226] truncate">{patient.name || 'Name not provided'}</h3>
              <p className="text-xs text-[#55666B] truncate">{patient.email || 'Email not provided'}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="font-bold text-[#162226]">Full Name</label>
              <Input id="profile-name" required value={patient.name} onChange={(event) => updateField('name', event.target.value)} className="bg-[#EFF3F1] border-none rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="profile-dob" className="font-bold text-[#162226]">Date of Birth</label>
              <Input id="profile-dob" type="date" value={patient.dateOfBirth} onChange={(event) => updateField('dateOfBirth', event.target.value)} className="bg-[#EFF3F1] border-none rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label htmlFor="profile-phone" className="font-bold text-[#162226]">Phone Number</label>
              <Input id="profile-phone" type="tel" value={patient.phone} onChange={(event) => updateField('phone', event.target.value)} className="bg-[#EFF3F1] border-none rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="profile-gender" className="font-bold text-[#162226]">Gender</label>
              <select id="profile-gender" value={patient.gender} onChange={(event) => updateField('gender', event.target.value)} className="h-10 w-full rounded-xl border-none bg-[#EFF3F1] px-3.5 text-sm text-[#162226]">
                <option value="">Not provided</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label htmlFor="profile-blood-type" className="font-bold text-[#162226]">Blood Group</label>
              <Input id="profile-blood-type" value={patient.bloodType} onChange={(event) => updateField('bloodType', event.target.value)} placeholder="Not provided" className="bg-[#EFF3F1] border-none rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="profile-address" className="font-bold text-[#162226]">Residential Address</label>
              <Input id="profile-address" value={patient.address} onChange={(event) => updateField('address', event.target.value)} placeholder="Not provided" className="bg-[#EFF3F1] border-none rounded-xl" />
            </div>
          </div>

          <div className="pt-6 border-t border-[#EFF3F1] space-y-4">
            <h4 className="text-sm font-bold text-[#162226]">Insurance Policy Information</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label htmlFor="profile-insurance-provider" className="font-bold text-[#162226]">Insurance Provider</label>
                <Input id="profile-insurance-provider" value={patient.insuranceProvider} onChange={(event) => updateField('insuranceProvider', event.target.value)} placeholder="Not provided" className="bg-[#EFF3F1] border-none rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-insurance-id" className="font-bold text-[#162226]">Policy / Member ID</label>
                <Input id="profile-insurance-id" value={patient.insuranceId} onChange={(event) => updateField('insuranceId', event.target.value)} placeholder="Not provided" className="bg-[#EFF3F1] border-none rounded-xl" />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" className="h-11 px-8 rounded-xl bg-[#0D5C63] hover:bg-[#162226] text-white text-xs font-bold shadow-xs cursor-pointer">
              Save Profile Changes
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function PatientProfilePage() {
  const { currentUser } = useAuth();
  const initialProfile = currentUser?.patientProfile ?? {
    ...EMPTY_PROFILE,
    name: currentUser?.name ?? '',
    email: currentUser?.email ?? '',
  };

  return <PatientProfileForm key={currentUser?.id ?? 'loading'} initialProfile={initialProfile} />;
}
