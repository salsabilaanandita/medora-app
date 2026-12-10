// MEDORA Centralized Mock Data & Client-Side Local Persistence
// Matches design.md entities: users, patients, doctors, specialties, appointments, medicalRecords, prescriptions, notifications, services, articles

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'patient' | 'doctor' | 'admin';
  avatar?: string;
  createdAt: string;
  status: 'active' | 'inactive';
}

export interface Specialty {
  id: string;
  name: string;
  description: string;
  icon: string;
  doctorCount: number;
  startingPrice: number;
}

export interface Doctor {
  id: string;
  userId: string;
  name: string;
  specialtyId: string;
  specialty: string;
  subspecialty?: string;
  hospital: string;
  experienceYears: number;
  consultationFee: number;
  telehealthFee: number;
  rating: number;
  reviewCount: number;
  avatar: string;
  bio: string;
  education: string[];
  certifications: string[];
  languages: string[];
  availableToday: boolean;
  nextAvailable: string;
  consultationTypes: ('video' | 'in-person')[];
  status: 'active' | 'on-leave' | 'pending';
}

export interface Patient {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodType: string;
  avatar: string;
  address: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  allergies: string[];
  chronicConditions: string[];
  insuranceProvider: string;
  insuranceId: string;
  status: 'active' | 'inactive';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAvatar?: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar?: string;
  specialtyId: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "09:30 AM"
  duration: number; // in minutes
  consultationType: 'video' | 'in-person';
  location: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  chiefComplaint: string;
  notes?: string;
  fee: number;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  appointmentId: string;
  issuedDate: string;
  status: 'active' | 'completed' | 'discontinued';
  pharmacy: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
    refillsLeft: number;
  }[];
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  appointmentId: string;
  visitDate: string;
  diagnosis: string;
  type: 'Clinical Consultation' | 'Lab Panel' | 'Diagnostic Imaging' | 'Specialist Assessment';
  summary: string;
  vitals: {
    bloodPressure: string;
    heartRate: number;
    temperature: number;
    oxygenSaturation: number;
    weightKg: number;
  };
  soapNotes?: {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  };
  attachments?: {
    name: string;
    size: string;
    type: string;
  }[];
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: 'appointment' | 'prescription' | 'record' | 'system';
  timestamp: string;
  isRead: boolean;
  actionUrl?: string;
}

export interface MedicalService {
  id: string;
  name: string;
  category: 'Specialist' | 'Preventive' | 'Diagnostic' | 'Therapy';
  description: string;
  icon: string;
  specialistsCount: number;
  startingPrice: number;
  features: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
    credentials: string;
  };
  category: string;
  readTime: string;
  publishedDate: string;
  image: string;
  featured?: boolean;
  tags: string[];
}

// ==========================================
// SEED DATA
// ==========================================

export const INITIAL_SPECIALTIES: Specialty[] = [
  { id: 'spec-1', name: 'Cardiology', description: 'Comprehensive heart & vascular diagnosis and treatment.', icon: 'HeartPulse', doctorCount: 14, startingPrice: 150 },
  { id: 'spec-2', name: 'Dermatology', description: 'Expert clinical skin care, pathology, and dermatological procedures.', icon: 'ScanFace', doctorCount: 12, startingPrice: 140 },
  { id: 'spec-3', name: 'Pediatrics', description: 'Compassionate pediatric healthcare from infancy through adolescence.', icon: 'Baby', doctorCount: 18, startingPrice: 120 },
  { id: 'spec-4', name: 'Neurology', description: 'Advanced clinical care for brain and nervous system conditions.', icon: 'Brain', doctorCount: 10, startingPrice: 175 },
  { id: 'spec-5', name: 'Orthopedics', description: 'Musculoskeletal diagnostics, sports medicine, and joint recovery.', icon: 'Bone', doctorCount: 11, startingPrice: 160 },
  { id: 'spec-6', name: 'Dentistry', description: 'Preventative, restorative, and aesthetic clinical dental medicine.', icon: 'Smile', doctorCount: 9, startingPrice: 110 },
  { id: 'spec-7', name: 'Mental Health', description: 'Evidence-based psychiatric care, therapy, and cognitive health.', icon: 'Brain', doctorCount: 10, startingPrice: 180 },
  { id: 'spec-8', name: 'General Practice', description: 'Primary preventive health, routine physicals, and chronic disease care.', icon: 'Stethoscope', doctorCount: 26, startingPrice: 95 },
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    userId: 'usr-doc-1',
    name: 'Dr. Sarah Mitchell, MD',
    specialtyId: 'spec-1',
    specialty: 'Cardiology',
    subspecialty: 'Interventional Cardiology & Preventive Lipids',
    hospital: 'St. Jude Heart Institute · Suite 402',
    experienceYears: 14,
    consultationFee: 160,
    telehealthFee: 130,
    rating: 4.9,
    reviewCount: 184,
    avatar: '/images/doctors/sarah-mitchell.jpg',
    bio: 'Board-certified cardiologist specializing in preventive cardiovascular wellness, hypertension management, and non-invasive coronary diagnostics with over 14 years of dedicated clinical practice.',
    education: ['MD, Johns Hopkins University School of Medicine', 'Fellowship, Cleveland Clinic Department of Cardiovascular Medicine'],
    certifications: ['American Board of Internal Medicine (Cardiovascular Disease)', 'National Board of Echocardiography Diplomate'],
    languages: ['English', 'Spanish'],
    availableToday: true,
    nextAvailable: 'Tomorrow, 10:00 AM',
    consultationTypes: ['video', 'in-person'],
    status: 'active',
  },
  {
    id: 'doc-2',
    userId: 'usr-doc-2',
    name: 'Dr. James Wilson, MD',
    specialtyId: 'spec-4',
    specialty: 'Neurology',
    subspecialty: 'Cognitive Disorders & Migraine Management',
    hospital: 'Metropolitan Neurological Center · Suite 310',
    experienceYears: 16,
    consultationFee: 180,
    telehealthFee: 150,
    rating: 4.85,
    reviewCount: 142,
    avatar: '/images/doctors/james-wilson.jpg',
    bio: 'Leading neurologist dedicated to comprehensive care for recurrent migraines, neuropathy, and neurodegenerative conditions with patient-centered treatment plans.',
    education: ['MD, Harvard Medical School', 'Residency, Massachusetts General Hospital Neurology'],
    certifications: ['American Board of Psychiatry and Neurology'],
    languages: ['English'],
    availableToday: false,
    nextAvailable: 'Thursday, 02:30 PM',
    consultationTypes: ['video', 'in-person'],
    status: 'active',
  },
  {
    id: 'doc-3',
    userId: 'usr-doc-3',
    name: 'Dr. Elena Rodriguez, MD',
    specialtyId: 'spec-3',
    specialty: 'Pediatrics',
    subspecialty: 'Developmental Pediatrics & Child Wellness',
    hospital: 'Childrens Wellness Pavilion · Floor 2',
    experienceYears: 11,
    consultationFee: 125,
    telehealthFee: 95,
    rating: 4.95,
    reviewCount: 220,
    avatar: '/images/doctors/elena-rodriguez.jpg',
    bio: 'Dedicated pediatrician focused on holistic child development, preventive immunizations, and empowering parents with clear, reassuring health guidance.',
    education: ['MD, Stanford University School of Medicine', 'Residency, Lucile Packard Children’s Hospital'],
    certifications: ['American Board of Pediatrics'],
    languages: ['English', 'Spanish', 'Portuguese'],
    availableToday: true,
    nextAvailable: 'Today, 03:00 PM',
    consultationTypes: ['video', 'in-person'],
    status: 'active',
  },
  {
    id: 'doc-4',
    userId: 'usr-doc-4',
    name: 'Dr. Michael Chang, MD',
    specialtyId: 'spec-2',
    specialty: 'Dermatology',
    subspecialty: 'Medical Dermatology & Laser Therapeutics',
    hospital: 'ClearView Skin & Laser Pavilion · Suite 501',
    experienceYears: 9,
    consultationFee: 145,
    telehealthFee: 115,
    rating: 4.88,
    reviewCount: 168,
    avatar: '/images/doctors/marcus-vance.jpg',
    bio: 'Specialist in complex acne, eczema, psoriasis management, and dermoscopic skin cancer surveillance with state-of-the-art non-invasive techniques.',
    education: ['MD, Columbia University Vagelos College of Physicians', 'Residency, NYP/Columbia Dermatology'],
    certifications: ['American Board of Dermatology'],
    languages: ['English', 'Mandarin'],
    availableToday: true,
    nextAvailable: 'Friday, 11:15 AM',
    consultationTypes: ['video', 'in-person'],
    status: 'active',
  },
  {
    id: 'doc-5',
    userId: 'usr-doc-5',
    name: 'Dr. Priya Patel, MD',
    specialtyId: 'spec-8',
    specialty: 'General Practice',
    subspecialty: 'Family Medicine & Preventive Metabolic Health',
    hospital: 'Medora Central Health Complex · Suite 104',
    experienceYears: 12,
    consultationFee: 100,
    telehealthFee: 80,
    rating: 4.92,
    reviewCount: 310,
    avatar: '/images/doctors/chloe-bennett.jpg',
    bio: 'Passionate primary care physician building trusted, lifelong patient relationships through thorough preventative physicals and personalized lifestyle care.',
    education: ['MD, University of Pennsylvania Perelman School of Medicine', 'Residency, Penn Family Medicine'],
    certifications: ['American Board of Family Medicine'],
    languages: ['English', 'Hindi', 'Gujarati'],
    availableToday: true,
    nextAvailable: 'Today, 04:30 PM',
    consultationTypes: ['video', 'in-person'],
    status: 'active',
  },
  {
    id: 'doc-6',
    userId: 'usr-doc-6',
    name: 'Dr. David Kim, MD',
    specialtyId: 'spec-5',
    specialty: 'Orthopedics',
    subspecialty: 'Sports Medicine & Joint Preservation',
    hospital: 'Apex Orthopedic & Sports Medicine Institute',
    experienceYears: 15,
    consultationFee: 170,
    telehealthFee: 140,
    rating: 4.87,
    reviewCount: 195,
    avatar: '/images/doctors/david-kim.jpg',
    bio: 'Board-certified orthopedic surgeon providing conservative non-operative and minimally invasive treatments for knee, shoulder, and spinal athletic injuries.',
    education: ['MD, Northwestern University Feinberg School of Medicine', 'Fellowship, Hospital for Special Surgery'],
    certifications: ['American Board of Orthopaedic Surgery'],
    languages: ['English', 'Korean'],
    availableToday: false,
    nextAvailable: 'Next Monday, 09:00 AM',
    consultationTypes: ['in-person'],
    status: 'active',
  },
  {
    id: 'doc-7',
    userId: 'usr-doc-7',
    name: 'Dr. Emily Watson, DDS',
    specialtyId: 'spec-6',
    specialty: 'Dentistry',
    subspecialty: 'Preventative & Restorative Dental Medicine',
    hospital: 'Medora Dental & Oral Health Pavilion',
    experienceYears: 10,
    consultationFee: 110,
    telehealthFee: 75,
    rating: 4.93,
    reviewCount: 156,
    avatar: '/images/doctors/maya-patel.jpg',
    bio: 'Compassionate oral healthcare specialist dedicated to gentle preventative cleanings, restorative dentistry, and patient comfort.',
    education: ['DDS, University of California San Francisco', 'Residency, UCSF General Dentistry'],
    certifications: ['American Dental Association (ADA)'],
    languages: ['English'],
    availableToday: true,
    nextAvailable: 'Wednesday, 01:00 PM',
    consultationTypes: ['in-person'],
    status: 'active',
  },
  {
    id: 'doc-8',
    userId: 'usr-doc-8',
    name: 'Dr. Marcus Thorne, MD',
    specialtyId: 'spec-7',
    specialty: 'Mental Health',
    subspecialty: 'Adult Psychiatry & Psychotherapy',
    hospital: 'Center for Behavioral Health & Resilience',
    experienceYears: 14,
    consultationFee: 180,
    telehealthFee: 150,
    rating: 4.96,
    reviewCount: 204,
    avatar: '/images/doctors/jonathan-reed.jpg',
    bio: 'Integrative psychiatrist combining psychotherapy and precise neurochemical management to foster long-term mental resilience.',
    education: ['MD, Yale School of Medicine', 'Residency, Yale New Haven Psychiatric Hospital'],
    certifications: ['American Board of Psychiatry and Neurology'],
    languages: ['English'],
    availableToday: true,
    nextAvailable: 'Today, 05:00 PM',
    consultationTypes: ['video', 'in-person'],
    status: 'active',
  },
];

export const CURRENT_PATIENT: Patient = {
  id: 'pat-1',
  userId: 'usr-pat-1',
  name: 'Alexander Chen',
  email: 'alexander.chen@medora-health.com',
  phone: '+1 (555) 382-9012',
  dateOfBirth: '1988-06-14',
  gender: 'Male',
  bloodType: 'A+',
  avatar: '/images/patients/alexander-chen.jpg',
  address: '742 Evergreen Terrace, Apt 4B, Springfield, OR 97477',
  emergencyContact: {
    name: 'Claire Chen',
    relationship: 'Spouse',
    phone: '+1 (555) 382-9019',
  },
  allergies: ['Penicillin (Moderate rash)', 'Latex (Mild contact dermatitis)'],
  chronicConditions: ['Primary Mild Hypertension (Controlled)', 'Hyperlipidemia'],
  insuranceProvider: 'Blue Cross Blue Shield Health Shield Gold PPO',
  insuranceId: 'BCBS-893201948',
  status: 'active',
};

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    patientAvatar: 'AC',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    doctorSpecialty: 'Cardiology',
    doctorAvatar: '/images/doctors/sarah-mitchell.jpg',
    specialtyId: 'spec-1',
    date: '2026-11-25',
    time: '10:00 AM',
    duration: 30,
    consultationType: 'in-person',
    location: 'St. Jude Heart Institute · Building A, Suite 402',
    status: 'upcoming',
    chiefComplaint: 'Quarterly cardiovascular review and lipid panel evaluation',
    notes: 'Please bring recent fasting lab report and home BP log.',
    fee: 160,
  },
  {
    id: 'apt-102',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    patientAvatar: 'AC',
    doctorId: 'doc-4',
    doctorName: 'Dr. Michael Chang, MD',
    doctorSpecialty: 'Dermatology',
    doctorAvatar: '/images/doctors/marcus-vance.jpg',
    specialtyId: 'spec-4',
    date: '2026-12-02',
    time: '02:15 PM',
    duration: 20,
    consultationType: 'video',
    location: 'Telehealth Video Room · Medora Encrypted Link',
    status: 'upcoming',
    chiefComplaint: 'Follow-up dermoscopy review for benign shoulder nevus',
    notes: 'High-res photo upload requested 24 hours prior.',
    fee: 115,
  },
  {
    id: 'apt-103',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    patientAvatar: 'AC',
    doctorId: 'doc-5',
    doctorName: 'Dr. Priya Patel, MD',
    doctorSpecialty: 'General Practice',
    doctorAvatar: '/images/doctors/maya-patel.jpg',
    specialtyId: 'spec-6',
    date: '2026-12-15',
    time: '09:00 AM',
    duration: 45,
    consultationType: 'in-person',
    location: 'Medora Central Health Complex · Suite 104',
    status: 'upcoming',
    chiefComplaint: 'Annual comprehensive preventive physical and wellness panel',
    fee: 100,
  },
  {
    id: 'apt-104',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    patientAvatar: 'AC',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    doctorSpecialty: 'Cardiology',
    doctorAvatar: '/images/doctors/sarah-mitchell.jpg',
    specialtyId: 'spec-1',
    date: '2026-08-14',
    time: '11:00 AM',
    duration: 30,
    consultationType: 'in-person',
    location: 'St. Jude Heart Institute · Building A, Suite 402',
    status: 'completed',
    chiefComplaint: 'Mild exertion fatigue during endurance training',
    notes: 'Normal sinus rhythm, echocardiogram within normal limits.',
    fee: 160,
  },
  {
    id: 'apt-105',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    patientAvatar: 'AC',
    doctorId: 'doc-2',
    doctorName: 'Dr. James Wilson, MD',
    doctorSpecialty: 'Neurology',
    doctorAvatar: '/images/doctors/james-wilson.jpg',
    specialtyId: 'spec-2',
    date: '2026-06-03',
    time: '03:30 PM',
    duration: 30,
    consultationType: 'video',
    location: 'Telehealth Video Room · Medora Encrypted Link',
    status: 'completed',
    chiefComplaint: 'Occasional tension-type headaches with screen fatigue',
    notes: 'Ergonomic modifications and sleep routine discussed.',
    fee: 150,
  },
];

export const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx-201',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    appointmentId: 'apt-101',
    issuedDate: '2026-08-14',
    status: 'active',
    pharmacy: 'Walgreens Pharmacy #4192 · 128 Main St, Springfield',
    medications: [
      {
        name: 'Atorvastatin Calcium',
        dosage: '20 mg',
        frequency: 'Once daily at bedtime',
        duration: '90 days',
        instructions: 'Take 1 tablet by mouth daily in the evening with water. Avoid large quantities of grapefruit juice.',
        refillsLeft: 3,
      },
      {
        name: 'Metoprolol Succinate ER',
        dosage: '25 mg',
        frequency: 'Once daily in the morning',
        duration: '90 days',
        instructions: 'Take with or immediately after breakfast. Do not crush or chew extended-release tablets.',
        refillsLeft: 2,
      },
    ],
  },
  {
    id: 'rx-202',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    doctorId: 'doc-5',
    doctorName: 'Dr. Priya Patel, MD',
    appointmentId: 'apt-103',
    issuedDate: '2026-05-10',
    status: 'completed',
    pharmacy: 'CVS Pharmacy · 880 Broadway, Springfield',
    medications: [
      {
        name: 'Amoxicillin Trihydrate',
        dosage: '500 mg',
        frequency: 'Every 8 hours',
        duration: '10 days',
        instructions: 'Complete entire 10-day course even if symptoms resolve earlier.',
        refillsLeft: 0,
      },
    ],
  },
];

export const INITIAL_MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: 'rec-301',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    doctorSpecialty: 'Cardiology',
    appointmentId: 'apt-104',
    visitDate: '2026-08-14',
    type: 'Clinical Consultation',
    diagnosis: 'I10 - Essential (Primary) Hypertension, controlled; E78.00 - Pure Hypercholesterolemia',
    summary: 'Cardiovascular check-in shows stable resting blood pressure (118/76 mmHg) on current regimen. Lipid profile demonstrates favorable LDL reduction.',
    vitals: {
      bloodPressure: '118/76 mmHg',
      heartRate: 68,
      temperature: 98.4,
      oxygenSaturation: 99,
      weightKg: 78.5,
    },
    soapNotes: {
      subjective: 'Patient reports feeling energetic with no chest discomfort, palpitations, or orthostatic dizziness. Adherence to daily Atorvastatin and Metoprolol is 100%.',
      objective: 'BP 118/76 mmHg right arm seated. RRR no murmurs. Lungs CTA bilaterally. Extremities warm with no peripheral edema.',
      assessment: 'Well-controlled primary hypertension and hypercholesterolemia with notable lifestyle progress.',
      plan: 'Continue Atorvastatin 20mg PO QHS and Metoprolol Succinate 25mg PO QAM. Repeat lipid panel and comprehensive metabolic profile in 3 months.',
    },
    attachments: [
      { name: 'Cardiology_Consultation_Summary_Aug2026.pdf', size: '1.4 MB', type: 'PDF' },
      { name: '12_Lead_EKG_Tracing.pdf', size: '840 KB', type: 'PDF' },
    ],
  },
  {
    id: 'rec-302',
    patientId: 'pat-1',
    patientName: 'Alexander Chen',
    doctorId: 'doc-1',
    doctorName: 'Dr. Sarah Mitchell, MD',
    doctorSpecialty: 'Cardiology',
    appointmentId: 'apt-104',
    visitDate: '2026-08-10',
    type: 'Lab Panel',
    diagnosis: 'Comprehensive Metabolic Panel (CMP) & Advanced Lipid Fractionation',
    summary: 'Total Cholesterol 182 mg/dL, HDL 54 mg/dL, Triglycerides 138 mg/dL, LDL-C 100 mg/dL. Renal and liver enzymes within normal parameters.',
    vitals: {
      bloodPressure: '120/78 mmHg',
      heartRate: 70,
      temperature: 98.6,
      oxygenSaturation: 98,
      weightKg: 79.0,
    },
    attachments: [
      { name: 'Quest_Diagnostics_Lipid_Panel_Official.pdf', size: '2.1 MB', type: 'PDF' },
    ],
  },
];

export const INITIAL_SERVICES: MedicalService[] = [
  {
    id: 'srv-1',
    name: 'Cardiology & Heart Health',
    category: 'Specialist',
    description: 'Expert prevention, diagnostic testing, and long-term management of cardiovascular conditions by board-certified cardiologists.',
    icon: 'HeartPulse',
    specialistsCount: 14,
    startingPrice: 150,
    features: ['Echocardiogram Reviews', 'Hypertension Control', 'Lipid Optimization', 'Arrhythmia Monitoring'],
  },
  {
    id: 'srv-2',
    name: 'Primary Care & Family Medicine',
    category: 'Preventive',
    description: 'Your continuous home for proactive wellness, routine annual physicals, chronic condition oversight, and preventive screenings.',
    icon: 'Stethoscope',
    specialistsCount: 26,
    startingPrice: 95,
    features: ['Annual Wellness Visits', 'Vaccination Schedules', 'Metabolic Screenings', 'Prescription Management'],
  },
  {
    id: 'srv-3',
    name: 'Neurology & Cognitive Health',
    category: 'Specialist',
    description: 'Advanced neurological evaluations for persistent migraines, nerve disorders, spinal conditions, and memory health.',
    icon: 'Brain',
    specialistsCount: 10,
    startingPrice: 175,
    features: ['Migraine Protocols', 'EEG & Nerve Studies', 'Neuropathy Care', 'Concussion Recovery'],
  },
  {
    id: 'srv-4',
    name: 'Dermatology & Skin Wellness',
    category: 'Specialist',
    description: 'Comprehensive dermatological examinations, targeted acne treatments, mole mapping, and surgical biopsies.',
    icon: 'ScanFace',
    specialistsCount: 12,
    startingPrice: 140,
    features: ['Full Body Skin Checks', 'Eczema & Psoriasis', 'Acne Solutions', 'Dermoscopic Analysis'],
  },
  {
    id: 'srv-5',
    name: 'Orthopedics & Sports Medicine',
    category: 'Specialist',
    description: 'Personalized restoration for joint pain, athletic injuries, tendonitis, arthritis, and surgical rehabilitation.',
    icon: 'Bone',
    specialistsCount: 11,
    startingPrice: 160,
    features: ['Joint Injections', 'Sports Injury Assessment', 'Post-Op Physical Therapy', 'Fracture Management'],
  },
  {
    id: 'srv-6',
    name: 'Pediatrics & Adolescent Care',
    category: 'Preventive',
    description: 'Warm, compassionate care designed specifically for infants, children, and teens with dedicated developmental tracking.',
    icon: 'Baby',
    specialistsCount: 18,
    startingPrice: 120,
    features: ['Well-Child Exams', 'Developmental Milestones', 'School Physicals', 'Acute Sick Care'],
  },
  {
    id: 'srv-7',
    name: 'Mental Health & Psychiatry',
    category: 'Therapy',
    description: 'Empathetic psychiatric evaluations, individualized therapy sessions, and medication management for emotional wellbeing.',
    icon: 'Smile',
    specialistsCount: 9,
    startingPrice: 180,
    features: ['Anxiety & Depression', 'Cognitive Behavioral Support', 'ADHD Evaluations', 'Stress Resiliency'],
  },
  {
    id: 'srv-8',
    name: 'Ophthalmology & Eye Health',
    category: 'Diagnostic',
    description: 'Specialized eye examinations, glaucoma monitoring, diabetic eye health assessments, and corrective vision care.',
    icon: 'Eye',
    specialistsCount: 8,
    startingPrice: 135,
    features: ['Comprehensive Retinal Exams', 'Glaucoma Surveillance', 'Dry Eye Therapy', 'Cataract Consults'],
  },
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'understanding-cardiovascular-health-guide',
    title: 'The Silent Signs of Cardiovascular Strain and How to Prevent Them',
    excerpt: 'Cardiovascular disease remains the leading global cause of mortality, yet up to 80% of events are preventable through proactive monitoring and evidence-based lifestyle intervention.',
    content: [
      'Cardiovascular disease is often described by cardiologists as a silent process because early arterial changes develop quietly over decades without overt discomfort.',
      'Modern cardiology emphasizes early lipid fraction tracking (such as ApoB and LDL particle density) alongside continuous ambulatory blood pressure surveillance.',
      'Consistent physical activity — combining 150 minutes of zone-2 aerobic work with twice-weekly resistance training — stimulates nitric oxide production, keeping arterial walls elastic and compliant.',
      'Regular dialogue with your primary physician or cardiologist ensures subtle shifts in metabolic markers are corrected long before significant vascular risk emerges.',
    ],
    author: {
      name: 'Dr. Sarah Mitchell, MD',
      role: 'Chief of Preventive Cardiology',
      avatar: '/images/doctors/sarah-mitchell.jpg',
      credentials: 'Johns Hopkins Medicine · FACC',
    },
    category: 'Heart Health',
    readTime: '6 min read',
    publishedDate: 'Nov 18, 2026',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
    featured: true,
    tags: ['Cardiology', 'Prevention', 'Blood Pressure', 'Wellness'],
  },
  {
    id: 'art-2',
    slug: 'sleep-hygiene-and-neuroplasticity',
    title: 'Optimizing Sleep Architecture for Long-Term Cognitive Longevity',
    excerpt: 'During deep slow-wave sleep, the glymphatic system flushes metabolic waste proteins from neural pathways. Learn how sleep hygiene directly protects your memory.',
    content: [
      'Sleep is not a passive resting state but a highly active neurological maintenance cycle critical for memory consolidation and cellular repair.',
      'The glymphatic system operates up to 60% more actively during deep NREM sleep, clearing amyloid plaques and metabolic byproducts that accumulate through waking hours.',
      'Establishing a consistent sleep-wake circadian rhythm, limiting blue light exposure 90 minutes before bed, and sleeping in a cool room (65-68°F) optimize this restorative process.',
    ],
    author: {
      name: 'Dr. James Wilson, MD',
      role: 'Senior Neurologist',
      avatar: '/images/doctors/james-wilson.jpg',
      credentials: 'Harvard Medical School · FAAN',
    },
    category: 'Neurology',
    readTime: '5 min read',
    publishedDate: 'Nov 12, 2026',
    image: 'https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&q=80&w=800',
    tags: ['Sleep', 'Brain Health', 'Neurology'],
  },
  {
    id: 'art-3',
    slug: 'modern-pediatric-nutrition-essentials',
    title: 'Building Resilient Immune Foundations in Early Childhood',
    excerpt: 'From diverse gut microbiomes to seasonal respiratory defenses, practical pediatric nutritional guidance for nurturing thriving children.',
    content: [
      'Over 70% of the body’s adaptive immune tissue resides along the gastrointestinal tract, highlighting nutrition’s pivotal role in pediatric health.',
      'Introducing diverse colorful whole foods, prebiotic fibers, and adequate fermented sources builds a robust and versatile gut flora during foundational developmental years.',
      'Empowering children to develop positive, intuitive relationships with fresh food pays lifelong dividends in metabolic health and vitality.',
    ],
    author: {
      name: 'Dr. Elena Rodriguez, MD',
      role: 'Director of Pediatric Wellness',
      avatar: '/images/doctors/elena-rodriguez.jpg',
      credentials: 'Stanford Children’s Health · FAAP',
    },
    category: 'Pediatrics',
    readTime: '4 min read',
    publishedDate: 'Nov 05, 2026',
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800',
    tags: ['Pediatrics', 'Immunity', 'Nutrition'],
  },
  {
    id: 'art-4',
    slug: 'skin-barrier-hydration-science',
    title: 'The Science of the Epidermal Barrier: Repairing Dry Winter Skin',
    excerpt: 'Why ceramides, hyaluronic acid, and fatty acids form an impenetrable lipid matrix that seals hydration and resists environmental irritants.',
    content: [
      'The stratum corneum acts like a brick-and-mortar wall where corneocyte cells are held together by a rich lipid matrix of ceramides, cholesterol, and free fatty acids.',
      'Cold dry air and indoor heating disrupt this matrix, creating micro-fissures that allow moisture to escape and environmental allergens to penetrate.',
      'Layering humectants onto damp skin followed by an occlusive lipid cream restores barrier integrity and prevents trans-epidermal water loss.',
    ],
    author: {
      name: 'Dr. Michael Chang, MD',
      role: 'Clinical Dermatologist',
      avatar: '/images/doctors/marcus-vance.jpg',
      credentials: 'Columbia University · FAAD',
    },
    category: 'Dermatology',
    readTime: '4 min read',
    publishedDate: 'Oct 28, 2026',
    image: 'https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&q=80&w=800',
    tags: ['Skincare', 'Dermatology', 'Health Tips'],
  },
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    userId: 'usr-pat-1',
    title: 'Appointment Confirmed',
    description: 'Your cardiology consultation with Dr. Sarah Mitchell is confirmed for tomorrow at 10:00 AM.',
    category: 'appointment',
    timestamp: '2 hours ago',
    isRead: false,
    actionUrl: '/patient/appointments',
  },
  {
    id: 'notif-2',
    userId: 'usr-pat-1',
    title: 'Lab Results Ready',
    description: 'Your Comprehensive Metabolic Panel and Lipid Profile from Quest Diagnostics are now available in your records.',
    category: 'record',
    timestamp: 'Yesterday at 4:15 PM',
    isRead: false,
    actionUrl: '/patient/medical-records',
  },
  {
    id: 'notif-3',
    userId: 'usr-pat-1',
    title: 'Prescription Refill Approved',
    description: 'Atorvastatin 20mg (90-day supply) has been transmitted to Walgreens Pharmacy #4192 for pickup.',
    category: 'prescription',
    timestamp: '2 days ago',
    isRead: true,
    actionUrl: '/patient/prescriptions',
  },
  {
    id: 'notif-4',
    userId: 'usr-pat-1',
    title: 'Annual Preventive Reminder',
    description: 'Time to schedule your yearly wellness exam with Dr. Priya Patel to maintain comprehensive coverage.',
    category: 'system',
    timestamp: '4 days ago',
    isRead: true,
    actionUrl: '/patient/book-appointment',
  },
];

// ==========================================
// CLIENT STORE & LOCALSTORAGE HELPERS
// ==========================================

const isBrowser = typeof window !== 'undefined';

export function getStoredAppointments(): Appointment[] {
  if (!isBrowser) return INITIAL_APPOINTMENTS;
  try {
    const raw = localStorage.getItem('medora_appointments');
    if (!raw) {
      localStorage.setItem('medora_appointments', JSON.stringify(INITIAL_APPOINTMENTS));
      return INITIAL_APPOINTMENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_APPOINTMENTS;
  }
}

export function saveAppointment(apt: Appointment): Appointment[] {
  const current = getStoredAppointments();
  const existingIdx = current.findIndex(a => a.id === apt.id);
  let updated: Appointment[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = apt;
  } else {
    updated = [apt, ...current];
  }
  if (isBrowser) {
    localStorage.setItem('medora_appointments', JSON.stringify(updated));
  }
  return updated;
}

export function cancelAppointment(id: string): Appointment[] {
  const current = getStoredAppointments();
  const updated = current.map(a => (a.id === id ? { ...a, status: 'cancelled' as const } : a));
  if (isBrowser) {
    localStorage.setItem('medora_appointments', JSON.stringify(updated));
  }
  return updated;
}

export function getStoredDoctors(): Doctor[] {
  if (!isBrowser) return INITIAL_DOCTORS;
  try {
    const raw = localStorage.getItem('medora_doctors');
    if (!raw) {
      localStorage.setItem('medora_doctors', JSON.stringify(INITIAL_DOCTORS));
      return INITIAL_DOCTORS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_DOCTORS;
  }
}

export function saveDoctor(doc: Doctor): Doctor[] {
  const current = getStoredDoctors();
  const idx = current.findIndex(d => d.id === doc.id);
  let updated: Doctor[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = doc;
  } else {
    updated = [doc, ...current];
  }
  if (isBrowser) {
    localStorage.setItem('medora_doctors', JSON.stringify(updated));
  }
  return updated;
}

export function deleteDoctor(id: string): Doctor[] {
  const current = getStoredDoctors();
  const updated = current.filter(d => d.id !== id);
  if (isBrowser) {
    localStorage.setItem('medora_doctors', JSON.stringify(updated));
  }
  return updated;
}

export function getStoredPrescriptions(): Prescription[] {
  if (!isBrowser) return INITIAL_PRESCRIPTIONS;
  try {
    const raw = localStorage.getItem('medora_prescriptions');
    if (!raw) {
      localStorage.setItem('medora_prescriptions', JSON.stringify(INITIAL_PRESCRIPTIONS));
      return INITIAL_PRESCRIPTIONS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_PRESCRIPTIONS;
  }
}

export function savePrescription(rx: Prescription): Prescription[] {
  const current = getStoredPrescriptions();
  const idx = current.findIndex(p => p.id === rx.id);
  let updated: Prescription[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = rx;
  } else {
    updated = [rx, ...current];
  }
  if (isBrowser) {
    localStorage.setItem('medora_prescriptions', JSON.stringify(updated));
  }
  return updated;
}
