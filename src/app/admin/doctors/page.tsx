'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { INITIAL_DOCTORS, Doctor, getStoredDoctors, saveDoctor, deleteDoctor } from '@/lib/mock-data';
import { createDoctorAccount } from '@/lib/auth';
import {
  Stethoscope,
  Search,
  Plus,
  Edit2,
  Trash2,
  Star,
  CheckCircle2,
  X,
  ShieldCheck,
} from 'lucide-react';

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Doctor | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // New Doctor Form State
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    email: '',
    password: '',
    avatar: '',
    specialty: 'Cardiology',
    hospital: 'Medora Central Complex',
    experienceYears: 10,
    consultationFee: 150,
    telehealthFee: 120,
    bio: '',
  });

  useEffect(() => {
    setDoctors(getStoredDoctors());
  }, []);

  const handleProfilePhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setFormError('Profile photo must be a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setFormError('Profile photo must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setFormError(null);
      setNewDoctor((current) => ({ ...current, avatar: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const filtered = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSpec = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpec;
  });

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!newDoctor.avatar) {
      setFormError('Upload a profile photo for the specialist.');
      return;
    }
    setIsSubmitting(true);
    try {
      const account = await createDoctorAccount(newDoctor);
      const created: Doctor = {
        id: `doc-${account.id}`,
        userId: account.id,
        name: newDoctor.name.trim(),
        specialtyId: 'spec-1',
        specialty: newDoctor.specialty,
        hospital: newDoctor.hospital,
        experienceYears: Number(newDoctor.experienceYears),
        consultationFee: Number(newDoctor.consultationFee),
        telehealthFee: Number(newDoctor.telehealthFee),
        rating: 5.0,
        reviewCount: 1,
        avatar: newDoctor.avatar,
        bio: newDoctor.bio || 'Board-certified medical specialist dedicated to compassionate clinical care.',
        education: ['MD Medical Degree', 'Clinical Residency'],
        certifications: ['Board Certified'],
        languages: ['English'],
        availableToday: true,
        nextAvailable: 'Tomorrow, 10:00 AM',
        consultationTypes: ['video', 'in-person'],
        status: 'active',
      };

      setDoctors(saveDoctor(created));
      setShowAddModal(false);
      setNewDoctor({
        name: '',
        email: '',
        password: '',
        avatar: '',
        specialty: 'Cardiology',
        hospital: 'Medora Central Complex',
        experienceYears: 10,
        consultationFee: 150,
        telehealthFee: 120,
        bio: '',
      });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to create doctor account.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = () => {
    if (deleteTarget) {
      const updated = deleteDoctor(deleteTarget.id);
      setDoctors(updated);
      setDeleteTarget(null);
    }
  };

  const toggleDoctorStatus = (doc: Doctor) => {
    const updatedDoc: Doctor = {
      ...doc,
      status: doc.status === 'active' ? 'on-leave' : 'active',
    };
    const updated = saveDoctor(updatedDoc);
    setDoctors(updated);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Medical Faculty & Specialist Directory</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Manage provider credentials, fee schedules, clinical availability, and faculty status.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="text-xs font-bold h-10 px-4"
        >
          <Plus className="w-4 h-4 mr-1.5" /> Add Doctor
        </Button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-xl border border-[#DCE4E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
          <Input
            placeholder="Search physician or clinic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 text-xs bg-[#F7F8F5]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#55666B] font-medium">Specialty:</span>
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs font-semibold text-[#162226]"
          >
            <option value="All">All Specialties</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Neurology">Neurology</option>
            <option value="Pediatrics">Pediatrics</option>
            <option value="Dermatology">Dermatology</option>
            <option value="General Practice">General Practice</option>
            <option value="Orthopedics">Orthopedics</option>
          </select>
        </div>
      </div>

      {/* Doctors Table */}
      <div className="bg-white rounded-xl border border-[#DCE4E2] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F8F5] border-b border-[#DCE4E2] text-[#55666B] font-bold uppercase tracking-wider">
              <tr>
                <th className="py-4 px-6">Physician</th>
                <th className="py-4 px-6">Specialty</th>
                <th className="py-4 px-6">Affiliated Clinic</th>
                <th className="py-4 px-6">Fees (Clinic / Video)</th>
                <th className="py-4 px-6">Rating</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF3F1]">
              {filtered.map((doc) => (
                <tr key={doc.id} className="hover:bg-[#F7F8F5]/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={doc.avatar}
                        alt={doc.name}
                        className="w-10 h-10 rounded-lg object-cover object-top border border-[#DCE4E2]"
                      />
                      <div>
                        <p className="font-bold text-[#162226]">{doc.name}</p>
                        <p className="text-[11px] text-[#55666B]">{doc.experienceYears} Years Experience</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <Badge variant="primary">{doc.specialty}</Badge>
                  </td>
                  <td className="py-4 px-6 text-[#55666B] font-medium max-w-xs truncate">
                    {doc.hospital}
                  </td>
                  <td className="py-4 px-6 font-bold text-[#162226]">
                    ${doc.consultationFee} / ${doc.telehealthFee}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1 font-bold text-[#162226]">
                      <Star className="w-3.5 h-3.5 fill-[#C98A2C] text-[#C98A2C]" />
                      <span>{doc.rating}</span>
                      <span className="text-[#55666B] font-normal">({doc.reviewCount})</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <button
                      onClick={() => toggleDoctorStatus(doc)}
                      className="cursor-pointer"
                      title="Click to toggle status"
                    >
                      <Badge variant={doc.status === 'active' ? 'success' : 'warning'}>
                        {doc.status === 'active' ? 'Active' : 'On Leave'}
                      </Badge>
                    </button>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setDeleteTarget(doc)}
                        className="p-1.5 rounded-lg text-[#C84B4B] hover:bg-[#FDF2F2] transition-colors cursor-pointer"
                        title="Delete Doctor"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Doctor Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 sm:p-8 max-w-lg w-full border border-[#DCE4E2] shadow-2xl space-y-5 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE4E2]">
              <h3 className="text-base font-bold text-[#162226]">Add Doctor Account</h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#55666B] hover:text-[#162226]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDoctor} className="space-y-4 text-xs">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#DCE4E2] bg-[#F7F8F5] flex items-center justify-center">
                  {newDoctor.avatar ? (
                    <img src={newDoctor.avatar} alt="New specialist profile" className="w-full h-full object-cover object-top" />
                  ) : (
                    <span className="text-lg font-bold text-[#8FA09D]">
                      {newDoctor.name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase() || 'DR'}
                    </span>
                  )}
                </div>
                <label className="cursor-pointer rounded-lg border border-[#DCE4E2] px-3 py-2 font-bold text-[#0D5C63] hover:bg-[#F7F8F5]">
                  {newDoctor.avatar ? 'Change profile photo' : 'Upload profile photo'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleProfilePhoto}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Full Physician Name *</label>
                <Input
                  required
                  placeholder="e.g. Dr. Jennifer Wu, MD"
                  value={newDoctor.name}
                  onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                  className="bg-[#F7F8F5]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Login email *</label>
                  <Input
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="doctor@clinic.com"
                    value={newDoctor.email}
                    onChange={(e) => setNewDoctor({ ...newDoctor, email: e.target.value })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Temporary password *</label>
                  <Input
                    required
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    value={newDoctor.password}
                    onChange={(e) => setNewDoctor({ ...newDoctor, password: e.target.value })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Specialty</label>
                  <select
                    value={newDoctor.specialty}
                    onChange={(e) => setNewDoctor({ ...newDoctor, specialty: e.target.value })}
                    className="w-full h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs font-semibold"
                  >
                    <option>Cardiology</option>
                    <option>Neurology</option>
                    <option>Pediatrics</option>
                    <option>Dermatology</option>
                    <option>General Practice</option>
                    <option>Orthopedics</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Experience (Years)</label>
                  <Input
                    type="number"
                    value={newDoctor.experienceYears}
                    onChange={(e) => setNewDoctor({ ...newDoctor, experienceYears: Number(e.target.value) })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Clinic Fee ($)</label>
                  <Input
                    type="number"
                    value={newDoctor.consultationFee}
                    onChange={(e) => setNewDoctor({ ...newDoctor, consultationFee: Number(e.target.value) })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-[#162226]">Telehealth Fee ($)</label>
                  <Input
                    type="number"
                    value={newDoctor.telehealthFee}
                    onChange={(e) => setNewDoctor({ ...newDoctor, telehealthFee: Number(e.target.value) })}
                    className="bg-[#F7F8F5]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#162226]">Hospital / Clinic Name</label>
                <Input
                  value={newDoctor.hospital}
                  onChange={(e) => setNewDoctor({ ...newDoctor, hospital: e.target.value })}
                  className="bg-[#F7F8F5]"
                />
              </div>

              {formError && <p role="alert" className="text-xs text-[#C84B4B]">{formError}</p>}

              <div className="pt-2 flex items-center justify-end gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating account…' : 'Create Doctor'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-none p-6 sm:p-8 max-w-sm w-full border border-[#E5ECF3] shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <h3 className="text-base font-bold text-[#172B4D]">Confirm Specialist Removal</h3>
            <p className="text-xs text-[#6B7C93] leading-relaxed">
              Are you sure you want to remove <strong>{deleteTarget.name}</strong> from the clinical registry? This will delist their public profile from directory search.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleConfirmDelete}>
                Delete Provider
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
