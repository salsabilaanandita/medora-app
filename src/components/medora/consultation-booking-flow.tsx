'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Check,
  MapPin,
  Video,
  CheckCircle2,
  HeartPulse,
  Stethoscope,
  Brain,
  Baby,
  ScanFace,
  Bone,
  Smile,
  Eye,
  ArrowRight,
  ArrowLeft,
  Star,
} from 'lucide-react';
import {
  INITIAL_DOCTORS,
  INITIAL_SPECIALTIES,
  CURRENT_PATIENT,
  saveAppointment,
} from '@/lib/mock-data';

interface ConsultationBookingFlowProps {
  initialDoctorId?: string;
  initialSpecialty?: string;
  initialMode?: 'in-person' | 'video';
}

const DATES = ['Nov 28, 2026', 'Nov 29, 2026', 'Nov 30, 2026', 'Dec 02, 2026'];
const TIMES = ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '04:30 PM'];

function SpecialtyIcon({ name, active }: { name: string; active: boolean }) {
  const cls = `w-5 h-5 ${active ? 'text-[#0D5C63]' : 'text-[#55666B]'}`;
  switch (name) {
    case 'HeartPulse':
      return <HeartPulse className={cls} strokeWidth={1.5} />;
    case 'Stethoscope':
      return <Stethoscope className={cls} strokeWidth={1.5} />;
    case 'Brain':
      return <Brain className={cls} strokeWidth={1.5} />;
    case 'Baby':
      return <Baby className={cls} strokeWidth={1.5} />;
    case 'ScanFace':
      return <ScanFace className={cls} strokeWidth={1.5} />;
    case 'Bone':
      return <Bone className={cls} strokeWidth={1.5} />;
    case 'Smile':
      return <Smile className={cls} strokeWidth={1.5} />;
    case 'Eye':
      return <Eye className={cls} strokeWidth={1.5} />;
    default:
      return <Stethoscope className={cls} strokeWidth={1.5} />;
  }
}

export function ConsultationBookingFlow({
  initialDoctorId,
  initialSpecialty,
  initialMode,
}: ConsultationBookingFlowProps) {
  const router = useRouter();
  const presetDoctor = useMemo(
    () => INITIAL_DOCTORS.find((d) => d.id === initialDoctorId),
    [initialDoctorId]
  );

  const [step, setStep] = useState(presetDoctor ? 3 : 1);
  const [selectedSpecialty, setSelectedSpecialty] = useState(
    presetDoctor?.specialty || initialSpecialty || INITIAL_SPECIALTIES[0].name
  );
  const [selectedDoctor, setSelectedDoctor] = useState(presetDoctor || INITIAL_DOCTORS[0]);
  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedTime, setSelectedTime] = useState(TIMES[1]);
  const [consultType, setConsultType] = useState<'in-person' | 'video'>(
    initialMode || 'in-person'
  );
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [booked, setBooked] = useState(false);

  const matchingDoctors = useMemo(() => {
    const filtered = INITIAL_DOCTORS.filter(
      (d) => d.specialty.toLowerCase() === selectedSpecialty.toLowerCase()
    );
    return filtered.length > 0 ? filtered : INITIAL_DOCTORS.slice(0, 4);
  }, [selectedSpecialty]);

  const activeFee =
    consultType === 'video' ? selectedDoctor.telehealthFee : selectedDoctor.consultationFee;

  const handleConfirm = () => {
    saveAppointment({
      id: `apt-${Date.now()}`,
      patientId: CURRENT_PATIENT.id,
      patientName: CURRENT_PATIENT.name,
      patientAvatar: 'AC',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialty: selectedDoctor.specialty,
      doctorAvatar: selectedDoctor.avatar,
      specialtyId: selectedDoctor.specialtyId,
      date: selectedDate,
      time: selectedTime,
      duration: 30,
      consultationType: consultType,
      location:
        consultType === 'video'
          ? 'Telehealth Video Room · Medora Encrypted Link'
          : selectedDoctor.hospital,
      status: 'upcoming',
      chiefComplaint:
        chiefComplaint.trim() || `${selectedDoctor.specialty} consultation with ${selectedDoctor.name}`,
      fee: activeFee,
    });
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="bg-white border border-[#DCE4E2] rounded-xl p-8 sm:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <span className="w-12 h-12 rounded-xl bg-[#D8EFE8] text-[#1F7A63] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </span>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1F7A63]">
              Consultation Confirmed
            </p>
            <h3 className="text-2xl font-bold text-[#162226]">
              Your appointment with {selectedDoctor.name} is scheduled.
            </h3>
            <p className="text-sm text-[#55666B]">
              {selectedDate} at {selectedTime} ·{' '}
              {consultType === 'video' ? 'Encrypted Telehealth HD' : selectedDoctor.hospital}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            onClick={() => router.push('/patient/appointments')}
            className="h-11 px-5 bg-[#0D5C63] hover:bg-[#093B40] text-white"
          >
            View in My Appointments <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setBooked(false);
              setStep(1);
            }}
            className="h-11 px-5"
          >
            Schedule Another Visit
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stepper Ribbon */}
      <div className="bg-white border border-[#DCE4E2] rounded-xl p-4 flex items-center justify-between gap-2 overflow-x-auto">
        {[
          { num: 1, label: 'Specialty' },
          { num: 2, label: 'Doctor' },
          { num: 3, label: 'Date & Format' },
          { num: 4, label: 'Confirmation' },
        ].map((s, idx) => (
          <div key={s.num} className="flex items-center gap-2.5 shrink-0">
            <span
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                step > s.num
                  ? 'bg-[#1F7A63] text-white'
                  : step === s.num
                  ? 'bg-[#0D5C63] text-white'
                  : 'bg-[#F7F8F5] text-[#55666B] border border-[#DCE4E2]'
              }`}
            >
              {step > s.num ? <Check className="w-4 h-4 stroke-[2]" /> : s.num}
            </span>
            <span
              className={`text-xs font-semibold ${
                step === s.num ? 'text-[#162226]' : 'text-[#55666B]'
              }`}
            >
              {s.label}
            </span>
            {idx < 3 && <div className="w-6 sm:w-12 h-px bg-[#DCE4E2] mx-1 hidden sm:block" />}
          </div>
        ))}
      </div>

      {/* Step 1: Select Specialty */}
      {step === 1 && (
        <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-[#162226]">1. Select Clinical Specialty</h2>
            <p className="text-sm text-[#55666B] mt-1">
              Choose the medical department aligned with your care needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {INITIAL_SPECIALTIES.map((item) => {
              const isSelected = selectedSpecialty.toLowerCase() === item.name.toLowerCase();
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setSelectedSpecialty(item.name)}
                  className={`p-4 rounded-xl text-left transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#E4F3EF] border-[#0D5C63] ring-1 ring-[#0D5C63]'
                      : 'bg-[#F7F8F5] border-[#DCE4E2] hover:bg-white'
                  }`}
                >
                  <div className="mb-3">
                    <SpecialtyIcon name={item.icon} active={isSelected} />
                  </div>
                  <p className="text-sm font-semibold text-[#162226]">{item.name}</p>
                  <p className="text-xs text-[#55666B] mt-0.5 tabular-nums">
                    {item.doctorCount} doctors · From ${item.startingPrice}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={() => setStep(2)} className="h-11 px-6">
              Next: Choose Physician <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Select Doctor */}
      {step === 2 && (
        <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#162226]">2. Select Medical Specialist</h2>
              <p className="text-sm text-[#55666B] mt-0.5">
                Physicians available in {selectedSpecialty}
              </p>
            </div>
            <Button variant="ghost" onClick={() => setStep(1)} className="text-xs">
              <ArrowLeft className="w-4 h-4 mr-1" /> Change Specialty
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchingDoctors.map((doc) => {
              const isSelected = selectedDoctor.id === doc.id;
              return (
                <button
                  type="button"
                  key={doc.id}
                  onClick={() => setSelectedDoctor(doc)}
                  className={`p-5 rounded-xl text-left transition-all flex gap-4 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#E4F3EF] border-[#0D5C63] ring-1 ring-[#0D5C63]'
                      : 'bg-[#F7F8F5] border-[#DCE4E2] hover:bg-white'
                  }`}
                >
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                    }}
                    className="w-16 h-20 rounded-lg object-cover object-top shrink-0 bg-white"
                  />
                  <div className="space-y-1 min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D5C63]">
                      {doc.specialty}
                    </span>
                    <h3 className="text-sm font-bold text-[#162226] truncate">{doc.name}</h3>
                    <p className="text-xs text-[#55666B] truncate">{doc.hospital}</p>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#162226] pt-1 tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#C98A2C] text-[#C98A2C]" />
                      <span>{doc.rating}</span>
                      <span className="text-[#55666B] font-normal">
                        · ${doc.consultationFee} clinic / ${doc.telehealthFee} video
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-between pt-2">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)} className="h-11 px-6">
              Next: Date & Format <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Date, Time & Format */}
      {step === 3 && (
        <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-[#162226]">3. Select Date, Time & Format</h2>
              <p className="text-sm text-[#55666B] mt-0.5">
                Scheduling with <strong className="text-[#162226]">{selectedDoctor.name}</strong>
              </p>
            </div>
            <Button variant="ghost" onClick={() => setStep(2)} className="text-xs">
              <ArrowLeft className="w-4 h-4 mr-1" /> Change Doctor
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#162226] uppercase tracking-wider">
              Consultation Mode
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <button
                type="button"
                onClick={() => setConsultType('in-person')}
                className={`p-4 rounded-xl flex items-center gap-3 transition-colors cursor-pointer border ${
                  consultType === 'in-person'
                    ? 'bg-[#E4F3EF] text-[#0D5C63] border-[#0D5C63] ring-1 ring-[#0D5C63]'
                    : 'bg-[#F7F8F5] text-[#55666B] border-[#DCE4E2]'
                }`}
              >
                <MapPin className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#162226]">
                    In-Clinic Visit · ${selectedDoctor.consultationFee}
                  </p>
                  <p className="text-xs text-[#55666B]">{selectedDoctor.hospital.split('·')[0]}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setConsultType('video')}
                className={`p-4 rounded-xl flex items-center gap-3 transition-colors cursor-pointer border ${
                  consultType === 'video'
                    ? 'bg-[#E4F3EF] text-[#0D5C63] border-[#0D5C63] ring-1 ring-[#0D5C63]'
                    : 'bg-[#F7F8F5] text-[#55666B] border-[#DCE4E2]'
                }`}
              >
                <Video className="w-5 h-5 shrink-0" />
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#162226]">
                    Telehealth HD · ${selectedDoctor.telehealthFee}
                  </p>
                  <p className="text-xs text-[#55666B]">256-bit Encrypted Video</p>
                </div>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#162226] uppercase tracking-wider">
                Preferred Date
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {DATES.map((d) => (
                  <button
                    type="button"
                    key={d}
                    onClick={() => setSelectedDate(d)}
                    className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                      selectedDate === d
                        ? 'bg-[#0D5C63] text-white border-[#0D5C63]'
                        : 'bg-[#F7F8F5] text-[#162226] border-[#DCE4E2] hover:bg-[#E4F3EF]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#162226] uppercase tracking-wider">
                Available Time Slots
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TIMES.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`min-h-[44px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer border tabular-nums ${
                      selectedTime === t
                        ? 'bg-[#0D5C63] text-white border-[#0D5C63]'
                        : 'bg-[#F7F8F5] text-[#162226] border-[#DCE4E2] hover:bg-[#E4F3EF]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="visit-reason" className="text-xs font-semibold text-[#162226] uppercase tracking-wider">
              Reason for Visit (Optional)
            </label>
            <textarea
              id="visit-reason"
              rows={2}
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              placeholder="Briefly share primary symptoms or questions for your physician..."
              className="w-full p-3.5 rounded-lg bg-[#F7F8F5] border border-[#DCE4E2] text-sm text-[#162226] placeholder:text-[#55666B] focus:outline-none focus:border-[#0D5C63]"
            />
          </div>

          <div className="flex justify-between pt-2">
            <Button variant="ghost" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button onClick={() => setStep(4)} className="h-11 px-6">
              Review Reservation <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && (
        <div className="bg-white border border-[#DCE4E2] rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-[#162226]">4. Reservation Confirmation</h2>
            <p className="text-sm text-[#55666B] mt-0.5">
              Review your clinical consultation summary before confirming.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-[#F7F8F5] border border-[#DCE4E2] space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={selectedDoctor.avatar}
                alt={selectedDoctor.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/doctors/sarah-mitchell.jpg';
                }}
                className="w-16 h-20 rounded-lg object-cover object-top shrink-0 bg-white"
              />
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0D5C63]">
                  {selectedDoctor.specialty}
                </span>
                <h3 className="text-base font-bold text-[#162226]">{selectedDoctor.name}</h3>
                <p className="text-xs text-[#55666B]">{selectedDoctor.hospital}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#DCE4E2] text-xs">
              <div>
                <span className="text-[#55666B]">Date & Time</span>
                <p className="font-semibold text-[#162226] text-sm mt-0.5">
                  {selectedDate} at {selectedTime}
                </p>
              </div>
              <div>
                <span className="text-[#55666B]">Format</span>
                <p className="font-semibold text-[#162226] text-sm mt-0.5">
                  {consultType === 'in-person' ? 'In-Clinic Visit' : 'Encrypted Telehealth HD'}
                </p>
              </div>
              <div>
                <span className="text-[#55666B]">Consultation Fee</span>
                <p className="font-bold text-[#0D5C63] text-sm mt-0.5 tabular-nums">${activeFee}.00 USD</p>
              </div>
              <div>
                <span className="text-[#55666B]">Patient Account</span>
                <p className="font-semibold text-[#162226] text-sm mt-0.5">
                  {CURRENT_PATIENT.name} (Verified)
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button variant="ghost" onClick={() => setStep(3)}>
              Back
            </Button>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-xs font-semibold text-[#0D5C63] hover:underline">
                Switch Patient Account
              </Link>
              <Button
                onClick={handleConfirm}
                className="h-12 px-7 bg-[#1F7A63] hover:bg-[#175D4B] text-white text-sm font-semibold"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" /> Confirm Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
