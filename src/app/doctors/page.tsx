'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { INITIAL_DOCTORS, INITIAL_SPECIALTIES } from '@/lib/mock-data';
import { Search, Star, Calendar, Check, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SplitText, StaggerContainer, StaggerItem } from '@/components/motion/primitives';

function DoctorsContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialSpecialty = searchParams.get('specialty') || 'All';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty);
  const [consultationType, setConsultationType] = useState<'all' | 'video' | 'in-person'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'fee'>('rating');
  const [maxFee, setMaxFee] = useState<number>(220);

  const filteredDoctors = useMemo(() => {
    return INITIAL_DOCTORS.filter((doc) => {
      const matchesSearch =
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesSpecialty =
        selectedSpecialty === 'All' ||
        doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase()) ||
        selectedSpecialty.toLowerCase().includes(doc.specialty.toLowerCase());

      const matchesType =
        consultationType === 'all' || doc.consultationTypes.includes(consultationType);

      const matchesFee = doc.consultationFee <= maxFee;

      return matchesSearch && matchesSpecialty && matchesType && matchesFee;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
      if (sortBy === 'fee') return a.consultationFee - b.consultationFee;
      return 0;
    });
  }, [searchQuery, selectedSpecialty, consultationType, sortBy, maxFee]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Editorial Directory Header */}
      <section className="bg-white border-b border-[#DCE4E2] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
              Medical Faculty Directory
            </p>
            <SplitText
              as="h1"
              immediate
              text="Board-Certified Specialists"
              className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#162226]"
            />
            <p className="text-base text-[#55666B] leading-relaxed">
              Browse verified physicians by clinical specialty, consultation format, and transparent upfront fees.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5C63] bg-[#E4F3EF] px-4 py-2.5 rounded-lg w-fit shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#1F7A63]" />
            <span>100% Primary-Source Verified</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Filter Rail */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white border border-[#DCE4E2] rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#EFF3F1]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#162226]">
                Filter Faculty
              </span>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSpecialty('All');
                  setConsultationType('all');
                  setMaxFee(220);
                }}
                className="text-xs font-semibold text-[#0D5C63] hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#162226]">Physician or Hospital</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55666B]" />
                <Input
                  type="text"
                  placeholder="e.g. Mitchell, Cardiology..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-10 text-xs bg-[#F7F8F5]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#162226]">Specialty</label>
              <div className="space-y-1 max-h-56 overflow-y-auto pr-1 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedSpecialty('All')}
                  className={`w-full text-left px-3 py-2 rounded-lg font-medium flex items-center justify-between transition-colors cursor-pointer ${
                    selectedSpecialty === 'All'
                      ? 'bg-[#E4F3EF] text-[#0D5C63] font-semibold'
                      : 'text-[#55666B] hover:bg-[#F7F8F5]'
                  }`}
                >
                  <span>All Specialties</span>
                  {selectedSpecialty === 'All' && <Check className="w-3.5 h-3.5 text-[#0D5C63]" />}
                </button>
                {INITIAL_SPECIALTIES.map((spec) => {
                  const active = selectedSpecialty.toLowerCase() === spec.name.toLowerCase();
                  return (
                    <button
                      type="button"
                      key={spec.id}
                      onClick={() => setSelectedSpecialty(spec.name)}
                      className={`w-full text-left px-3 py-2 rounded-lg font-medium flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E4F3EF] text-[#0D5C63] font-semibold'
                          : 'text-[#55666B] hover:bg-[#F7F8F5]'
                      }`}
                    >
                      <span>{spec.name}</span>
                      {active && <Check className="w-3.5 h-3.5 text-[#0D5C63]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#162226]">Consultation Mode</label>
              <div className="grid grid-cols-3 gap-1 p-1 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-[11px] font-semibold text-[#55666B]">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'video', label: 'Video' },
                  { id: 'in-person', label: 'In-Clinic' },
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setConsultationType(opt.id as 'all' | 'video' | 'in-person')}
                    className={`py-1.5 rounded-md transition-colors cursor-pointer ${
                      consultationType === opt.id ? 'bg-[#0D5C63] text-white' : 'hover:text-[#162226]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#162226]">
                <span>Max Consultation Fee</span>
                <span className="text-[#0D5C63] tabular-nums">${maxFee}</span>
              </div>
              <input
                type="range"
                min="80"
                max="220"
                step="10"
                value={maxFee}
                onChange={(e) => setMaxFee(Number(e.target.value))}
                className="w-full accent-[#0D5C63] cursor-pointer"
              />
            </div>
          </aside>

          {/* Right Doctors Results */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#DCE4E2] rounded-xl px-6 py-4">
              <span className="text-xs font-medium text-[#55666B]">
                Showing <strong className="text-[#162226]">{filteredDoctors.length}</strong> verified physicians
              </span>

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#55666B]">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'rating' | 'experience' | 'fee')}
                  className="h-9 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs font-semibold text-[#162226] cursor-pointer"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="fee">Lowest Fee</option>
                </select>
              </div>
            </div>

            {filteredDoctors.length === 0 ? (
              <div className="bg-white border border-[#DCE4E2] rounded-xl p-16 text-center space-y-3">
                <p className="text-base font-bold text-[#162226]">No specialists match your filters</p>
                <p className="text-sm text-[#55666B]">
                  Try clearing your search term or increasing the maximum consultation fee.
                </p>
              </div>
            ) : (
              <StaggerContainer
                key={`${selectedSpecialty}-${consultationType}-${sortBy}-${filteredDoctors.length}`}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {filteredDoctors.map((doc) => (
                  <StaggerItem key={doc.id}>
                    <div className="h-full group bg-white border border-[#DCE4E2] hover:border-[#0D5C63]/40 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-md flex flex-col justify-between">
                    <div className="p-6 space-y-4">
                      <div className="flex gap-4">
                        <div className="w-24 h-28 rounded-lg overflow-hidden shrink-0 bg-[#EFF3F1]">
                          <img
                            src={doc.avatar}
                            alt={doc.name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                            }}
                            className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                          />
                        </div>

                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-2 py-0.5 rounded">
                              {doc.specialty}
                            </span>
                            <div className="flex items-center gap-1 text-xs font-semibold text-[#162226] tabular-nums">
                              <Star className="w-3.5 h-3.5 fill-[#C98A2C] text-[#C98A2C]" />
                              <span>{doc.rating}</span>
                              <span className="text-[#55666B] font-normal">({doc.reviewCount})</span>
                            </div>
                          </div>

                          <h2 className="text-base font-bold text-[#162226] group-hover:text-[#0D5C63] transition-colors truncate">
                            {doc.name}
                          </h2>
                          <p className="text-xs text-[#55666B] truncate">{doc.hospital}</p>
                          <p className="text-xs text-[#1F7A63] font-medium pt-0.5">
                            {doc.experienceYears} yrs exp · Next: {doc.nextAvailable}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-[#55666B] line-clamp-2 leading-relaxed pt-2 border-t border-[#EFF3F1]">
                        {doc.bio}
                      </p>
                    </div>

                    <div className="px-6 py-4 bg-[#F7F8F5] border-t border-[#DCE4E2] flex items-center justify-between">
                      <div>
                        <span className="text-[11px] text-[#55666B] uppercase tracking-wider font-medium">
                          From
                        </span>
                        <p className="text-base font-bold text-[#162226] tabular-nums">
                          ${doc.consultationFee}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link href={`/doctors/${doc.id}`}>
                          <Button variant="outline" className="h-9 px-3.5 text-xs font-semibold">
                            Profile <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                          </Button>
                        </Link>
                        <Link href={`/consultations?doctorId=${doc.id}`}>
                          <Button className="h-9 px-4 text-xs font-semibold">
                            <Calendar className="w-3.5 h-3.5 mr-1.5" /> Book
                          </Button>
                        </Link>
                      </div>
                    </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F8F5]" />}>
      <DoctorsContent />
    </Suspense>
  );
}
