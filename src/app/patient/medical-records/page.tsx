'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, Calendar, CheckCircle2, ShieldCheck, HeartPulse } from 'lucide-react';
import { INITIAL_DOCTORS } from '@/lib/mock-data';

export default function MedicalRecordsPage() {
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const records = [
    {
      id: 'REC-9821',
      title: 'Comprehensive Metabolic Panel (CMP) & Lipid Profile',
      doctor: INITIAL_DOCTORS[0].name,
      doctorAvatar: INITIAL_DOCTORS[0].avatar,
      date: 'Nov 20, 2026',
      specialty: 'Cardiology',
      type: 'Laboratory Panel',
      status: 'Finalized',
      notes: 'Cholesterol within target range on current Atorvastatin therapy. LDL 100 mg/dL, HDL 54 mg/dL. Fasting metabolic markers normal.',
    },
    {
      id: 'REC-9410',
      title: 'Cardiovascular Follow-Up SOAP Consultation Note',
      doctor: INITIAL_DOCTORS[0].name,
      doctorAvatar: INITIAL_DOCTORS[0].avatar,
      date: 'Aug 14, 2026',
      specialty: 'Cardiology',
      type: 'Clinical SOAP Note',
      status: 'Signed',
      notes: 'Stable resting blood pressure (118/76 mmHg). Adherence to Atorvastatin and Metoprolol ER verified. Repeat labs in 6 months.',
    },
    {
      id: 'REC-8902',
      title: 'Neurological Consultation Clinical Summary',
      doctor: INITIAL_DOCTORS[1].name,
      doctorAvatar: INITIAL_DOCTORS[1].avatar,
      date: 'Jun 03, 2026',
      specialty: 'Neurology',
      type: 'Clinical Evaluation',
      status: 'Finalized',
      notes: 'Cranial nerves II-XII intact. Tension headache symptoms resolved following sleep architecture optimization.',
    },
  ];

  const handleDownload = (title: string) => {
    setDownloadNotice(title);
    setTimeout(() => setDownloadNotice(null), 3000);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Editorial Header */}
      <div className="space-y-1">
        <span className="text-xs font-bold tracking-[0.14em] text-[#0D5C63] uppercase">
          Longitudinal Health History
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#162226]">
          Medical Records & Lab Panels
        </h1>
        <p className="text-xs sm:text-sm text-[#55666B]">
          View and download your digital physician SOAP notes, diagnostic lab summaries, and hospital visits.
        </p>
      </div>

      {downloadNotice && (
        <div className="p-4 bg-[#E4F3EF] border border-[#CBE4DD] rounded-xl flex items-center gap-3 text-xs text-[#0D5C63] font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#1F7A63]" />
          <span>Generating and downloading encrypted PDF: {downloadNotice}...</span>
        </div>
      )}

      {/* Vitals Summary Ribbon */}
      <div className="bg-white border border-[#DCE4E2] p-6 rounded-xl grid grid-cols-2 sm:grid-cols-4 gap-6">
        <div>
          <span className="text-xs font-semibold text-[#55666B]">Blood Pressure</span>
          <p className="text-2xl font-extrabold text-[#162226] mt-1 tabular-nums">118/76</p>
          <span className="text-[11px] text-[#1F7A63] font-bold">Optimal Target</span>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#55666B]">Resting Heart Rate</span>
          <p className="text-2xl font-extrabold text-[#162226] mt-1 tabular-nums">68 bpm</p>
          <span className="text-[11px] text-[#0D5C63] font-bold">Normal Sinus</span>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#55666B]">Oxygen Saturation</span>
          <p className="text-2xl font-extrabold text-[#162226] mt-1 tabular-nums">99%</p>
          <span className="text-[11px] text-[#55666B]">Room Air</span>
        </div>
        <div>
          <span className="text-xs font-semibold text-[#55666B]">Total Cholesterol</span>
          <p className="text-2xl font-extrabold text-[#162226] mt-1 tabular-nums">182 mg/dL</p>
          <span className="text-[11px] text-[#1F7A63] font-bold">Well Controlled</span>
        </div>
      </div>

      {/* Records List */}
      <div className="space-y-4">
        {records.map((rec) => (
          <div
            key={rec.id}
            className="bg-white border border-[#DCE4E2] p-7 rounded-xl space-y-4 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={rec.doctorAvatar}
                  alt={rec.doctor}
                  className="w-12 h-14 rounded-lg object-cover object-top shrink-0 bg-[#EFF3F1]"
                />
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0D5C63] bg-[#E4F3EF] px-3 py-0.5 rounded-md">
                      {rec.type}
                    </span>
                    <Badge variant="success">Finalized & Signed</Badge>
                  </div>
                  <h3 className="text-base font-bold text-[#162226] pt-1">{rec.title}</h3>
                  <p className="text-xs text-[#55666B]">
                    Physician: {rec.doctor} · Recorded on {rec.date}
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={() => handleDownload(rec.title)}
                className="h-10 px-5 rounded-lg text-xs font-bold text-[#0D5C63] hover:bg-[#E4F3EF] shrink-0 cursor-pointer"
              >
                <Download className="w-4 h-4 mr-2" /> Download PDF
              </Button>
            </div>

            <p className="text-xs text-[#55666B] bg-[#F7F8F5] border border-[#DCE4E2] p-4 rounded-lg leading-relaxed">
              <strong className="text-[#162226]">Clinical Summary:</strong> {rec.notes}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
