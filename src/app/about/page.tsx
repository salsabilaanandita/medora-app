'use client';

import React from 'react';
import Link from 'next/link';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Sparkles } from 'lucide-react';
import {
  Reveal,
  SplitText,
  ParallaxImage,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  MagneticButton,
} from '@/components/motion/primitives';

const LEADERSHIP = [
  {
    name: 'Dr. Sarah Mitchell, MD',
    role: 'Chief of Preventive Cardiology & Medical Director',
    bio: 'Board-certified cardiologist with 14+ years leading preventive lipid research and non-invasive cardiovascular diagnostics.',
    avatar: '/images/doctors/sarah-mitchell.jpg',
  },
  {
    name: 'Dr. James Wilson, MD',
    role: 'Director of Clinical Neurology & Quality Standards',
    bio: 'Harvard-trained neurologist overseeing clinical peer review, diagnostic governance, and unified health record design.',
    avatar: '/images/doctors/james-wilson.jpg',
  },
  {
    name: 'Dr. Marcus Thorne, MD',
    role: 'Chair of Behavioral Resilience & Telehealth',
    bio: 'Integrative psychiatrist spearheading human-centered telehealth delivery and continuous chronic care models.',
    avatar: '/images/doctors/jonathan-reed.jpg',
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Calm Clarity',
    desc: 'Every clinical summary, appointment step, and consultation fee is written in plain language without billing surprises.',
  },
  {
    num: '02',
    title: 'Clinical Warmth',
    desc: 'Physicians take unhurried time to listen, walk through lab markers clearly, and partner closely with families.',
  },
  {
    num: '03',
    title: 'Trust by Detail',
    desc: 'Primary-source license verification meets 256-bit HIPAA encryption across every medical chart and video call.',
  },
  {
    num: '04',
    title: 'Patient Sovereignty',
    desc: 'Your health history belongs to you. Access SOAP summaries, diagnostics, and active prescriptions anytime.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Editorial Opening Split */}
      <section className="bg-white border-b border-[#DCE4E2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                About MEDORA
              </p>
              <SplitText
                as="h1"
                immediate
                text="Restoring humanity to the center of modern healthcare."
                className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#162226]"
              />
              <p className="text-base text-[#55666B] leading-relaxed">
                MEDORA was founded on a straightforward standard: medical care should be unhurried, transparent, and seamlessly connected across clinics and home telehealth.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton>
                  <Link href="/doctors">
                    <Button className="h-11 px-5 text-sm font-semibold">Meet Our Faculty</Button>
                  </Link>
                </MagneticButton>
                <Link href="/consultations">
                  <Button variant="outline" className="h-11 px-5 text-sm font-semibold">
                    Schedule a Visit
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <ParallaxImage
                src="/images/medora-facility.jpg"
                fallbackSrc="/images/consultation-care.jpg"
                alt="MEDORA Central Health Complex"
                clipReveal
                className="aspect-[16/10] bg-[#EFF3F1]"
              />
              <p className="text-xs text-[#55666B]">
                Medora Central Health Complex · 700 Healthcare Blvd, Suite 400, Chicago, IL
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Editorial Columns */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 border-t border-b border-[#DCE4E2] py-12">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D5C63]">
                <Target className="w-4 h-4" /> Our Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#162226]">
                Eliminate care friction and put records back in patient hands.
              </h2>
              <p className="text-sm sm:text-base text-[#55666B] leading-relaxed">
                We connect individuals directly with board-certified physicians, eliminate referral bottlenecks, and organize lifelong diagnostic history in one sovereign patient portal.
              </p>
            </div>

            <div className="space-y-3 md:border-l md:border-[#DCE4E2] md:pl-12">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F7A63]">
                <Sparkles className="w-4 h-4" /> Our Vision
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#162226]">
                Proactive preventive medicine built on calm transparency.
              </h2>
              <p className="text-sm sm:text-base text-[#55666B] leading-relaxed">
                A clinical standard where early biomarker screening is routine, consultation pricing is visible upfront, and every appointment feels like a grounded conversation.
              </p>
            </div>
          </div>

          {/* Core Principles Hairline Index */}
          <div className="space-y-8">
            <Reveal variant="fadeUp">
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#162226]">
                Clinical Philosophy
              </h2>
            </Reveal>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRINCIPLES.map((item) => (
                <StaggerItem key={item.num}>
                  <div className="h-full bg-white border border-[#DCE4E2] rounded-xl p-6 space-y-3">
                    <span className="text-xs font-bold text-[#0D5C63] bg-[#E4F3EF] px-2.5 py-1 rounded inline-block tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="text-base font-bold text-[#162226]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#55666B] leading-relaxed">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Clinical Leadership */}
      <section className="py-16 lg:py-24 bg-white border-t border-[#DCE4E2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                Medical Advisory
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#162226]">
                Faculty Leadership
              </h2>
            </div>
            <Link
              href="/doctors"
              className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1"
            >
              Browse All Physicians <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((person) => (
              <StaggerItem key={person.name}>
                <div className="h-full bg-[#F7F8F5] border border-[#DCE4E2] rounded-xl overflow-hidden flex flex-col justify-between">
                  <div className="aspect-[4/3.6] overflow-hidden bg-[#EFF3F1]">
                    <img
                      src={person.avatar}
                      alt={person.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-xs font-semibold text-[#1F7A63]">{person.role}</p>
                    <h3 className="text-lg font-bold text-[#162226]">{person.name}</h3>
                    <p className="text-xs sm:text-sm text-[#55666B] leading-relaxed">{person.bio}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Verified Trust Numbers */}
          <Reveal variant="fadeUp" className="grid grid-cols-2 lg:grid-cols-4 border border-[#DCE4E2] divide-y lg:divide-y-0 lg:divide-x divide-[#DCE4E2] bg-[#F7F8F5]">
            <div className="p-6 space-y-1">
              <AnimatedCounter value="120+" className="block text-3xl font-bold text-[#0D5C63] tabular-nums" />
              <p className="text-xs font-semibold text-[#162226]">Board-Certified Physicians</p>
            </div>
            <div className="p-6 space-y-1">
              <AnimatedCounter value="15,000+" className="block text-3xl font-bold text-[#0D5C63] tabular-nums" />
              <p className="text-xs font-semibold text-[#162226]">Active Enrolled Patients</p>
            </div>
            <div className="p-6 space-y-1">
              <AnimatedCounter value="24+" className="block text-3xl font-bold text-[#0D5C63] tabular-nums" />
              <p className="text-xs font-semibold text-[#162226]">Medical Specialties</p>
            </div>
            <div className="p-6 space-y-1">
              <AnimatedCounter value="99.4%" className="block text-3xl font-bold text-[#1F7A63] tabular-nums" />
              <p className="text-xs font-semibold text-[#162226]">Patient Satisfaction</p>
            </div>
          </Reveal>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
