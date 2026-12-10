'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { ConsultationBookingFlow } from '@/components/medora/consultation-booking-flow';
import { Video, MapPin, ShieldCheck, FileText, Pill, ArrowRight } from 'lucide-react';
import {
  Reveal,
  SplitText,
  ParallaxImage,
  LottiePulse,
} from '@/components/motion/primitives';
import { heartbeatPulseLottie } from '@/lib/lottie-animations';

function ConsultationsContent() {
  const searchParams = useSearchParams();
  const doctorId = searchParams.get('doctorId') || undefined;
  const specialty = searchParams.get('specialty') || undefined;
  const modeParam = searchParams.get('mode');
  const mode = modeParam === 'video' || modeParam === 'in-person' ? modeParam : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Editorial Consultation Header */}
      <section className="bg-white border-b border-[#DCE4E2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                <LottiePulse animationData={heartbeatPulseLottie} className="w-5 h-5" />
                Clinical Consultations
              </div>
              <SplitText
                as="h1"
                immediate
                text="In-clinic visits and 256-bit telehealth, booked in four clear steps."
                className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#162226]"
              />
              <p className="text-base text-[#55666B] leading-relaxed max-w-xl">
                Choose your medical specialty, select a board-certified physician, pick an open slot, and receive digital SOAP notes and e-prescriptions in your portal.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-xl">
                <div className="p-4 bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#162226]">
                    <MapPin className="w-4 h-4 text-[#0D5C63]" />
                    In-Clinic Consultation
                  </div>
                  <p className="text-xs text-[#55666B]">
                    Unhurried physical exam at Medora specialty suites with direct lab diagnostics.
                  </p>
                </div>

                <div className="p-4 bg-[#E4F3EF]/70 border border-[#CBE4DD] rounded-xl space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#162226]">
                    <Video className="w-4 h-4 text-[#1F7A63]" />
                    Encrypted Telehealth HD
                  </div>
                  <p className="text-xs text-[#55666B]">
                    HIPAA-secured video sessions from home with direct pharmacy e-prescriptions.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ParallaxImage
                src="/images/consultation-care.jpg"
                fallbackSrc="/images/hero-clinic-team.jpg"
                alt="Physician speaking with patient during consultation"
                clipReveal
                className="aspect-[16/11] bg-[#EFF3F1]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Booking Workflow */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal variant="fadeUp" className="lg:col-span-8">
            <ConsultationBookingFlow
              initialDoctorId={doctorId}
              initialSpecialty={specialty}
              initialMode={mode}
            />
          </Reveal>

          <Reveal variant="fadeUp" delay={0.12} className="lg:col-span-4 space-y-6">
            <div className="glass-light border border-[#DCE4E2] rounded-xl p-6 space-y-4">
              <h2 className="text-base font-bold text-[#162226]">Included With Every Visit</h2>
              <ul className="space-y-3 text-xs sm:text-sm text-[#55666B]">
                <li className="flex items-start gap-3">
                  <FileText className="w-4 h-4 text-[#0D5C63] shrink-0 mt-0.5" />
                  <span>Structured clinical SOAP summary archived in your Patient Portal.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Pill className="w-4 h-4 text-[#0D5C63] shrink-0 mt-0.5" />
                  <span>Direct electronic prescription transmission to your chosen pharmacy.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#1F7A63] shrink-0 mt-0.5" />
                  <span>256-bit encrypted video & HIPAA-verified privacy protection.</span>
                </li>
              </ul>
              <div className="pt-3 border-t border-[#EFF3F1]">
                <Link
                  href="/patient/appointments"
                  className="text-xs font-semibold text-[#0D5C63] hover:underline inline-flex items-center gap-1"
                >
                  Existing patient? Manage booked visits <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

export default function ConsultationsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F8F5]" />}>
      <ConsultationsContent />
    </Suspense>
  );
}
