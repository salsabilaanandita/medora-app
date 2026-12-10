'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_DOCTORS, saveDoctor } from '@/lib/mock-data';
import { useCurrentDoctor } from '@/hooks/use-current-doctor';
import {
  User,
  Award,
  GraduationCap,
  DollarSign,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Camera,
} from 'lucide-react';

export default function DoctorProfilePage() {
  const doctor = useCurrentDoctor();
  const doc = doctor ?? INITIAL_DOCTORS[0];
  const [savedNotice, setSavedNotice] = useState(false);

  const [profile, setProfile] = useState({
    name: doc.name,
    subspecialty: doc.subspecialty || '',
    hospital: doc.hospital,
    experienceYears: doc.experienceYears,
    consultationFee: doc.consultationFee,
    telehealthFee: doc.telehealthFee,
    bio: doc.bio,
    languages: doc.languages.join(', '),
  });

  useEffect(() => {
    if (!doctor) return;
    setProfile({
      name: doctor.name,
      subspecialty: doctor.subspecialty || '',
      hospital: doctor.hospital,
      experienceYears: doctor.experienceYears,
      consultationFee: doctor.consultationFee,
      telehealthFee: doctor.telehealthFee,
      bio: doctor.bio,
      languages: doctor.languages.join(', '),
    });
  }, [doctor]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctor) return;
    saveDoctor({
      ...doctor,
      ...profile,
      languages: profile.languages.split(',').map((language) => language.trim()).filter(Boolean),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-8 font-sans max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Provider Profile & Credentials</h1>
          <p className="text-xs text-[#55666B] mt-1">Manage public directory profile, clinical affiliations, and consultation fees.</p>
        </div>
      </div>

      {savedNotice && (
        <div className="p-4 bg-[#E4F3EF] border border-[#D8EFE8] rounded-xl flex items-center gap-3 text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
          <span>Profile changes updated across directory and booking portals!</span>
        </div>
      )}

      {/* Main Profile Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <Card className="border border-[#DCE4E2] bg-white rounded-xl p-6 sm:p-8 shadow-sm space-y-6">
          {/* Avatar and basic header */}
          <div className="flex items-center gap-6 pb-6 border-b border-[#DCE4E2]">
            <div className="relative">
              <img
                src={doc.avatar}
                alt={profile.name}
                className="w-24 h-24 rounded-xl object-cover object-top border-2 border-[#DCE4E2]"
              />
              <button
                type="button"
                className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-[#0D5C63] text-white shadow"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-[#162226]">{profile.name}</h3>
              <p className="text-xs text-[#1F7A63] font-semibold">{doc.specialty}</p>
              <div className="flex items-center gap-1.5 text-xs text-[#1F7A63] font-semibold pt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NPI #1948201948 · State Medical Board Active</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#162226]">Full Professional Name</label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="bg-[#F7F8F5] text-xs font-semibold"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#162226]">Subspecialty Focus</label>
              <Input
                value={profile.subspecialty}
                onChange={(e) => setProfile({ ...profile, subspecialty: e.target.value })}
                className="bg-[#F7F8F5] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#162226]">Primary Clinic / Hospital Affiliation</label>
              <Input
                value={profile.hospital}
                onChange={(e) => setProfile({ ...profile, hospital: e.target.value })}
                className="bg-[#F7F8F5] text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#162226]">Languages Spoken</label>
              <Input
                value={profile.languages}
                onChange={(e) => setProfile({ ...profile, languages: e.target.value })}
                className="bg-[#F7F8F5] text-xs"
              />
            </div>
          </div>

          {/* Pricing & Fees */}
          <div className="pt-4 border-t border-[#DCE4E2] space-y-4">
            <h4 className="text-sm font-bold text-[#162226]">Consultation Pricing Settings</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#162226]">In-Clinic Session Fee ($ USD)</label>
                <Input
                  type="number"
                  value={profile.consultationFee}
                  onChange={(e) => setProfile({ ...profile, consultationFee: Number(e.target.value) })}
                  className="bg-[#F7F8F5] text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#162226]">Telehealth HD Video Fee ($ USD)</label>
                <Input
                  type="number"
                  value={profile.telehealthFee}
                  onChange={(e) => setProfile({ ...profile, telehealthFee: Number(e.target.value) })}
                  className="bg-[#F7F8F5] text-xs"
                />
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#162226]">Public Biography</label>
            <textarea
              rows={4}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full p-3.5 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl text-xs text-[#162226] leading-relaxed focus:ring-1 focus:ring-[#0D5C63] outline-none"
            />
          </div>

          <div className="pt-4 border-t border-[#DCE4E2] flex justify-end">
            <Button type="submit" variant="primary" disabled={!doctor} className="text-xs font-bold h-11 px-6 shadow-md shadow-[#0D5C63]/20">
              Save Profile Changes
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}
