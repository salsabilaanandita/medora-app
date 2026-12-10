'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CURRENT_PATIENT } from '@/lib/mock-data';
import {
  FileText,
  Save,
  CheckCircle2,
  Clock,
  User,
  ShieldCheck,
  Stethoscope,
  Pill,
  Send,
  AlertCircle,
} from 'lucide-react';

function ConsultationNotesContent() {
  const searchParams = useSearchParams();
  const patientIdParam = searchParams.get('patientId') || 'pat-1';

  const [selectedPatientId, setSelectedPatientId] = useState(patientIdParam);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [activeHistoryNote, setActiveHistoryNote] = useState(false);

  // SOAP State
  const [soap, setSoap] = useState({
    subjective:
      'Alexander Chen, a 38-year-old male, presents for his scheduled 3-month cardiovascular follow-up. He reports adhering 100% to his Atorvastatin 20mg and Metoprolol Succinate 25mg daily. No chest pain, palpitations, or lightheadedness upon exertion. Exercising 4 days/week.',
    objective:
      'Vitals: BP 118/76 mmHg right arm sitting. Heart rate: 68 bpm, regular rate and rhythm. O2 Sat: 99% on room air. Lungs: Clear to auscultation bilaterally. No peripheral pedal edema.',
    assessment:
      '1. Essential (Primary) Hypertension (ICD-10 I10) - Well controlled on current beta-blocker.\n2. Pure Hypercholesterolemia (ICD-10 E78.00) - Marked reduction in LDL-C (100 mg/dL).',
    plan:
      '1. Continue current medical therapy: Atorvastatin 20mg PO QHS, Metoprolol Succinate 25mg PO QAM.\n2. Order repeat Lipid Panel and Comprehensive Metabolic Panel in 6 months.\n3. Continue DASH diet guidelines and 150 min/wk aerobic exercise.',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#162226]">Clinical Consultation Documentation (SOAP)</h1>
          <p className="text-xs text-[#55666B] mt-1">
            Author and digitally countersign standard Subjective, Objective, Assessment, and Plan notes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/doctor/prescriptions">
            <Button variant="outline" className="text-xs font-semibold h-10 px-4 text-[#0D5C63]">
              <Pill className="w-4 h-4 mr-1.5" /> Jump to Rx Builder
            </Button>
          </Link>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 bg-[#E4F3EF] border border-[#CBE4DD] rounded-xl flex items-center justify-between text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
            <span>SOAP Note digitally signed and archived into Alexander Chen's medical records!</span>
          </div>
          <Link href="/patient/medical-records" className="underline font-bold">
            Verify in Patient Portal →
          </Link>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* SOAP Editor Form (Col 8) */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-xl border border-[#DCE4E2] space-y-6">
          {/* Patient Selector Strip */}
          <div className="p-4 rounded-xl bg-[#F7F8F5] border border-[#DCE4E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#E4F3EF] text-[#0D5C63] font-bold text-sm flex items-center justify-center">
                AC
              </div>
              <div>
                <p className="text-xs font-bold text-[#162226]">Alexander Chen (MRN #PAT-1)</p>
                <p className="text-[11px] text-[#55666B]">38 y/o Male · Primary Hypertension</p>
              </div>
            </div>

            <Badge variant="primary">Follow-Up Consultation · Today</Badge>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            {/* Subjective */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#162226] flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center text-[11px] font-extrabold">
                  S
                </span>
                Subjective (Patient Narrative & Chief Complaint)
              </label>
              <textarea
                rows={3}
                value={soap.subjective}
                onChange={(e) => setSoap({ ...soap, subjective: e.target.value })}
                className="w-full p-3.5 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs text-[#162226] leading-relaxed focus:ring-1 focus:ring-[#0D5C63] outline-none"
              />
            </div>

            {/* Objective */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#162226] flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center text-[11px] font-extrabold">
                  O
                </span>
                Objective (Vitals, Physical Exam & Lab Findings)
              </label>
              <textarea
                rows={3}
                value={soap.objective}
                onChange={(e) => setSoap({ ...soap, objective: e.target.value })}
                className="w-full p-3.5 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs text-[#162226] leading-relaxed focus:ring-1 focus:ring-[#0D5C63] outline-none"
              />
            </div>

            {/* Assessment */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#162226] flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center text-[11px] font-extrabold">
                  A
                </span>
                Assessment (Clinical Impression & ICD-10 Diagnoses)
              </label>
              <textarea
                rows={3}
                value={soap.assessment}
                onChange={(e) => setSoap({ ...soap, assessment: e.target.value })}
                className="w-full p-3.5 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs text-[#162226] leading-relaxed focus:ring-1 focus:ring-[#0D5C63] outline-none"
              />
            </div>

            {/* Plan */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#162226] flex items-center gap-2">
                <span className="w-5 h-5 rounded bg-[#E4F3EF] text-[#0D5C63] flex items-center justify-center text-[11px] font-extrabold">
                  P
                </span>
                Plan (Therapeutics, Orders, Referrals & Follow-Up)
              </label>
              <textarea
                rows={3}
                value={soap.plan}
                onChange={(e) => setSoap({ ...soap, plan: e.target.value })}
                className="w-full p-3.5 bg-[#F7F8F5] border border-[#DCE4E2] rounded-lg text-xs text-[#162226] leading-relaxed focus:ring-1 focus:ring-[#0D5C63] outline-none"
              />
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-[#DCE4E2] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#55666B]">
                <ShieldCheck className="w-4 h-4 text-[#1F7A63]" />
                <span>Signed as Dr. Sarah Mitchell, MD (NPI: #1948201948)</span>
              </div>

              <div className="flex items-center gap-3">
                <Button type="button" variant="outline" className="text-xs font-semibold h-10 px-4">
                  Save as Draft
                </Button>
                <Button type="submit" variant="primary" className="text-xs font-bold h-10 px-5">
                  <CheckCircle2 className="w-4 h-4 mr-1.5" /> Sign & Finalize Note
                </Button>
              </div>
            </div>
          </form>
        </div>

        {/* Sidebar History & Previous Notes (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-[#DCE4E2] space-y-4">
            <h3 className="text-sm font-bold text-[#162226]">Past Consultation History</h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#DCE4E2] space-y-1 text-xs">
                <div className="flex items-center justify-between font-bold text-[#162226]">
                  <span>Aug 14, 2026</span>
                  <Badge variant="success">Finalized</Badge>
                </div>
                <p className="text-[#55666B]">Dr. Sarah Mitchell · Cardiology</p>
                <p className="text-[#162226] font-medium pt-1">
                  “Cardiovascular review shows stable resting BP (118/76 mmHg) on Atorvastatin.”
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#F7F8F5] border border-[#DCE4E2] space-y-1 text-xs">
                <div className="flex items-center justify-between font-bold text-[#162226]">
                  <span>May 10, 2026</span>
                  <Badge variant="success">Finalized</Badge>
                </div>
                <p className="text-[#55666B]">Dr. Priya Patel · General Practice</p>
                <p className="text-[#162226] font-medium pt-1">
                  “Annual preventive wellness physical and seasonal respiratory evaluation.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DoctorConsultationNotesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-[#6B7C93]">Loading Consultation Notes...</div>}>
      <ConsultationNotesContent />
    </Suspense>
  );
}
