'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Button } from '@/components/ui/button';
import { INITIAL_SERVICES } from '@/lib/mock-data';
import {
  Reveal,
  SplitText,
  ParallaxImage,
  StaggerContainer,
  StaggerItem,
  MagneticButton,
} from '@/components/motion/primitives';
import {
  HeartPulse,
  Brain,
  Baby,
  ScanFace,
  Bone,
  Stethoscope,
  Smile,
  Eye,
  Check,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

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

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Specialist', 'Preventive', 'Diagnostic', 'Therapy'];

  const filteredServices = INITIAL_SERVICES.filter(
    (s) => selectedCategory === 'All' || s.category === selectedCategory
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Editorial Asymmetric Hero */}
      <section className="bg-white border-b border-[#DCE4E2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
                Clinical Departments
              </p>
              <SplitText
                as="h1"
                immediate
                text="Medical services structured around clear diagnosis and human care."
                className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#162226]"
              />
              <p className="text-base text-[#55666B] leading-relaxed max-w-xl">
                Explore preventive wellness, diagnostics, and board-certified specialty departments with transparent starting fees and direct appointment scheduling.
              </p>

              {/* Hairline Category Filters */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                        active
                          ? 'bg-[#0D5C63] text-white border-[#0D5C63]'
                          : 'bg-[#F7F8F5] text-[#55666B] border-[#DCE4E2] hover:text-[#0D5C63] hover:bg-[#E4F3EF]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <ParallaxImage
                src="/images/consultation-care.jpg"
                fallbackSrc="/images/hero-clinic-team.jpg"
                alt="MEDORA Clinical Care Consultation"
                clipReveal
                className="aspect-[16/11] bg-[#EFF3F1]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Service Showcase */}
      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex-1 w-full space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE4E2]">
          <p className="text-sm text-[#55666B]">
            Showing <strong className="text-[#162226]">{filteredServices.length}</strong> clinical departments
          </p>
          <Link
            href="/consultations"
            className="text-sm font-semibold text-[#0D5C63] hover:text-[#1F7A63] inline-flex items-center gap-1"
          >
            Schedule a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Hairline-Separated Editorial Rows */}
        <StaggerContainer
          key={selectedCategory}
          className="divide-y divide-[#DCE4E2] border-b border-[#DCE4E2] bg-white border border-[#DCE4E2]"
        >
          {filteredServices.map((service, idx) => (
            <StaggerItem key={service.id}>
              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start hover:bg-[#F7F8F5]/60 transition-colors">
              {/* Left Index & Service Title */}
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-[#E4F3EF] flex items-center justify-center shrink-0">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1F7A63] bg-[#E4F3EF] px-2.5 py-1 rounded">
                    {service.category}
                  </span>
                  <span className="text-xs font-semibold text-[#55666B] tabular-nums ml-auto lg:ml-2">
                    0{idx + 1}
                  </span>
                </div>

                <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#162226]">
                  {service.name}
                </h2>
                <p className="text-sm text-[#55666B] leading-relaxed">{service.description}</p>
              </div>

              {/* Center Clinical Capabilities */}
              <div className="lg:col-span-4 space-y-2.5 lg:border-l lg:border-[#DCE4E2] lg:pl-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0D5C63]">
                  Clinical Capabilities
                </p>
                <ul className="space-y-2 text-sm text-[#162226]">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#1F7A63] shrink-0" strokeWidth={2} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Pricing & Direct Actions */}
              <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 lg:text-right">
                <div>
                  <span className="text-xs text-[#55666B] uppercase tracking-wider font-medium">
                    Consultation From
                  </span>
                  <p className="text-2xl font-bold text-[#0D5C63] tabular-nums">
                    ${service.startingPrice}
                  </p>
                  <p className="text-xs text-[#55666B] mt-0.5">
                    {service.specialistsCount} Board-Certified Doctors
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    href={`/doctors?specialty=${encodeURIComponent(service.name.split('&')[0].trim())}`}
                  >
                    <Button className="h-10 px-4 text-xs font-semibold">
                      Find Specialists <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                  <Link
                    href={`/consultations?specialty=${encodeURIComponent(service.name.split('&')[0].trim())}`}
                  >
                    <Button variant="outline" className="h-10 px-4 text-xs font-semibold">
                      Book
                    </Button>
                  </Link>
                </div>
              </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Concierge Callout */}
        <Reveal variant="fadeUp">
          <div className="relative overflow-hidden bg-[#0D5C63] bg-grain text-white p-8 sm:p-10 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h3 className="text-2xl font-bold tracking-tight">
                Not sure which clinical specialty fits your symptoms?
              </h3>
              <p className="text-sm text-[#D5E7E4]">
                Start with Primary Care & Family Medicine or speak with our 24/7 Care Concierge for guidance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticButton>
                <Link href="/consultations">
                  <Button className="h-11 px-5 bg-[#D8EFE8] hover:bg-white text-[#093B40] text-sm font-semibold">
                    Schedule Consultation
                  </Button>
                </Link>
              </MagneticButton>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="h-11 px-5 bg-transparent border-white/30 text-white hover:bg-white/10 text-sm font-medium"
                >
                  Ask Care Concierge
                </Button>
              </Link>
            </div>
          </div>
        </Reveal>
      </main>

      <PublicFooter />
    </div>
  );
}
