export type UserRole = 'patient' | 'doctor' | 'admin';
export type PatientGender = 'female' | 'male' | 'other';

export interface PatientProfile {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: PatientGender | '';
  bloodType: string;
  address: string;
  insuranceProvider: string;
  insuranceId: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  patientProfile?: PatientProfile;
}

export interface PatientRegistration {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  dateOfBirth: string;
  gender: PatientGender | '';
}

interface DemoAccount extends AuthUser {
  password: string;
}

interface PatientCredential {
  id: string;
  emailHash: string;
  passwordSalt: string;
  passwordHash: string;
  role: 'patient';
  patientProfile?: PatientProfile;
}

interface DoctorCredential {
  id: string;
  name: string;
  email?: string;
  emailHash: string;
  passwordSalt: string;
  passwordHash: string;
  role: 'doctor';
}

interface DemoSession {
  id: string;
  role: UserRole;
}

const SESSION_KEY = 'medora.demo.session';
const PATIENTS_KEY = 'medora.demo.patient-credentials';
const DOCTORS_KEY = 'medora.demo.doctor-credentials';
const SUSPENDED_ACCOUNTS_KEY = 'medora.demo.suspended-accounts';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    id: 'demo-admin',
    name: 'MEDORA Administrator',
    email: 'admin@medora.demo',
    password: 'MedoraAdmin123!',
    role: 'admin',
  },
];

export function dashboardForRole(role: UserRole): string {
  return `/${role}/dashboard`;
}

function isUserRole(value: unknown): value is UserRole {
  return value === 'patient' || value === 'doctor' || value === 'admin';
}

function publicDemoUser(account: DemoAccount): AuthUser {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
  };
}

function isPatientProfile(value: unknown): value is PatientProfile {
  if (typeof value !== 'object' || value === null) return false;
  return (
    'name' in value &&
    typeof value.name === 'string' &&
    'email' in value &&
    typeof value.email === 'string' &&
    'phone' in value &&
    typeof value.phone === 'string' &&
    'dateOfBirth' in value &&
    typeof value.dateOfBirth === 'string' &&
    'gender' in value &&
    (value.gender === 'female' || value.gender === 'male' || value.gender === 'other' || value.gender === '') &&
    'bloodType' in value &&
    typeof value.bloodType === 'string' &&
    'address' in value &&
    typeof value.address === 'string' &&
    'insuranceProvider' in value &&
    typeof value.insuranceProvider === 'string' &&
    'insuranceId' in value &&
    typeof value.insuranceId === 'string'
  );
}

function readPatientCredentials(): PatientCredential[] {
  const stored = localStorage.getItem(PATIENTS_KEY);
  if (!stored) return [];

  const credentials: unknown = JSON.parse(stored);
  if (
    !Array.isArray(credentials) ||
    !credentials.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        typeof item.id === 'string' &&
        'emailHash' in item &&
        typeof item.emailHash === 'string' &&
        'passwordSalt' in item &&
        typeof item.passwordSalt === 'string' &&
        'passwordHash' in item &&
        typeof item.passwordHash === 'string' &&
        (!('role' in item) || item.role === 'patient') &&
        (!('patientProfile' in item) || isPatientProfile(item.patientProfile)),
    )
  ) {
    throw new Error('Demo patient account data is invalid. Clear this site’s local storage and try again.');
  }
  return credentials.map((item) => ({ ...item, role: 'patient' as const }));
}

function persistPatientCredentials(credentials: PatientCredential[]) {
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(credentials));
}

function readDoctorCredentials(): DoctorCredential[] {
  const stored = localStorage.getItem(DOCTORS_KEY);
  if (!stored) return [];

  const credentials: unknown = JSON.parse(stored);
  if (
    !Array.isArray(credentials) ||
    !credentials.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        typeof item.id === 'string' &&
        'name' in item &&
        typeof item.name === 'string' &&
        'emailHash' in item &&
        typeof item.emailHash === 'string' &&
        'passwordSalt' in item &&
        typeof item.passwordSalt === 'string' &&
        'passwordHash' in item &&
        typeof item.passwordHash === 'string' &&
        'role' in item &&
        item.role === 'doctor',
    )
  ) {
    throw new Error('Demo doctor account data is invalid. Clear this site’s local storage and try again.');
  }
  return credentials;
}

function persistDoctorCredentials(credentials: DoctorCredential[]) {
  localStorage.setItem(DOCTORS_KEY, JSON.stringify(credentials));
}

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function digest(value: string): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Secure browser hashing is unavailable. Use a current browser over HTTPS or localhost.');
  }
  return toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
}

async function passwordDigest(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const saltBytes = Uint8Array.from(salt.match(/.{2}/g) ?? [], (byte) => Number.parseInt(byte, 16));
  const derived = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBytes, iterations: 100_000, hash: 'SHA-256' },
    key,
    256,
  );
  return toHex(derived);
}

function randomSalt(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function readSuspendedAccounts(): string[] {
  const stored = localStorage.getItem(SUSPENDED_ACCOUNTS_KEY);
  if (!stored) return [];

  const accounts: unknown = JSON.parse(stored);
  if (!Array.isArray(accounts) || !accounts.every((id) => typeof id === 'string')) {
    throw new Error('Demo account status data is invalid. Clear this site’s local storage and try again.');
  }
  return accounts;
}

export function isAccountSuspended(id: string): boolean {
  return readSuspendedAccounts().includes(id);
}

export function setAccountSuspended(id: string, suspended: boolean): void {
  const session = readSession();
  if (!session || session.role !== 'admin' || restoreUser(session)?.role !== 'admin') {
    throw new Error('Only an authenticated administrator can change account status.');
  }
  if (suspended && session.id === id) {
    throw new Error('You cannot suspend the currently signed-in administrator.');
  }

  const accounts = readSuspendedAccounts().filter((accountId) => accountId !== id);
  if (suspended) accounts.push(id);
  localStorage.setItem(SUSPENDED_ACCOUNTS_KEY, JSON.stringify(accounts));
}

export async function authenticate(email: string, password: string): Promise<AuthUser> {
  const normalizedEmail = email.trim().toLowerCase();
  const demo = DEMO_ACCOUNTS.find(
    (account) => account.email === normalizedEmail && account.password === password,
  );
  if (demo) {
    if (isAccountSuspended(demo.id)) throw new Error('This account has been suspended. Contact an administrator.');
    return publicDemoUser(demo);
  }

  const emailHash = await digest(normalizedEmail);
  const doctor = readDoctorCredentials().find((item) => item.emailHash === emailHash);
  if (doctor && (await passwordDigest(password, doctor.passwordSalt)) === doctor.passwordHash) {
    if (isAccountSuspended(doctor.id)) throw new Error('This account has been suspended. Contact an administrator.');
    return { id: doctor.id, name: doctor.name, email: normalizedEmail, role: 'doctor' };
  }

  const credential = readPatientCredentials().find((item) => item.emailHash === emailHash);
  if (credential && (await passwordDigest(password, credential.passwordSalt)) === credential.passwordHash) {
    if (isAccountSuspended(credential.id)) throw new Error('This account has been suspended. Contact an administrator.');
    return {
      id: credential.id,
      name: credential.patientProfile?.name ?? '',
      email: credential.patientProfile?.email ?? normalizedEmail,
      role: 'patient',
      patientProfile: credential.patientProfile,
    };
  }

  throw new Error('Email or password is incorrect.');
}

export async function registerPatient(input: PatientRegistration): Promise<AuthUser> {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.trim();

  if (!name || !email || !phone || !input.dateOfBirth || !input.gender || !input.password || !input.confirmPassword) {
    throw new Error('Please complete all required fields.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Enter a valid email address.');
  }
  if (input.password.length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }
  if (input.password !== input.confirmPassword) {
    throw new Error('Passwords do not match.');
  }
  const birthDate = new Date(`${input.dateOfBirth}T00:00:00`);
  if (Number.isNaN(birthDate.getTime()) || birthDate >= new Date(new Date().toDateString())) {
    throw new Error('Enter a valid date of birth in the past.');
  }

  const credentials = readPatientCredentials();
  const emailHash = await digest(email);
  if (
    credentials.some((item) => item.emailHash === emailHash) ||
    readDoctorCredentials().some((item) => item.emailHash === emailHash) ||
    DEMO_ACCOUNTS.some((account) => account.email === email)
  ) {
    throw new Error('An account with this email already exists.');
  }

  const id = crypto.randomUUID();
  const passwordSalt = randomSalt();
  const passwordHash = await passwordDigest(input.password, passwordSalt);
  const patientProfile: PatientProfile = {
    name,
    email,
    phone,
    dateOfBirth: input.dateOfBirth,
    gender: input.gender,
    bloodType: '',
    address: '',
    insuranceProvider: '',
    insuranceId: '',
  };
  persistPatientCredentials([
    ...credentials,
    { id, emailHash, passwordSalt, passwordHash, role: 'patient', patientProfile },
  ]);

  return { id, name, email, role: 'patient', patientProfile };
}

export async function createDoctorAccount(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const session = readSession();
  if (!session || session.role !== 'admin' || restoreUser(session)?.role !== 'admin') {
    throw new Error('Only an authenticated administrator can create doctor accounts.');
  }

  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Enter a physician name and valid email address.');
  }
  if (input.password.length < 8) {
    throw new Error('Temporary password must be at least 8 characters long.');
  }

  const emailHash = await digest(email);
  if (
    readDoctorCredentials().some((item) => item.emailHash === emailHash) ||
    readPatientCredentials().some((item) => item.emailHash === emailHash) ||
    DEMO_ACCOUNTS.some((account) => account.email === email)
  ) {
    throw new Error('An account with this email already exists.');
  }

  const passwordSalt = randomSalt();
  const account: DoctorCredential = {
    id: crypto.randomUUID(),
    name,
    email,
    emailHash,
    passwordSalt,
    passwordHash: await passwordDigest(input.password, passwordSalt),
    role: 'doctor',
  };
  persistDoctorCredentials([...readDoctorCredentials(), account]);

  return { id: account.id, name, email, role: 'doctor' };
}

export function listDoctorAccounts(): AuthUser[] {
  if (typeof window === 'undefined') return [];
  return readDoctorCredentials().flatMap((item) =>
    item.email
      ? [{ id: item.id, name: item.name, email: item.email, role: 'doctor' as const }]
      : [],
  );
}

export function listPatientAccounts(): AuthUser[] {
  if (typeof window === 'undefined') return [];
  return readPatientCredentials().map((item) => ({
    id: item.id,
    name: item.patientProfile?.name ?? '',
    email: item.patientProfile?.email ?? '',
    role: 'patient' as const,
    patientProfile: item.patientProfile,
  })).filter((item) => Boolean(item.email));
}

export function saveSession(user: AuthUser): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify({ id: user.id, role: user.role }));
}

export function readSession(): DemoSession | null {
  const stored = localStorage.getItem(SESSION_KEY);
  if (!stored) return null;

  const session: unknown = JSON.parse(stored);
  if (
    typeof session !== 'object' ||
    session === null ||
    !('id' in session) ||
    typeof session.id !== 'string' ||
    !('role' in session) ||
    !isUserRole(session.role)
  ) {
    throw new Error('Demo session data is invalid. Clear this site’s local storage and sign in again.');
  }
  return { id: session.id, role: session.role };
}

export function restoreUser(session: DemoSession): AuthUser | null {
  if (isAccountSuspended(session.id)) return null;
  const demo = DEMO_ACCOUNTS.find((account) => account.id === session.id && account.role === session.role);
  if (demo) return publicDemoUser(demo);
  if (session.role === 'doctor') {
    const doctor = readDoctorCredentials().find((item) => item.id === session.id);
    return doctor ? { id: doctor.id, name: doctor.name, email: '', role: 'doctor' } : null;
  }
  if (session.role !== 'patient') return null;

  const credential = readPatientCredentials().find((item) => item.id === session.id);
  return credential
    ? {
        id: credential.id,
        name: credential.patientProfile?.name ?? '',
        email: credential.patientProfile?.email ?? '',
        role: credential.role,
        patientProfile: credential.patientProfile,
      }
    : null;
}

export function savePatientProfile(id: string, profile: PatientProfile): AuthUser {
  const credentials = readPatientCredentials();
  const index = credentials.findIndex((item) => item.id === id);
  if (index < 0) throw new Error('Patient account was not found. Please sign in again.');

  const normalizedProfile = { ...profile, name: profile.name.trim(), email: profile.email.trim().toLowerCase() };
  if (!normalizedProfile.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedProfile.email)) {
    throw new Error('Enter a full name and valid email address.');
  }

  const credential = { ...credentials[index], patientProfile: normalizedProfile };
  const updated = [...credentials];
  updated[index] = credential;
  persistPatientCredentials(updated);

  return {
    id: credential.id,
    name: normalizedProfile.name,
    email: normalizedProfile.email,
    role: 'patient',
    patientProfile: normalizedProfile,
  };
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
