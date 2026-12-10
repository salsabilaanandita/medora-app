'use client';

import React, { use, useState, Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Button } from '@/components/ui/button';
import { INITIAL_DOCTORS } from '@/lib/mock-data';
import {
  Star,
  MapPin,
  Calendar,
  Clock,
  Video,
  ShieldCheck,
  Award,
  GraduationCap,
  Languages,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { Reveal, SplitText, MagneticButton } from '@/components/motion/primitives';

function DoctorDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const doctor = INITIAL_DOCTORS.find((d) => d.id === resolvedParams.id) || INITIAL_DOCTORS[0];
  const [format, setFormat] = useState<'in-person' | 'video'>('in-person');

  if (!doctor) {
    notFound();
  }

  const activePrice = format === 'video' ? doctor.telehealthFee : doctor.consultationFee;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Breadcrumb strip */}
      <div className="bg-white py-3.5 border-b border-[#DCE4E2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-[#55666B]">
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1.5 hover:text-[#0D5C63] font-semibold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Physicians Directory
          </Link>
          <div className="flex items-center gap-2">
            <span>Doctors</span>
            <span>/</span>
            <span className="text-[#0D5C63] font-semibold">{doctor.specialty}</span>
          </div>
        </div>
      </div>

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Editorial Profile */}
          <Reveal variant="fadeUp" className="lg:col-span-8 space-y-8">
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row gap-7 items-start">
                <img
                  src={doctor.avatar}
                  alt={doctor.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                  }}
                  className="w-32 h-40 sm:w-44 sm:h-52 rounded-lg object-cover object-top shrink-0 bg-[#EFF3F1]"
                />

                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-3 py-1 rounded">
                      {doctor.specialty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F7A63] bg-[#F7F8F5] border border-[#DCE4E2] px-3 py-1 rounded">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Faculty
                    </span>
                  </div>

                  <SplitText
                    as="h1"
                    immediate
                    text={doctor.name}
                    className="text-2xl sm:text-3xl font-extrabold text-[#162226] tracking-tight"
                  />
                  {doctor.subspecialty && (
                    <p className="text-sm text-[#0D5C63] font-medium">{doctor.subspecialty}</p>
                  )}

                  <div className="flex items-center gap-2 text-xs text-[#55666B]">
                    <MapPin className="w-4 h-4 text-[#0D5C63] shrink-0" />
                    <span>{doctor.hospital}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-[#162226] font-semibold border-t border-[#EFF3F1]">
                    <div className="flex items-center gap-1.5 tabular-nums">
                      <Star className="w-4 h-4 fill-[#C98A2C] text-[#C98A2C]" />
                      <span>{doctor.rating}</span>
                      <span className="text-[#55666B] font-normal">({doctor.reviewCount} reviews)</span>
                    </div>
                    <span className="tabular-nums">{doctor.experienceYears} Years Clinical Exp</span>
                    <div className="flex items-center gap-1.5">
                      <Languages className="w-4 h-4 text-[#0D5C63]" />
                      <span>{doctor.languages.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Biography */}
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-bold text-[#162226]">Clinical Biography</h2>
              <p className="text-sm sm:text-base text-[#55666B] leading-relaxed">{doctor.bio}</p>
            </div>

            {/* Education & Board Certifications */}
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-base font-bold text-[#162226] flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#0D5C63]" />
                  Education & Clinical Training
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#55666B]">
                  {doctor.education.map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#1F7A63] shrink-0" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#EFF3F1]">
                <h3 className="text-base font-bold text-[#162226] flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#0D5C63]" />
                  Board Certifications
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#55666B]">
                  {doctor.certifications.map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#1F7A63] shrink-0" strokeWidth={2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Verified Patient Feedback */}
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#162226]">Verified Patient Reviews</h2>
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#162226] tabular-nums">
                  <Star className="w-4 h-4 fill-[#C98A2C] text-[#C98A2C]" />
                  <span>{doctor.rating} / 5.0</span>
                </div>
              </div>

              <div className="divide-y divide-[#EFF3F1] border-t border-[#EFF3F1]">
                <div className="py-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#162226]">Marcus Vance · Verified Patient</span>
                    <span className="text-[#55666B]">2 weeks ago</span>
                  </div>
                  <p className="text-sm text-[#55666B] leading-relaxed">
                    “Reviewed my diagnostic markers carefully and explained practical next steps without any rush.”
                  </p>
                </div>
                <div className="py-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#162226]">Helen K. · Verified Patient</span>
                    <span className="text-[#55666B]">1 month ago</span>
                  </div>
                  <p className="text-sm text-[#55666B] leading-relaxed">
                    “Zero waiting room delay, calm telehealth link, and prompt structured consultation notes.”
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Sticky Booking Sidebar */}
          <Reveal variant="fadeUp" delay={0.12} className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="glass-light border border-[#DCE4E2] rounded-xl p-6 sm:p-7 space-y-6">
              <div className="pb-4 border-b border-[#EFF3F1]">
                <span className="text-xs font-semibold text-[#55666B]">Consultation Fee</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-[#0D5C63] tabular-nums">
                    ${activePrice}
                  </span>
                  <span className="text-xs text-[#55666B]">
                    / {format === 'video' ? 'Telehealth HD Session' : 'In-Clinic Session'}
                  </span>
                </div>
                <p className="text-xs text-[#1F7A63] font-semibold mt-1">
                  Telehealth HD available at ${doctor.telehealthFee}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#162226]">Select Format</label>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setFormat('in-person')}
                    className={`p-3 rounded-lg flex flex-col items-center gap-1 cursor-pointer border transition-colors ${
                      format === 'in-person'
                        ? 'bg-[#E4F3EF] text-[#0D5C63] border-[#0D5C63]'
                        : 'bg-[#F7F8F5] text-[#55666B] border-[#DCE4E2]'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>In-Clinic</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormat('video')}
                    className={`p-3 rounded-lg flex flex-col items-center gap-1 cursor-pointer border transition-colors ${
                      format === 'video'
                        ? 'bg-[#E4F3EF] text-[#0D5C63] border-[#0D5C63]'
                        : 'bg-[#F7F8F5] text-[#55666B] border-[#DCE4E2]'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    <span>Telehealth HD</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#F7F8F5] border border-[#DCE4E2] space-y-1 text-xs">
                <div className="flex items-center gap-2 text-[#162226] font-semibold">
                  <Clock className="w-4 h-4 text-[#0D5C63]" />
                  <span>Next Earliest Consultation</span>
                </div>
                <p className="text-[#55666B]">{doctor.nextAvailable}</p>
              </div>

              <MagneticButton className="w-full">
                <Link href={`/consultations?doctorId=${doctor.id}&mode=${format}`} className="block w-full">
                  <Button className="w-full h-12 text-sm font-semibold">
                    Book Appointment Now
                  </Button>
                </Link>
              </MagneticButton>

              <div className="text-center text-xs text-[#55666B] space-y-1">
                <p>No charge until consultation confirmed</p>
                <p>Free rescheduling up to 24 hours prior</p>
              </div>
            </div>
          </Reveal>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

export default function DoctorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F8F5]" />}>
      <DoctorDetailContent params={params} />
    </Suspense>
  );
}
