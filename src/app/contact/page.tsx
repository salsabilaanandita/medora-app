'use client';

import React, { useState } from 'react';
import { PublicNavbar } from '@/components/layout/public-navbar';
import { PublicFooter } from '@/components/layout/public-footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, HelpCircle } from 'lucide-react';
import { Reveal, SplitText, StaggerContainer, StaggerItem } from '@/components/motion/primitives';

const FAQS = [
  {
    q: 'How do I schedule a same-day appointment?',
    a: 'Browse our Doctors directory and filter by availability. You can reserve either an in-clinic visit or an immediate telehealth video consultation within minutes.',
  },
  {
    q: 'Does MEDORA accept private health insurance?',
    a: 'Yes. MEDORA partners with major insurers including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, and Medicare, alongside transparent self-pay consultation rates.',
  },
  {
    q: 'How does digital prescription delivery work?',
    a: 'Following your consultation, your physician electronically transmits prescriptions directly to your chosen local pharmacy (e.g. CVS, Walgreens) or home delivery provider.',
  },
  {
    q: 'Are my medical records and telehealth sessions HIPAA-compliant?',
    a: 'Yes. Every patient record, clinical SOAP note, and video consultation is protected with end-to-end 256-bit encryption adhering strictly to federal HIPAA standards.',
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F5] text-[#162226] font-sans">
      <PublicNavbar />

      {/* Editorial Header */}
      <section className="bg-white border-b border-[#DCE4E2] py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
            Care Concierge
          </p>
          <SplitText
            as="h1"
            immediate
            text="We are here whenever you need clinical support."
            className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#162226] max-w-2xl"
          />
          <p className="text-base text-[#55666B] leading-relaxed max-w-xl">
            Questions about specialist matching, insurance coverage, or appointment rescheduling? Reach our 24/7 clinical coordination desk.
          </p>
        </div>
      </section>

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Channels */}
          <Reveal variant="fadeUp" className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCE4E2] rounded-xl p-7 space-y-6">
              <h2 className="text-lg font-bold text-[#162226]">Direct Channels</h2>

              <div className="divide-y divide-[#EFF3F1]">
                <div className="py-3.5 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#162226]">Phone Concierge</p>
                    <p className="text-sm text-[#55666B]">+1 (800) 482-MEDORA</p>
                    <p className="text-xs text-[#1F7A63] font-medium mt-0.5">
                      Toll-free 24/7 clinical line
                    </p>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#162226]">Email Support</p>
                    <p className="text-sm text-[#55666B]">care@medora-health.com</p>
                    <p className="text-xs text-[#55666B] mt-0.5">
                      Average reply under 15 minutes
                    </p>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#162226]">Clinic Headquarters</p>
                    <p className="text-sm text-[#55666B]">700 Healthcare Blvd, Suite 400</p>
                    <p className="text-xs text-[#55666B]">Chicago, IL 60611</p>
                  </div>
                </div>

                <div className="pt-3.5 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#162226]">Operating Hours</p>
                    <p className="text-xs text-[#55666B] mt-0.5">Mon – Fri: 08:00 AM – 08:00 PM</p>
                    <p className="text-xs text-[#55666B]">Sat – Sun: 09:00 AM – 05:00 PM · Telehealth 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FDF2F2] border-l-4 border-[#C84B4B] text-xs text-[#9E2A2A] space-y-1">
              <p className="font-bold text-sm">Medical Emergency Notice</p>
              <p className="leading-relaxed">
                If you are experiencing life-threatening symptoms, acute chest pain, or severe trauma, dial <strong>911</strong> or go to your nearest emergency room immediately.
              </p>
            </div>
          </Reveal>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCE4E2] rounded-xl p-7 sm:p-10">
            <h2 className="text-xl font-bold text-[#162226] mb-6">Send a Message</h2>

            {submitted ? (
              <div className="p-10 text-center space-y-4 bg-[#E4F3EF] rounded-xl">
                <CheckCircle2 className="w-12 h-12 text-[#1F7A63] mx-auto" />
                <h3 className="text-lg font-bold text-[#162226]">Message Received</h3>
                <p className="text-sm text-[#55666B] max-w-sm mx-auto">
                  Our clinical coordinator will reply to <strong>{formData.email}</strong> shortly.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#162226]">Full Name *</label>
                    <Input
                      required
                      placeholder="e.g. Alexander Chen"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-[#F7F8F5]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#162226]">Email Address *</label>
                    <Input
                      required
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-[#F7F8F5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#162226]">Phone Number</label>
                    <Input
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-[#F7F8F5]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#162226]">Inquiry Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full h-10 px-3 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-sm font-medium text-[#162226]"
                    >
                      <option>General Inquiry</option>
                      <option>Appointment Scheduling</option>
                      <option>Billing & Insurance</option>
                      <option>Medical Records Request</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#162226]">Your Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="How can our clinical coordinator assist you today?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-4 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-sm text-[#162226] focus:border-[#0D5C63] focus:outline-none"
                  />
                </div>

                <Button type="submit" className="w-full h-12 text-sm font-semibold">
                  <Send className="w-4 h-4 mr-2" /> Send Message
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* FAQs */}
        <section className="bg-white border border-[#DCE4E2] rounded-xl p-8 sm:p-12 space-y-8">
          <Reveal variant="fadeUp" className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D5C63]">
              Frequently Asked Questions
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#162226]">
              Common Patient Inquiries
            </h2>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FAQS.map((faq, i) => (
              <StaggerItem key={i}>
                <div className="h-full p-6 rounded-xl bg-[#F7F8F5] border border-[#DCE4E2] space-y-2">
                  <h3 className="text-sm font-bold text-[#162226] flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-[#0D5C63] shrink-0 mt-0.5" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55666B] leading-relaxed pl-6">{faq.a}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
