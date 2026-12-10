'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Button } from '@/components/ui/button';
import {
  INITIAL_DOCTORS,
  INITIAL_SERVICES,
  INITIAL_ARTICLES,
  INITIAL_APPOINTMENTS,
  INITIAL_MEDICAL_RECORDS,
  INITIAL_PRESCRIPTIONS,
  CURRENT_PATIENT,
} from '@/lib/mock-data';
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  SplitText,
  ParallaxImage,
  AnimatedCounter,
  MagneticButton,
  FloatingElement,
  LottiePulse,
} from '@/components/motion/primitives';
import { heartbeatPulseLottie, vitalRingLottie } from '@/lib/lottie-animations';
import { MOTION_EASING, PARALLAX_SPEED } from '@/lib/motion-config';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'motion/react';
import {
  HeartPulse,
  Stethoscope,
  Brain,
  ScanFace,
  Bone,
  Baby,
  Smile,
  Eye,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  FileText,
  Pill,
  Video,
} from 'lucide-react';

const PLATFORM_MODES = [
  {
    id: 'booking',
    num: '01',
    title: 'Direct Appointment Booking',
    summary: '4-step clinical booking across 24+ specialties with transparent upfront fees.',
  },
  {
    id: 'records',
    num: '02',
    title: 'Clinical Vitals & SOAP Records',
    summary: 'Blood pressure, heart rate, lab panels, and physician SOAP assessments in one chart.',
  },
  {
    id: 'prescriptions',
    num: '03',
    title: 'Digital Prescriptions',
    summary: 'Active medication tracking, dosage instructions, and direct pharmacy transmission.',
  },
  {
    id: 'telehealth',
    num: '04',
    title: 'Encrypted HD Telehealth',
    summary: '256-bit HIPAA-compliant video consultations synced directly to your care timeline.',
  },
] as const;

const CARE_PILLARS = [
  {
    title: 'Comprehensive Care',
    desc: 'Preventive medicine, cardiology, neurology, and pediatrics coordinated under one roof.',
    image: '/images/doctors/sarah-mitchell.jpg',
    fallback: '/images/hero-clinic-team.jpg',
    speed: PARALLAX_SPEED.subtle,
  },
  {
    title: 'Collaborative Physicians',
    desc: 'Board-certified specialists who share unified notes so you never repeat your history.',
    image: '/images/consultation-care.jpg',
    fallback: '/images/doctors/james-wilson.jpg',
    speed: PARALLAX_SPEED.medium,
  },
  {
    title: 'Diagnostic Clarity',
    desc: 'Structured lab summaries, EKG attachments, and clear treatment plans after every visit.',
    image: '/images/doctors/james-wilson.jpg',
    fallback: '/images/consultation-care.jpg',
    speed: PARALLAX_SPEED.subtle,
  },
  {
    title: 'Calm Architecture',
    desc: 'Modern clinical spaces and zero-hold digital scheduling built around patient peace.',
    image: '/images/medora-facility.jpg',
    fallback: '/images/hero-clinic-team.jpg',
    speed: PARALLAX_SPEED.medium,
  },
];

const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Marcus Vance',
    context: 'Cardiology Patient',
    date: 'Nov 14, 2026',
    quote:
      'Dr. Sarah Mitchell listened to every symptom I described regarding my palpitations. The telehealth session was calm and thorough, and my prescription reached my pharmacy immediately.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    fallbackAvatar: '/images/patients/alexander-chen.jpg',
  },
  {
    id: 'test-2',
    name: 'Sophia Lin',
    context: 'Pediatrics Parent',
    date: 'Nov 03, 2026',
    quote:
      'Booking an appointment used to take 20 minutes on hold. On MEDORA, I found Dr. Elena Rodriguez for my daughter within two minutes and got an appointment for that same afternoon.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    fallbackAvatar: '/images/doctors/elena-rodriguez.jpg',
  },
  {
    id: 'test-3',
    name: 'David K. Thorne',
    context: 'Preventive Care Member',
    date: 'Oct 21, 2026',
    quote:
      'Having all my lab results, doctor SOAP notes, and active prescriptions synchronized in one clean portal gives me total peace of mind. Truly healthcare made more human.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    fallbackAvatar: '/images/doctors/david-kim.jpg',
  },
];

const FAQS = [
  {
    q: 'How do I schedule a same-day appointment?',
    a: 'Browse our Doctors directory and filter by availability. You can book either an in-clinic visit or an encrypted telehealth video consultation within minutes.',
  },
  {
    q: 'Does MEDORA accept private health insurance?',
    a: 'Yes. MEDORA accepts major providers including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, and Medicare, alongside transparent self-pay consultation rates.',
  },
  {
    q: 'How does digital prescription delivery work?',
    a: 'Following your consultation, your physician digitally transmits the prescription directly to your chosen local pharmacy or home delivery service.',
  },
  {
    q: 'Are my medical records and telehealth sessions HIPAA-compliant?',
    a: 'Yes. Every consultation chart, clinical SOAP note, diagnostic report, and video session is protected with end-to-end 256-bit encryption adhering strictly to HIPAA standards.',
  },
];

function ServiceIcon({ name }: { name: string }) {
  const props = { className: 'w-5 h-5 text-[#0D5C63]', strokeWidth: 1.5 };
  switch (name) {
    case 'HeartPulse':
      return <HeartPulse {...props} />;
    case 'Stethoscope':
      return <Stethoscope {...props} />;
    case 'Brain':
      return <Brain {...props} />;
    case 'ScanFace':
      return <ScanFace {...props} />;
    case 'Bone':
      return <Bone {...props} />;
    case 'Baby':
      return <Baby {...props} />;
    case 'Smile':
      return <Smile {...props} />;
    case 'Eye':
      return <Eye {...props} />;
    default:
      return <HeartPulse {...props} />;
  }
}

type Doctor = (typeof INITIAL_DOCTORS)[number];

interface DoctorCarouselProps {
  doctors: Doctor[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

const FALLBACK = '/images/doctors/sarah-mitchell.jpg';

function DoctorCard({
  doctor,
  index,
  selected,
  sectionVisible,
  scroller,
  onSelect,
}: {
  doctor: Doctor;
  index: number;
  selected: boolean;
  sectionVisible: boolean;
  scroller: React.RefObject<HTMLDivElement | null>;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // Terlihat di dalam area geser horizontal
  const inTrack = useInView(ref, { root: scroller, amount: 0.35 });
  const reduce = useReducedMotion();
  const show = reduce || (sectionVisible && inTrack);

  return (
    // <li> tidak ditransformasi, supaya deteksi posisi tetap stabil
    <li ref={ref} className="shrink-0 snap-start basis-[78%] sm:basis-[calc((100%-1.25rem)/2)] md:basis-[calc((100%-2.5rem)/3)] lg:basis-[calc((100%-3.75rem)/4)]">
      <motion.div
        initial={false}
        animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 56, scale: 0.88 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 0.65, delay: show ? (index % 4) * 0.08 : 0, ease: MOTION_EASING.expoOut }
        }
      >
        <article
          className={`group relative aspect-[3/4] overflow-hidden rounded-[28px] bg-white ring-2 transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-2 hover:shadow-[0_24px_48px_-16px_rgba(9,59,64,0.28)] ${
            selected ? 'ring-[#0D5C63]' : 'ring-transparent'
          }`}
        >
          <img
            src={doctor.avatar}
            alt=""
            draggable={false}
            loading="lazy"
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.src.endsWith(FALLBACK)) img.src = FALLBACK;
            }}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 motion-safe:group-hover:scale-[1.06]"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white via-white/85 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 space-y-2.5">
            <span className="inline-block rounded-full bg-[#D8EFE8] px-3 py-1 text-[11px] font-semibold text-[#093B40]">
              {doctor.specialty}
            </span>
            <h3 className="text-lg font-bold leading-snug tracking-[-0.015em] text-[#162226]">
              {doctor.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            aria-label={`Show details for ${doctor.name}, ${doctor.specialty}`}
            className="absolute inset-0 rounded-[28px] cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0D5C63]"
          />

          <Link
            href={`/doctors/${doctor.id}`}
            draggable={false}
            aria-label={`View full profile of ${doctor.name}`}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#162226] text-white transition-all duration-300 hover:bg-[#0D5C63] [@media(hover:hover)]:scale-75 [@media(hover:hover)]:opacity-0 group-hover:!scale-100 group-hover:!opacity-100 focus-visible:!scale-100 focus-visible:!opacity-100"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </article>
      </motion.div>
    </li>
  );
}

function DoctorCarousel({ doctors, selectedIndex, onSelect }: DoctorCarouselProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sectionVisible = useInView(wrapRef, { once: true, amount: 0.25 });
  const drag = useRef({ active: false, moved: false, x: 0, left: 0 });
  const [dragging, setDragging] = useState(false);

  // Drag dengan mouse; sentuhan memakai scroll bawaan browser
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { active: true, moved: false, x: e.clientX, left: scrollerRef.current!.scrollLeft };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
      scrollerRef.current!.setPointerCapture(e.pointerId);
    }
    if (d.moved) scrollerRef.current!.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current.active = false;
    setDragging(false);
  };

  return (
    <div ref={wrapRef}>
      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => !drag.current.moved && endDrag()}
        onClickCapture={(e) => {
          // Cegah klik tidak sengaja setelah menggeser
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className={`overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none ${
          dragging ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        <ul className="flex w-full gap-5 py-4">
          {doctors.map((doctor, i) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              index={i}
              selected={i === selectedIndex}
              sectionVisible={sectionVisible}
              scroller={scrollerRef}
              onSelect={() => onSelect(i)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeMode, setActiveMode] = useState<(typeof PLATFORM_MODES)[number]['id']>('booking');
  const [selectedServiceIdx, setSelectedServiceIdx] = useState(0);
  const [selectedDoctorIdx, setSelectedDoctorIdx] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeService = INITIAL_SERVICES[selectedServiceIdx];
  const activeDoctor = INITIAL_DOCTORS[selectedDoctorIdx];
  const featuredArticles = INITIAL_ARTICLES.slice(0, 3);
  const nextAppt = INITIAL_APPOINTMENTS[0];
  const telehealthAppt = INITIAL_APPOINTMENTS[1];
  const latestRecord = INITIAL_MEDICAL_RECORDS[0];
  const activeRx = INITIAL_PRESCRIPTIONS[0];

  const handleTestimonialStep = (direction: 'prev' | 'next') => {
    setActiveTestimonial((prev) =>
      direction === 'next'
        ? (prev + 1) % TESTIMONIALS.length
        : (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans overflow-x-hidden">
      <PublicNavbar />

      <main className="flex-1">
        {/* 1. CINEMATIC EDITORIAL & DIGITAL HEALTH HERO */}
        <section className="relative bg-[#093B40] text-white overflow-hidden">
          {/* Parallax Hero Photography + Grain & Ambient Glow */}
          <ParallaxImage
            src="/images/hero-clinic-team.jpg"
            alt="MEDORA Medical Specialists"
            fallbackSrc="/images/doctors/sarah-mitchell.jpg"
            speed={PARALLAX_SPEED.editorial}
            className="absolute inset-0 w-full h-full"
            imgClassName="object-cover object-top lg:object-[70%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072E32]/95 via-[#093B40]/82 to-[#093B40]/35 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#072E32]/85 via-transparent to-transparent lg:hidden pointer-events-none" />
          <div className="absolute inset-0 bg-grain pointer-events-none" aria-hidden="true" />

          {/* Subtle Atmospheric Teal Radial Drift */}
          <div
            className="hidden lg:block absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#4FB3A9]/15 blur-3xl pointer-events-none animate-ambient-drift"
            aria-hidden="true"
          />

          {/* Minimal Geometric Medical Cross SVG Accent */}
          <FloatingElement distance={4} className="hidden lg:block absolute top-10 right-12 z-10 opacity-30 pointer-events-none">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
              <circle cx="28" cy="28" r="27" stroke="#D8EFE8" strokeWidth="1" strokeDasharray="3 5" />
              <path d="M28 21V35M21 28H35" stroke="#D8EFE8" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </FloatingElement>

          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 lg:pt-24 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              {/* Left Editorial Typography */}
              <div className="lg:col-span-8 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: MOTION_EASING.expoOut }}
                  className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#D8EFE8]"
                >
                  <LottiePulse animationData={vitalRingLottie} className="w-5 h-5" />
                  Healthcare, Made More Human
                </motion.div>

                <SplitText
                  as="h1"
                  immediate
                  text="Healthcare designed around human care."
                  className="text-4xl sm:text-5xl lg:text-[68px] font-extrabold tracking-[-0.035em] leading-[1.04] text-white text-balance max-w-3xl"
                />

                <motion.p
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{ duration: 0.5, delay: 0.25, ease: MOTION_EASING.expoOut }}
                  className="text-base sm:text-lg text-[#D5E7E4] leading-relaxed max-w-xl"
                >
                  Connect directly with board-certified specialists, schedule in-clinic or 256-bit telehealth visits, and access unified medical charts with MEDORA.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.36, ease: MOTION_EASING.expoOut }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
                >
                  <MagneticButton>
                    <Link href="/patient/book-appointment" className="block">
                      <Button className="h-12 px-6 rounded-lg bg-[#D8EFE8] hover:bg-white text-[#093B40] text-sm font-semibold w-full sm:w-auto cursor-pointer">
                        Book an Appointment
                        <ArrowUpRight className="w-4 h-4 ml-1.5" />
                      </Button>
                    </Link>
                  </MagneticButton>
                  <Link href="/doctors">
                    <Button
                      variant="outline"
                      className="h-12 px-6 rounded-lg bg-white/10 hover:bg-white/20 text-white border-white/30 text-sm font-medium w-full sm:w-auto cursor-pointer"
                    >
                      Explore Physicians
                    </Button>
                  </Link>
                </motion.div>
              </div>

              {/* Right Edge Animated Counters + Selective Glass Portal Overlay */}
              <div className="lg:col-span-4 flex flex-col lg:items-end justify-between gap-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-x-8 gap-y-5 w-full lg:w-auto lg:text-right border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0">
                  <div>
                    <AnimatedCounter value="120+" className="text-2xl sm:text-3xl font-bold block" />
                    <p className="text-xs text-[#B6D4CF]">Board-Certified Doctors</p>
                  </div>
                  <div>
                    <AnimatedCounter value="24+" className="text-2xl sm:text-3xl font-bold block" />
                    <p className="text-xs text-[#B6D4CF]">Medical Specialties</p>
                  </div>
                  <div>
                    <AnimatedCounter value="15,000+" className="text-2xl sm:text-3xl font-bold block" />
                    <p className="text-xs text-[#B6D4CF]">Active Patients</p>
                  </div>
                  <div>
                    <AnimatedCounter value="99.4%" className="text-2xl sm:text-3xl font-bold text-[#D8EFE8] block" />
                    <p className="text-xs text-[#B6D4CF]">Patient Satisfaction</p>
                  </div>
                </div>

                {/* Selective Glassmorphism Live Consultation Card with Lottie ECG */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.42, ease: MOTION_EASING.expoOut }}
                  className="w-full lg:max-w-[330px]"
                >
                  <Link
                    href="/patient/dashboard"
                    className="glass-light text-[#162226] p-4 rounded-xl hover:bg-white transition-all flex items-center gap-3.5 group shadow-lg"
                  >
                    <img
                      src="/images/doctors/sarah-mitchell.jpg"
                      alt={nextAppt.doctorName}
                      className="w-12 h-12 rounded-lg object-cover object-top shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1F7A63]">
                          Live Care Preview
                        </p>
                        <LottiePulse animationData={heartbeatPulseLottie} className="w-12 h-4 shrink-0" />
                      </div>
                      <p className="text-sm font-semibold text-[#162226] truncate">
                        {nextAppt.doctorName}
                      </p>
                      <p className="text-xs text-[#55666B] truncate">
                        {nextAppt.date} · {nextAppt.time}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#0D5C63] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DIGITAL HEALTHCARE PLATFORM INTRODUCTION */}
        <section className="py-20 lg:py-28 bg-[#F7F8F5] relative">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Narrative & Hairline Switcher */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-3">
                  <Reveal>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                      Connected Patient Platform
                    </p>
                  </Reveal>
                  <SplitText
                    as="h2"
                    text="Calm digital workflows built around real clinical visits."
                    className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#162226] leading-[1.15]"
                  />
                  <Reveal delay={0.1}>
                    <p className="text-sm sm:text-base text-[#55666B] leading-relaxed">
                      From selecting your physician to reading post-visit SOAP summaries and pharmacy refills, MEDORA keeps every clinical record in one structured workspace.
                    </p>
                  </Reveal>
                </div>

                {/* Hairline Tab Index */}
                <div className="border-t border-[#DCE4E2] divide-y divide-[#DCE4E2]">
                  {PLATFORM_MODES.map((mode) => {
                    const isSelected = activeMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setActiveMode(mode.id)}
                        className={`w-full py-4 text-left flex items-start gap-4 transition-colors cursor-pointer group ${
                          isSelected ? 'text-[#162226]' : 'text-[#55666B] hover:text-[#162226]'
                        }`}
                      >
                        <span
                          className={`text-xs font-semibold tabular-nums pt-0.5 ${
                            isSelected ? 'text-[#0D5C63]' : 'text-[#7F9095]'
                          }`}
                        >
                          {mode.num}
                        </span>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className={`text-sm font-semibold ${isSelected ? 'text-[#0D5C63]' : ''}`}>
                              {mode.title}
                            </span>
                            <ArrowRight
                              className={`w-4 h-4 transition-transform ${
                                isSelected
                                  ? 'text-[#0D5C63] translate-x-0.5'
                                  : 'text-[#9AA8AC] opacity-0 group-hover:opacity-100'
                              }`}
                            />
                          </div>
                          {isSelected && (
                            <p className="text-xs text-[#55666B] leading-relaxed">{mode.summary}</p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Interactive Authentic MEDORA Product Preview */}
              <Reveal variant="scaleIn" delay={0.1} className="lg:col-span-7">
                <div className="bg-white border border-[#DCE4E2] rounded-xl overflow-hidden shadow-xs">
                  <div className="bg-[#0D5C63] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <LottiePulse animationData={vitalRingLottie} className="w-5 h-5" />
                      <span className="text-xs font-medium tracking-wide text-[#D8EFE8]">
                        MEDORA Patient Portal · {CURRENT_PATIENT.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-white/15 text-white">
                      HIPAA Verified Session
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 min-h-[290px]">
                    <AnimatePresence mode="wait">
                      {activeMode === 'booking' && (
                        <motion.div
                          key="booking"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: MOTION_EASING.expoOut }}
                          className="space-y-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFF3F1]">
                            <div>
                              <p className="text-xs font-semibold text-[#1F7A63] uppercase tracking-wider">
                                4-Step Reservation Flow
                              </p>
                              <h3 className="text-lg font-semibold text-[#162226] mt-0.5">
                                Schedule Consultation
                              </h3>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs">
                              {['Specialty', 'Doctor', 'Date & Time', 'Confirm'].map((label, i) => (
                                <span
                                  key={label}
                                  className={`px-2.5 py-1 rounded-md font-medium ${
                                    i === 1
                                      ? 'bg-[#0D5C63] text-white'
                                      : 'bg-[#EFF3F1] text-[#55666B]'
                                  }`}
                                >
                                  {i + 1}. {label}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {INITIAL_DOCTORS.slice(0, 2).map((doc) => (
                              <div
                                key={doc.id}
                                className="p-4 border border-[#DCE4E2] rounded-lg bg-[#F7F8F5] flex items-start gap-3.5"
                              >
                                <img
                                  src={doc.avatar}
                                  alt={doc.name}
                                  className="w-12 h-14 rounded-md object-cover object-top shrink-0"
                                />
                                <div className="min-w-0 space-y-1">
                                  <p className="text-[11px] font-semibold text-[#0D5C63]">{doc.specialty}</p>
                                  <p className="text-sm font-semibold text-[#162226] truncate">{doc.name}</p>
                                  <p className="text-xs text-[#55666B]">
                                    Next: {doc.nextAvailable} · ${doc.consultationFee}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <span className="text-xs text-[#55666B]">
                              Transparent self-pay & major insurance accepted
                            </span>
                            <Link
                              href="/patient/book-appointment"
                              className="text-xs font-semibold text-[#0D5C63] hover:underline inline-flex items-center gap-1"
                            >
                              Launch Booking Flow <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}

                      {activeMode === 'records' && (
                        <motion.div
                          key="records"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: MOTION_EASING.expoOut }}
                          className="space-y-6"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFF3F1]">
                            <div>
                              <p className="text-xs font-semibold text-[#1F7A63] uppercase tracking-wider">
                                Latest Clinical Record · {latestRecord.visitDate}
                              </p>
                              <h3 className="text-base font-semibold text-[#162226] mt-0.5">
                                {latestRecord.diagnosis}
                              </h3>
                            </div>
                            <span className="text-xs font-medium bg-[#E4F3EF] text-[#0D5C63] px-2.5 py-1 rounded">
                              {latestRecord.type}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="p-3 bg-[#F7F8F5] rounded-lg border border-[#DCE4E2]">
                              <p className="text-[11px] text-[#55666B]">Blood Pressure</p>
                              <p className="text-base font-semibold text-[#162226] tabular-nums mt-0.5">
                                {latestRecord.vitals.bloodPressure}
                              </p>
                            </div>
                            <div className="p-3 bg-[#F7F8F5] rounded-lg border border-[#DCE4E2]">
                              <p className="text-[11px] text-[#55666B]">Heart Rate</p>
                              <p className="text-base font-semibold text-[#162226] tabular-nums mt-0.5">
                                {latestRecord.vitals.heartRate} bpm
                              </p>
                            </div>
                            <div className="p-3 bg-[#F7F8F5] rounded-lg border border-[#DCE4E2]">
                              <p className="text-[11px] text-[#55666B]">SpO₂</p>
                              <p className="text-base font-semibold text-[#162226] tabular-nums mt-0.5">
                                {latestRecord.vitals.oxygenSaturation}%
                              </p>
                            </div>
                            <div className="p-3 bg-[#F7F8F5] rounded-lg border border-[#DCE4E2]">
                              <p className="text-[11px] text-[#55666B]">Temp</p>
                              <p className="text-base font-semibold text-[#162226] tabular-nums mt-0.5">
                                {latestRecord.vitals.temperature}°F
                              </p>
                            </div>
                          </div>

                          <div className="p-4 bg-[#E4F3EF]/60 rounded-lg border border-[#D8EFE8] space-y-1.5">
                            <p className="text-xs font-semibold text-[#0D5C63] flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5" /> Physician SOAP Assessment ({latestRecord.doctorName})
                            </p>
                            <p className="text-xs text-[#162226] leading-relaxed">
                              {latestRecord.soapNotes?.assessment} {latestRecord.soapNotes?.plan}
                            </p>
                          </div>

                          <div className="flex justify-end">
                            <Link
                              href="/patient/medical-records"
                              className="text-xs font-semibold text-[#0D5C63] hover:underline inline-flex items-center gap-1"
                            >
                              Open Medical Records <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}

                      {activeMode === 'prescriptions' && (
                        <motion.div
                          key="prescriptions"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: MOTION_EASING.expoOut }}
                          className="space-y-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFF3F1]">
                            <div>
                              <p className="text-xs font-semibold text-[#1F7A63] uppercase tracking-wider">
                                Active E-Prescription · #{activeRx.id.toUpperCase()}
                              </p>
                              <h3 className="text-base font-semibold text-[#162226] mt-0.5">
                                {activeRx.pharmacy}
                              </h3>
                            </div>
                            <span className="text-xs font-semibold bg-[#E4F3EF] text-[#1F7A63] px-2.5 py-1 rounded">
                              Active
                            </span>
                          </div>

                          <div className="divide-y divide-[#EFF3F1] border border-[#DCE4E2] rounded-lg">
                            {activeRx.medications.map((med) => (
                              <div key={med.name} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="space-y-0.5">
                                  <p className="text-sm font-semibold text-[#162226] flex items-center gap-2">
                                    <Pill className="w-4 h-4 text-[#0D5C63]" />
                                    {med.name} · {med.dosage}
                                  </p>
                                  <p className="text-xs text-[#55666B]">{med.frequency} · {med.instructions}</p>
                                </div>
                                <span className="text-xs font-medium text-[#0D5C63] shrink-0 tabular-nums">
                                  {med.refillsLeft} refills left
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="flex justify-end">
                            <Link
                              href="/patient/prescriptions"
                              className="text-xs font-semibold text-[#0D5C63] hover:underline inline-flex items-center gap-1"
                            >
                              Manage Prescriptions <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}

                      {activeMode === 'telehealth' && (
                        <motion.div
                          key="telehealth"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: MOTION_EASING.expoOut }}
                          className="space-y-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EFF3F1]">
                            <div>
                              <p className="text-xs font-semibold text-[#1F7A63] uppercase tracking-wider">
                                Telehealth Session · {telehealthAppt.date}
                              </p>
                              <h3 className="text-base font-semibold text-[#162226] mt-0.5">
                                {telehealthAppt.doctorName} ({telehealthAppt.doctorSpecialty})
                              </h3>
                            </div>
                            <span className="text-xs font-semibold bg-[#E4F3EF] text-[#0D5C63] px-2.5 py-1 rounded inline-flex items-center gap-1.5">
                              <Video className="w-3.5 h-3.5" /> {telehealthAppt.time}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center bg-[#F7F8F5] p-5 rounded-lg border border-[#DCE4E2]">
                            <div className="space-y-2">
                              <p className="text-xs font-semibold text-[#0D5C63]">Consultation Focus</p>
                              <p className="text-sm font-medium text-[#162226]">
                                {telehealthAppt.chiefComplaint}
                              </p>
                              <p className="text-xs text-[#55666B]">{telehealthAppt.location}</p>
                            </div>
                            <div className="flex sm:justify-end">
                              <Link href="/patient/appointments">
                                <Button className="bg-[#0D5C63] hover:bg-[#093B40] text-white text-xs font-medium h-10 px-4 rounded-lg cursor-pointer">
                                  View Upcoming Visits
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. FULL-WIDTH EDITORIAL PILLARS (GSAP Clip Reveal & Image Parallax) */}
        <section className="py-20 lg:py-28 bg-white border-y border-[#DCE4E2]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <SplitText
                  as="h2"
                  text="Everything you need for better health — in one place."
                  className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#162226] leading-[1.08]"
                />
              </div>
              <Reveal delay={0.1} className="lg:col-span-5 lg:pl-8 space-y-3">
                <p className="text-sm text-[#55666B] leading-relaxed">
                  Healthcare should not mean repeating medical histories across disconnected clinics. MEDORA connects specialists, diagnostics, and follow-up care seamlessly.
                </p>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1.5"
                >
                  Explore Clinical Capabilities <ArrowRight className="w-4 h-4" />
                </Link>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CARE_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#EFF3F1]"
                >
                  <ParallaxImage
                    src={pillar.image}
                    alt={pillar.title}
                    fallbackSrc={pillar.fallback}
                    speed={pillar.speed}
                    clipReveal
                    className="w-full h-full"
                    imgClassName="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#093B40]/92 via-[#093B40]/35 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-1.5">
                    <h3 className="text-lg font-semibold tracking-tight">{pillar.title}</h3>
                    <p className="text-xs text-[#D5E7E4] leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. MEDICAL SERVICES DIRECTORY (Staggered Typographic Index) */}
        <section className="py-20 lg:py-28 bg-[#F7F8F5]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <div className="space-y-3">
                  <Reveal>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                      Medical Departments
                    </p>
                  </Reveal>
                  <SplitText
                    as="h2"
                    text="Expert care across every major specialty."
                    className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#162226] leading-tight"
                  />
                  <Reveal delay={0.1}>
                    <p className="text-sm text-[#55666B] leading-relaxed">
                      Select any clinical department to inspect capabilities, specialist availability, and starting consultation pricing.
                    </p>
                  </Reveal>
                </div>

                <Reveal variant="blurFocus">
                  <div className="bg-[#E4F3EF] p-6 sm:p-7 border-l-2 border-[#0D5C63] space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
                          <ServiceIcon name={activeService.icon} />
                        </span>
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1F7A63]">
                            {activeService.category}
                          </span>
                          <h3 className="text-base font-semibold text-[#162226]">{activeService.name}</h3>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-[#0D5C63] tabular-nums">
                        From ${activeService.startingPrice}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#162226]/85 leading-relaxed">
                      {activeService.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {activeService.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs text-[#162226]">
                          <Check className="w-3.5 h-3.5 text-[#1F7A63] shrink-0" strokeWidth={2} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex items-center justify-between border-t border-[#CBE4DD]">
                      <span className="text-xs text-[#55666B] tabular-nums">
                        {activeService.specialistsCount} Board-Certified Physicians
                      </span>
                      <Link
                        href={`/doctors?specialty=${encodeURIComponent(activeService.name.split('&')[0].trim())}`}
                        className="text-xs font-semibold text-[#0D5C63] hover:underline inline-flex items-center gap-1"
                      >
                        Find Specialists <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-7">
                <StaggerContainer className="border-t border-[#DCE4E2] divide-y divide-[#DCE4E2]">
                  {INITIAL_SERVICES.map((service, idx) => {
                    const isActive = idx === selectedServiceIdx;
                    return (
                      <StaggerItem key={service.id}>
                        <div
                          onMouseEnter={() => setSelectedServiceIdx(idx)}
                          onClick={() => setSelectedServiceIdx(idx)}
                          className={`py-5 px-3 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                            isActive ? 'bg-white' : 'hover:bg-white/60'
                          }`}
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                isActive ? 'bg-[#D8EFE8]' : 'bg-white border border-[#DCE4E2]'
                              }`}
                            >
                              <ServiceIcon name={service.icon} />
                            </span>
                            <div className="min-w-0">
                              <h3
                                className={`text-base font-semibold transition-colors ${
                                  isActive ? 'text-[#0D5C63]' : 'text-[#162226]'
                                }`}
                              >
                                {service.name}
                              </h3>
                              <p className="text-xs text-[#55666B]">
                                {service.category} · {service.specialistsCount} Physicians
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-5 pl-13 sm:pl-0">
                            <span className="text-xs font-medium text-[#55666B] tabular-nums">
                              From <strong className="text-[#162226]">${service.startingPrice}</strong>
                            </span>
                            <Link
                              href={`/doctors?specialty=${encodeURIComponent(service.name.split('&')[0].trim())}`}
                              onClick={(e) => e.stopPropagation()}
                              aria-label={`View ${service.name} doctors`}
                              className="w-9 h-9 rounded-lg border border-[#DCE4E2] bg-white hover:bg-[#0D5C63] hover:text-white hover:border-[#0D5C63] text-[#162226] flex items-center justify-center transition-colors"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </StaggerContainer>

                <div className="pt-6 flex justify-end">
                  <Link
                    href="/services"
                    className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1.5"
                  >
                    View Complete Service Catalog <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. MEDICAL PROFESSIONALS: CAROUSEL + SPOTLIGHT */}
        <section className="py-20 lg:py-28 bg-[#F1F2EF] border-y border-[#DCE4E2] space-y-10">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center space-y-4">
            <Reveal>
              <span className="inline-block rounded-full bg-[#D8EFE8] px-4 py-1.5 text-xs font-semibold text-[#093B40]">
                Medical Faculty
              </span>
            </Reveal>
            <SplitText
              as="h2"
              text="Meet Our Physicians"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#162226]"
            />
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-[#55666B]">
                Board-certified specialists. Swipe to explore and select a doctor for details.
              </p>
            </Reveal>
          </div>

          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <DoctorCarousel
              doctors={INITIAL_DOCTORS}
              selectedIndex={selectedDoctorIdx}
              onSelect={setSelectedDoctorIdx}
            />
          </div>

          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDoctor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: MOTION_EASING.expoOut }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-[28px] p-5 sm:p-8"
              >
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-[#EFF3F1]">
                    <ParallaxImage
                      src={activeDoctor.avatar}
                      alt={activeDoctor.name}
                      fallbackSrc="/images/doctors/sarah-mitchell.jpg"
                      speed={PARALLAX_SPEED.subtle}
                      className="w-full h-full"
                      imgClassName="object-cover object-top"
                    />
                    {activeDoctor.availableToday && (
                      <span className="glass-light absolute z-10 top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#1F7A63] inline-flex items-center gap-1.5 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-[#1F7A63] animate-pulse" />
                        Available Today
                      </span>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1F7A63]">
                      {activeDoctor.specialty} {activeDoctor.subspecialty ? `· ${activeDoctor.subspecialty}` : ''}
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#162226]">
                      {activeDoctor.name}
                    </h3>
                    <p className="text-sm text-[#55666B]">
                      {activeDoctor.education[0]} · {activeDoctor.hospital}
                    </p>
                  </div>

                  <p className="text-base text-[#162226]/90 leading-relaxed max-w-2xl">
                    “{activeDoctor.bio}”
                  </p>

                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#DCE4E2]">
                    <div>
                      <p className="text-xs text-[#55666B]">Experience</p>
                      <p className="text-lg font-semibold text-[#162226] tabular-nums">
                        {activeDoctor.experienceYears} Years
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#55666B]">Patient Rating</p>
                      <p className="text-lg font-semibold text-[#162226] tabular-nums inline-flex items-center gap-1">
                        {activeDoctor.rating} <Star className="w-4 h-4 fill-[#C98A2C] text-[#C98A2C]" />
                        <span className="text-xs font-normal text-[#55666B]">({activeDoctor.reviewCount})</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#55666B]">Consultation</p>
                      <p className="text-lg font-semibold text-[#0D5C63] tabular-nums">
                        ${activeDoctor.consultationFee}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticButton strength={5}>
                      <Link href={`/doctors/${activeDoctor.id}`}>
                        <Button className="h-11 px-5 rounded-lg bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-medium cursor-pointer">
                          View Full Profile
                        </Button>
                      </Link>
                    </MagneticButton>
                    <Link href={`/consultations?doctorId=${activeDoctor.id}`}>
                      <Button
                        variant="outline"
                        className="h-11 px-5 rounded-lg border-[#DCE4E2] text-[#162226] hover:bg-[#F7F8F5] text-sm font-medium cursor-pointer"
                      >
                        Book Next Slot ({activeDoctor.nextAvailable})
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center">
              <Link
                href="/doctors"
                className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1.5"
              >
                Browse Full Directory ({INITIAL_DOCTORS.length} Featured) <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. MODERN FACILITY & ABOUT MEDORA (Parallax + Animated Counters) */}
        <section className="py-20 lg:py-28 bg-[#F7F8F5]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-2">
                <ParallaxImage
                  src="/images/medora-facility.jpg"
                  alt="MEDORA Central Health Complex Exterior"
                  fallbackSrc="/images/consultation-care.jpg"
                  speed={PARALLAX_SPEED.medium}
                  clipReveal
                  className="aspect-[16/11] bg-[#EFF3F1] rounded-xl"
                />
                <p className="text-xs text-[#55666B] pt-1">
                  Medora Central Health Complex · 700 Healthcare Blvd, Chicago, IL
                </p>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <Reveal>
                  <span className="inline-block px-3 py-1 bg-[#D8EFE8] text-[#093B40] text-xs font-semibold rounded-md">
                    About MEDORA
                  </span>
                </Reveal>
                <SplitText
                  as="h2"
                  text="Modern facilities and digital clarity designed for human calm."
                  className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#162226] leading-[1.15]"
                />
                <Reveal delay={0.1}>
                  <p className="text-base text-[#55666B] leading-relaxed">
                    MEDORA bridges welcoming physical clinics with streamlined patient portals. Every specialist undergoes primary-source credential verification, consultation rates remain transparent upfront, and patients retain full ownership of their medical records.
                  </p>
                </Reveal>
                <Reveal delay={0.15} className="flex flex-wrap items-center gap-4 pt-2">
                  <MagneticButton>
                    <Link href="/about">
                      <Button className="h-11 px-5 rounded-lg bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-medium cursor-pointer">
                        Our Mission & Leadership
                      </Button>
                    </Link>
                  </MagneticButton>
                  <Link
                    href="/contact"
                    className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1"
                  >
                    Clinic Hours & Locations <ArrowRight className="w-4 h-4" />
                  </Link>
                </Reveal>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#DCE4E2] divide-y lg:divide-y-0 lg:divide-x divide-[#DCE4E2] bg-white">
              <div className="p-6 sm:p-8 space-y-1">
                <AnimatedCounter value="120+" className="text-3xl font-bold text-[#0D5C63] block" />
                <p className="text-sm font-medium text-[#162226]">Board-Certified Doctors</p>
                <p className="text-xs text-[#55666B]">Primary-source credentialed faculty</p>
              </div>
              <div className="p-6 sm:p-8 space-y-1">
                <AnimatedCounter value="15,000+" className="text-3xl font-bold text-[#0D5C63] block" />
                <p className="text-sm font-medium text-[#162226]">Active Patients</p>
                <p className="text-xs text-[#55666B]">Across in-clinic & telehealth care</p>
              </div>
              <div className="p-6 sm:p-8 space-y-1">
                <AnimatedCounter value="24+" className="text-3xl font-bold text-[#0D5C63] block" />
                <p className="text-sm font-medium text-[#162226]">Medical Specialties</p>
                <p className="text-xs text-[#55666B]">Preventive, diagnostic & specialist</p>
              </div>
              <div className="p-6 sm:p-8 space-y-1">
                <AnimatedCounter value="99.4%" className="text-3xl font-bold text-[#1F7A63] block" />
                <p className="text-sm font-medium text-[#162226]">Patient Satisfaction</p>
                <p className="text-xs text-[#55666B]">Verified post-visit survey outcomes</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. PATIENT VOICES & HEALTH ARTICLES EDITORIAL SPLIT */}
        <section className="py-20 lg:py-28 bg-white border-t border-[#DCE4E2]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left: Animated Patient Testimonials */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <Reveal>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                      Patient Voices
                    </p>
                  </Reveal>
                  <SplitText
                    as="h2"
                    text="Verified patient experiences."
                    className="text-3xl font-bold tracking-[-0.025em] text-[#162226]"
                  />
                </div>

                <div className="bg-[#F7F8F5] p-7 border border-[#DCE4E2] rounded-xl space-y-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={TESTIMONIALS[activeTestimonial].id}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.24, ease: MOTION_EASING.expoOut }}
                      className="space-y-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={TESTIMONIALS[activeTestimonial].avatar}
                            alt={TESTIMONIALS[activeTestimonial].name}
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                TESTIMONIALS[activeTestimonial].fallbackAvatar;
                            }}
                            className="w-11 h-11 rounded-lg object-cover"
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#162226]">
                              {TESTIMONIALS[activeTestimonial].name}
                            </p>
                            <p className="text-xs text-[#55666B]">
                              {TESTIMONIALS[activeTestimonial].context}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#C98A2C] text-[#C98A2C]" />
                          ))}
                        </div>
                      </div>

                      <blockquote className="text-sm sm:text-base text-[#162226] leading-relaxed">
                        “{TESTIMONIALS[activeTestimonial].quote}”
                      </blockquote>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex items-center justify-between pt-3 border-t border-[#DCE4E2]">
                    <span className="text-xs text-[#55666B] tabular-nums">
                      {TESTIMONIALS[activeTestimonial].date} · {activeTestimonial + 1} / {TESTIMONIALS.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleTestimonialStep('prev')}
                        aria-label="Previous testimonial"
                        className="w-9 h-9 rounded-lg border border-[#DCE4E2] bg-white hover:bg-[#E4F3EF] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTestimonialStep('next')}
                        aria-label="Next testimonial"
                        className="w-9 h-9 rounded-lg border border-[#DCE4E2] bg-white hover:bg-[#E4F3EF] flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Medical Articles List */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-end justify-between gap-4">
                  <div className="space-y-2">
                    <Reveal>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                        Medical Information
                      </p>
                    </Reveal>
                    <SplitText
                      as="h2"
                      text="Health articles from our faculty."
                      className="text-3xl font-bold tracking-[-0.025em] text-[#162226]"
                    />
                  </div>
                  <Link
                    href="/articles"
                    className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1 shrink-0"
                  >
                    All Articles <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <StaggerContainer className="border-t border-[#DCE4E2] divide-y divide-[#DCE4E2]">
                  {featuredArticles.map((article) => (
                    <StaggerItem key={article.id}>
                      <Link
                        href={`/articles/${article.id}`}
                        className="group py-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                      >
                        <ParallaxImage
                          src={article.image}
                          alt={article.title}
                          fallbackSrc="/images/consultation-care.jpg"
                          speed={PARALLAX_SPEED.subtle}
                          className="w-full sm:w-40 aspect-[16/10] bg-[#EFF3F1] rounded-lg shrink-0"
                        />
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2 text-xs text-[#1F7A63] font-semibold">
                            <span>{article.category}</span>
                            <span className="text-[#CBD5D3]">•</span>
                            <span className="text-[#55666B] font-normal">{article.readTime}</span>
                          </div>
                          <h3 className="text-base font-semibold text-[#162226] group-hover:text-[#0D5C63] transition-colors leading-snug">
                            {article.title}
                          </h3>
                          <p className="text-xs text-[#55666B]">
                            By {article.author.name} · {article.publishedDate}
                          </p>
                        </div>
                        <ArrowUpRight className="hidden sm:block w-4 h-4 text-[#55666B] group-hover:text-[#0D5C63] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ & CONCIERGE CONTACT */}
        <section className="py-20 bg-[#F7F8F5] border-t border-[#DCE4E2]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-6">
                <SplitText
                  as="h2"
                  text="Frequently Asked Questions"
                  className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#162226]"
                />

                <div className="border-t border-[#DCE4E2] divide-y divide-[#DCE4E2]">
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full min-h-[54px] py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-[#162226] hover:text-[#0D5C63] cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#0D5C63]' : 'text-[#55666B]'
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: MOTION_EASING.expoOut }}
                              className="overflow-hidden"
                            >
                              <p className="pb-5 text-sm text-[#55666B] leading-relaxed max-w-2xl">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Reveal delay={0.1} className="lg:col-span-5 bg-white border border-[#DCE4E2] rounded-xl p-7 sm:p-8 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                  Care Concierge · 24/7
                </p>
                <h3 className="text-xl font-semibold text-[#162226]">
                  Questions before booking? Reach our clinical team directly.
                </h3>
                <div className="space-y-3 text-sm text-[#55666B] pt-1">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#0D5C63] shrink-0" />
                    <span className="text-[#162226] font-medium">+1 (800) 482-MEDORA</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#0D5C63] shrink-0" />
                    <span>care@medora-health.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#0D5C63] shrink-0" />
                    <span>700 Healthcare Blvd, Suite 400, Chicago, IL</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#0D5C63] shrink-0" />
                    <span>Mon–Fri 8 AM – 8 PM · Telehealth 24/7</span>
                  </div>
                </div>
                <div className="pt-2">
                  <Link href="/contact">
                    <Button
                      variant="outline"
                      className="w-full h-11 rounded-lg border-[#DCE4E2] hover:bg-[#E4F3EF] text-[#0D5C63] text-sm font-semibold cursor-pointer"
                    >
                      Open Contact & Support Page
                    </Button>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 9. FULL-WIDTH CONVERSION BAND (Grain + Deep Teal Atmosphere) */}
        <section className="relative bg-[#0D5C63] text-white py-16 lg:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-grain pointer-events-none" aria-hidden="true" />
          <div
            className="hidden lg:block absolute -bottom-24 right-1/4 w-[380px] h-[380px] rounded-full bg-[#4FB3A9]/15 blur-3xl pointer-events-none animate-ambient-drift"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <SplitText
                as="h2"
                text="Your health journey deserves unhurried, connected care."
                className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15]"
              />
              <Reveal delay={0.1}>
                <p className="text-sm sm:text-base text-[#D5E7E4]">
                  Choose a specialist, book an in-clinic or video consultation, and keep every health record unified with MEDORA.
                </p>
              </Reveal>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <MagneticButton>
                <Link href="/patient/book-appointment">
                  <Button className="h-12 px-6 rounded-lg bg-[#D8EFE8] hover:bg-white text-[#093B40] text-sm font-semibold w-full sm:w-auto cursor-pointer">
                    Book Appointment
                    <ArrowUpRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>
              </MagneticButton>
              <Link href="/doctors">
                <Button
                  variant="outline"
                  className="h-12 px-6 rounded-lg bg-transparent border-white/30 hover:bg-white/10 text-white text-sm font-medium w-full sm:w-auto cursor-pointer"
                >
                  Find a Doctor
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}