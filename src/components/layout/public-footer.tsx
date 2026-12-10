'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ShieldCheck, Award, Lock } from 'lucide-react';
import { Reveal } from '@/components/motion/primitives';

export function PublicFooter() {
  return (
    <footer className="relative bg-[#093B40] text-white pt-16 pb-10 font-sans border-t border-[#14555C] overflow-hidden">
      <div className="absolute inset-0 bg-grain pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="rounded-lg bg-white px-2 py-1">
                  <Image src="/images/medora-logo.png" alt="MEDORA — Your Health, Our Priority" width={195} height={47} className="h-9 w-auto" />
                </span>
              </Link>
              <p className="text-[#C7DCD8] text-sm leading-relaxed max-w-sm">
                Healthcare, Made More Human. Connecting patients, physicians, and modern clinics with clarity and human warmth.
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#A5C7C2]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#D8EFE8]" strokeWidth={1.5} /> HIPAA Verified
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#D8EFE8]" strokeWidth={1.5} /> Board-Certified Faculty
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#D8EFE8]" strokeWidth={1.5} /> 256-Bit SSL
                </span>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55">Medical Center</h4>
              <ul className="space-y-2.5 text-sm text-[#D5E7E4]">
                <li><Link href="/doctors" className="hover:text-white transition-colors">Find a Doctor</Link></li>
                <li><Link href="/services" className="hover:text-white transition-colors">Medical Specialties</Link></li>
                <li><Link href="/consultations" className="hover:text-white transition-colors">Book Consultation</Link></li>
                <li><Link href="/articles" className="hover:text-white transition-colors">Health Articles</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">About MEDORA</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact & FAQ</Link></li>
              </ul>
            </div>

            {/* Portals */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55">Portals</h4>
              <ul className="space-y-2.5 text-sm text-[#D5E7E4]">
                <li><Link href="/login" className="hover:text-white transition-colors">Account Login</Link></li>
                <li><Link href="/register" className="hover:text-white transition-colors">Patient Registration</Link></li>
              </ul>
            </div>

            {/* Contact & Support */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white/55">Care Concierge</h4>
              <ul className="space-y-3 text-sm text-[#D5E7E4]">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#4FB3A9] shrink-0" strokeWidth={1.5} />
                  <span>+1 (800) 482-MEDORA</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#4FB3A9] shrink-0" strokeWidth={1.5} />
                  <span>care@medora-health.com</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#4FB3A9] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="leading-snug">700 Healthcare Blvd, Suite 400, Chicago, IL</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/55 gap-4">
          <p>© 2026 MEDORA Health Technologies Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/about" className="hover:text-white transition-colors">Terms of Care</Link>
            <Link href="/about" className="hover:text-white transition-colors">HIPAA Disclosures</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Emergency Protocol</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
