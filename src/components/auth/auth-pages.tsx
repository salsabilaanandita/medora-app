'use client';

import { useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import {
  AlertCircle, ArrowLeft, ArrowRight, CalendarCheck, Check, Eye, EyeOff, FileText,
  Loader2, Lock, Mail, Phone, ShieldCheck, User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthPageGuard } from '@/components/auth/auth-guard';
import { useAuth } from '@/contexts/auth-context';
import { dashboardForRole, type PatientRegistration } from '@/lib/auth';

const EASE = [0.16, 1, 0.3, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const HEADLINE = 'Compassionate care, connected around you.';

/** Teks muncul per kata dari balik mask */
function WordReveal({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-1 -mb-1 align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 + i * 0.08, ease: EASE }}
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </span>
    </>
  );
}

/** Latar panel kiri: cahaya bergerak, orbit, garis detak jantung, dan grain */
function AnimatedBackdrop() {
  const reduce = useReducedMotion();
  const loop = (duration: number) => ({ duration, repeat: Infinity, ease: 'easeInOut' as const });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(79,179,169,0.45),transparent_68%)]"
        animate={reduce ? undefined : { x: [0, 90, 0], y: [0, 60, 0], scale: [1, 1.15, 1] }}
        transition={loop(14)}
      />
      <motion.div
        className="absolute -bottom-40 -right-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(31,122,99,0.6),transparent_68%)]"
        animate={reduce ? undefined : { x: [0, -80, 0], y: [0, -70, 0], scale: [1.1, 0.95, 1.1] }}
        transition={loop(18)}
      />

      <motion.svg
        viewBox="0 0 400 400"
        className="absolute -right-36 top-24 h-[420px] w-[420px] text-[#D8EFE8]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx="200" cy="200" r="198" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="3 9" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="currentColor" strokeOpacity="0.14" />
        <circle cx="200" cy="2" r="5" fill="currentColor" />
        <circle cx="60" cy="200" r="3" fill="currentColor" fillOpacity="0.7" />
      </motion.svg>

      <svg viewBox="0 0 600 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-24 h-16 w-full">
        <motion.path
          d="M0 60H170L190 30L212 100L236 10L258 78L272 60H400L414 44L430 60H600"
          fill="none"
          stroke="#8FD6C4"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: reduce ? 1 : 0, opacity: 0.45 }}
          animate={reduce ? undefined : { pathLength: [0, 1, 1], opacity: [0.2, 0.65, 0] }}
          transition={{ duration: 4, times: [0, 0.75, 1], repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {[
        ['18%', '82%'],
        ['46%', '68%'],
        ['64%', '14%'],
        ['30%', '56%'],
      ].map(([top, left], i) => (
        <motion.span
          key={top}
          className="absolute text-2xl font-light text-[#D8EFE8]/35"
          style={{ top, left }}
          animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, 90, 0] }}
          transition={loop(7 + i * 1.5)}
        >
          +
        </motion.span>
      ))}

      <div className="absolute inset-0 bg-grain" />
    </div>
  );
}

const HIGHLIGHTS = [
  { icon: CalendarCheck, title: 'Appointments', text: 'Plan visits in a few steps' },
  { icon: FileText, title: 'Medical records', text: 'Your care history in one place' },
];

function AuthFrame({
  chip,
  title,
  description,
  children,
}: {
  chip: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const pathname = usePathname();

  return (
    <AuthPageGuard>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F7F8F5] text-[#162226] font-sans">
          <aside className="relative isolate hidden overflow-hidden bg-[#093B40] p-12 text-white lg:sticky lg:top-0 lg:col-span-5 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:gap-8">
            <img src="/images/hero-clinic-team.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#072E32]/95 via-[#093B40]/88 to-[#0D5C63]/70" />
            <AnimatedBackdrop />

            <Link href="/" className="relative inline-flex items-center gap-2.5 self-start">
              <span className="rounded-lg bg-white px-2 py-1">
                <Image src="/images/medora-logo.png" alt="MEDORA — Your Health, Our Priority" width={195} height={47} className="h-9 w-auto" />
              </span>
            </Link>

            <div className="relative space-y-5">
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="inline-block px-3.5 py-1.5 rounded-full bg-[#D8EFE8] text-[#093B40] text-xs font-semibold"
              >
                {chip}
              </motion.span>
              <h2 className="text-4xl xl:text-5xl font-extrabold leading-[1.1] tracking-[-0.03em]">
                <WordReveal text={HEADLINE} />
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.7, delay: 0.65, ease: EASE }}
                className="max-w-sm text-[#C7DCD8] text-sm leading-relaxed"
              >
                A calmer way to connect with your care team and manage your health journey.
              </motion.p>

              <div className="grid max-w-md grid-cols-2 gap-3 pt-3">
                {HIGHLIGHTS.map(({ icon: Icon, title: label, text }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 28, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.65, delay: 0.8 + i * 0.12, ease: EASE }}
                  >
                    <motion.div
                      animate={reduce ? undefined : { y: [0, -7, 0] }}
                      transition={{ duration: 6, delay: i * 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
                    >
                      <Icon className="h-5 w-5 text-[#8FD6C4]" strokeWidth={1.5} />
                      <p className="mt-3 text-sm font-semibold">{label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#C7DCD8]">{text}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative pt-6 border-t border-white/10 text-xs text-[#A5C7C2] flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D8EFE8]" /> Demo experience
              </span>
              <span>© 2026 MEDORA Health</span>
            </div>
          </aside>

          <main className="relative flex min-h-screen flex-col lg:col-span-7">
            <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
              <Link href="/" className="inline-flex items-center gap-2 lg:invisible">
                <span className="rounded-lg bg-white px-2 py-1">
                  <Image src="/images/medora-logo.png" alt="MEDORA — Your Health, Our Priority" width={170} height={41} className="h-8 w-auto" />
                </span>
              </Link>
              <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#0D5C63] hover:underline">
                <ArrowLeft className="h-4 w-4" /> Back to home
              </Link>
            </div>

            <div className="flex flex-1 items-center px-5 pb-12 sm:px-10">
              <motion.div variants={stagger} initial="hidden" animate="show" className="mx-auto w-full max-w-[440px]">
                {pathname !== '/forgot-password' && (
                  <motion.nav variants={rise} aria-label="Account" className="mb-8 grid grid-cols-2 rounded-xl bg-[#E9EEEB] p-1">
                    {[
                      ['/login', 'Sign in'],
                      ['/register', 'Create account'],
                    ].map(([href, label]) => (
                      <Link
                        key={href}
                        href={href}
                        aria-current={pathname === href ? 'page' : undefined}
                        className="rounded-lg py-2.5 text-center text-sm font-semibold text-[#55666B] transition-colors aria-[current=page]:bg-white aria-[current=page]:text-[#093B40] aria-[current=page]:shadow-sm"
                      >
                        {label}
                      </Link>
                    ))}
                  </motion.nav>
                )}
                <motion.div variants={rise} className="mb-7 space-y-2">
                  <h1 className="text-3xl font-bold tracking-[-0.03em]">{title}</h1>
                  <p className="text-sm leading-relaxed text-[#55666B]">{description}</p>
                </motion.div>
                <motion.div variants={rise}>{children}</motion.div>
              </motion.div>
            </div>
          </main>
        </div>
      </MotionConfig>
    </AuthPageGuard>
  );
}

function FormError({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <motion.p
      key={message}
      role="alert"
      initial={{ opacity: 0, x: 0 }}
      animate={{ opacity: 1, x: [0, -8, 8, -4, 4, 0] }}
      transition={{ duration: 0.4 }}
      className="rounded-lg border border-[#F2CACA] bg-[#FDF2F2] px-3 py-2 text-sm text-[#A63A3A]"
    >
      {message}
    </motion.p>
  );
}

const CONTROL =
  'h-12 w-full rounded-lg border bg-white text-[15px] text-[#162226] outline-none transition-shadow placeholder:text-[#8A999D] focus:ring-4';
const OK = 'border-[#CBD8D5] hover:border-[#9DBBB4] focus:border-[#0D5C63] focus:ring-[#0D5C63]/12';
const BAD = 'border-[#C05252] focus:border-[#C05252] focus:ring-[#C05252]/12';

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  icon?: ReactNode;
  hint?: string;
  error?: string;
  action?: ReactNode;
};

function Field({ id, label, icon, hint, error, action, type = 'text', ...props }: FieldProps) {
  const [visible, setVisible] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const isPassword = type === 'password';
  const message = error ?? (capsLock ? 'Caps Lock is on' : hint);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold">{label}</label>
        {action}
      </div>
      <div className="relative">
        {icon && (
          <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6A7A7E]">
            {icon}
          </span>
        )}
        <input
          {...props}
          id={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={message ? `${id}-message` : undefined}
          onKeyUp={(event) => isPassword && setCapsLock(event.getModifierState('CapsLock'))}
          className={`${CONTROL} ${error ? BAD : OK} ${icon ? 'pl-11' : 'pl-3.5'} ${isPassword ? 'pr-12' : 'pr-3.5'}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#55666B] hover:bg-[#EFF3F1]"
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {message && (
        <p id={`${id}-message`} className={`flex items-center gap-1.5 text-xs ${error ? 'text-[#A63A3A]' : 'text-[#55666B]'}`}>
          {error && <AlertCircle className="h-3.5 w-3.5 shrink-0" />}
          {message}
        </p>
      )}
    </div>
  );
}

const SUBMIT =
  'inline-flex items-center justify-center w-full h-12 rounded-lg bg-[#0D5C63] hover:bg-[#093B40] text-white text-sm font-semibold cursor-pointer transition-all hover:shadow-lg';

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function LoginPageContent() {
  const router = useRouter();
  const { login, authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const next = {
      email: isEmail(email) ? undefined : 'Enter a valid email, for example name@email.com',
      password: password ? undefined : 'Enter your password',
    };
    setErrors(next);
    if (next.email || next.password) return;
    setIsSubmitting(true);
    try {
      const user = await login(email, password);
      router.replace(dashboardForRole(user.role));
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthFrame
      chip="Secure Clinical Gateway"
      title="Welcome back"
      description="Sign in to continue to your MEDORA workspace."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field id="login-email" label="Email address" type="email" autoComplete="email" inputMode="email" autoFocus placeholder="name@email.com" icon={<Mail className="h-4 w-4" />} value={email} error={errors.email}
          onChange={(event) => { setEmail(event.target.value); setErrors((c) => ({ ...c, email: undefined })); }} />
        <Field id="login-password" label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" icon={<Lock className="h-4 w-4" />} value={password} error={errors.password}
          onChange={(event) => { setPassword(event.target.value); setErrors((c) => ({ ...c, password: undefined })); }}
          action={<Link href="/forgot-password" className="text-xs font-semibold text-[#0D5C63] hover:underline">Forgot password?</Link>} />
        <FormError message={error ?? authError} />
        <Button type="submit" disabled={isSubmitting} className={SUBMIT}>
          {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in…</> : <>Sign in <ArrowRight className="ml-2 h-4 w-4" /></>}
        </Button>
      </form>
      <p className="mt-8 border-t border-[#DCE4E2] pt-5 text-center text-xs leading-relaxed text-[#55666B]">
        Demo Admin: admin@medora.demo · MedoraAdmin123!
      </p>
      <p className="mt-2 text-center text-xs leading-relaxed text-[#55666B]">
        Portfolio demo. Please do not enter real health or account data.
      </p>
    </AuthFrame>
  );
}

const EMPTY_REGISTRATION: PatientRegistration = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
};

export function RegisterPageContent() {
  const router = useRouter();
  const { register, authError } = useAuth();
  const [formData, setFormData] = useState(EMPTY_REGISTRATION);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);

  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Partial<Record<keyof PatientRegistration, string>>>({});

  function updateField(field: keyof PatientRegistration, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  const rules = [
    { label: 'At least 8 characters', met: formData.password.length >= 8 },
    { label: 'Contains a letter', met: /[a-z]/i.test(formData.password) },
    { label: 'Contains a number', met: /\d/.test(formData.password) },
  ];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const next: typeof errors = {};
    if (step === 1) {
      if (!formData.name.trim()) next.name = 'Enter your full name';
      if (!isEmail(formData.email)) next.email = 'Enter a valid email, for example name@email.com';
      if (formData.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter at least 8 digits';
      if (!formData.dateOfBirth) next.dateOfBirth = 'Select your date of birth';
      else if (new Date(formData.dateOfBirth) > new Date()) next.dateOfBirth = 'Date cannot be in the future';
      if (!formData.gender) next.gender = 'Select one option';
      setErrors(next);
      if (Object.keys(next).length === 0) setStep(2);
      return;
    }
    if (!rules.every((rule) => rule.met)) next.password = 'Complete all password requirements below';
    if (formData.confirmPassword !== formData.password) next.confirmPassword = 'Passwords do not match';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setIsSubmitting(true);
    try {
      await register(formData);
      setRegistered(true);
      window.setTimeout(() => router.replace('/login'), 1200);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to register. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthFrame
      chip="Patient Enrollment"
      title="Create your account"
      description="Register as a patient to manage your appointments and health records."
    >
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold text-[#0D5C63]">
          Step {step} of 2 · {step === 1 ? 'Personal details' : 'Set your password'}
        </p>
        <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-[#E2E9E6]">
          <motion.div className="h-full rounded-full bg-[#0D5C63]" initial={false} animate={{ width: step === 1 ? '50%' : '100%' }} transition={{ duration: 0.4, ease: EASE }} />
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: EASE }} className="space-y-5">
          {step === 1 ? (
            <>
              <Field id="register-name" label="Full name" autoComplete="name" autoFocus placeholder="Your full name" icon={<User className="h-4 w-4" />} value={formData.name} error={errors.name} onChange={(e) => updateField('name', e.target.value)} />
              <Field id="register-email" label="Email address" type="email" autoComplete="email" inputMode="email" placeholder="name@email.com" icon={<Mail className="h-4 w-4" />} value={formData.email} error={errors.email} onChange={(e) => updateField('email', e.target.value)} />
              <Field id="register-phone" label="Phone number" type="tel" autoComplete="tel" inputMode="tel" placeholder="0812 3456 7890" icon={<Phone className="h-4 w-4" />} value={formData.phone} error={errors.phone} onChange={(e) => updateField('phone', e.target.value.replace(/[^\d+\s-]/g, ''))} />
              <Field id="register-dob" label="Date of birth" type="date" autoComplete="bday" value={formData.dateOfBirth} error={errors.dateOfBirth} onChange={(e) => updateField('dateOfBirth', e.target.value)} />
              <fieldset className="space-y-1.5">
                <legend className="mb-1.5 text-sm font-semibold">Gender</legend>
                <div className="grid grid-cols-3 gap-2">
                  {(['female', 'male', 'other'] as const).map((value) => (
                    <label key={value} className={`flex h-12 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold capitalize transition-colors focus-within:ring-4 focus-within:ring-[#0D5C63]/12 ${formData.gender === value ? 'border-[#0D5C63] bg-[#E4F3EF] text-[#093B40]' : errors.gender ? 'border-[#C05252] bg-white' : 'border-[#CBD8D5] bg-white text-[#55666B] hover:border-[#9DBBB4]'}`}>
                      <input type="radio" name="gender" value={value} checked={formData.gender === value} onChange={() => updateField('gender', value)} className="sr-only" />
                      {value}
                    </label>
                  ))}
                </div>
                {errors.gender && <p role="alert" className="text-xs text-[#A63A3A]">{errors.gender}</p>}
              </fieldset>
            </>
          ) : (
            <>
              <Field id="register-password" label="Password" type="password" autoComplete="new-password" autoFocus placeholder="Create a password" icon={<Lock className="h-4 w-4" />} value={formData.password} error={errors.password} onChange={(e) => updateField('password', e.target.value)} />
              <ul className="space-y-1.5">
                {rules.map((rule) => (
                  <li key={rule.label} className={`flex items-center gap-2 text-xs ${rule.met ? 'font-semibold text-[#1F7A63]' : 'text-[#55666B]'}`}>
                    <span className={`flex h-4 w-4 items-center justify-center rounded-full ${rule.met ? 'bg-[#1F7A63] text-white' : 'border border-[#B8C7C4]'}`}>
                      {rule.met && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                    </span>
                    {rule.label}
                  </li>
                ))}
              </ul>
              <Field id="register-confirm-password" label="Confirm password" type="password" autoComplete="new-password" placeholder="Repeat your password" icon={<Lock className="h-4 w-4" />} value={formData.confirmPassword} error={errors.confirmPassword}
                hint={formData.confirmPassword && formData.confirmPassword === formData.password ? 'Passwords match' : undefined}
                onChange={(e) => updateField('confirmPassword', e.target.value)} />
            </>
          )}
        </motion.div>

        <div className="mt-6 space-y-4">
          <FormError message={error ?? authError} />
          {registered && (
            <p role="status" className="rounded-lg border border-[#B9DCCF] bg-[#E4F3EF] px-3 py-2 text-sm text-[#0D5C63]">
              Registration successful. Redirecting you to sign in…
            </p>
          )}
          <div className="flex gap-3">
            {step === 2 && (
              <button type="button" onClick={() => { setStep(1); setError(null); }} disabled={isSubmitting || registered} className="h-12 cursor-pointer rounded-lg border border-[#CBD8D5] bg-white px-5 text-sm font-semibold hover:bg-[#EFF3F1] disabled:opacity-50">
                Back
              </button>
            )}
            <Button type="submit" disabled={isSubmitting || registered} className={SUBMIT}>
              {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account…</> : registered ? 'Account created' : step === 1 ? <>Continue <ArrowRight className="ml-2 h-4 w-4" /></> : 'Create account'}
            </Button>
          </div>
        </div>
      </form>
      <p className="mt-8 border-t border-[#DCE4E2] pt-5 text-center text-xs leading-relaxed text-[#55666B]">
        Portfolio demo. Please do not enter real health or account data.
      </p>
    </AuthFrame>
  );
}

export function ForgotPasswordPageContent() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <AuthFrame
      chip="Account Support"
      title="Forgot your password?"
      description="Password recovery is not available in this offline portfolio demo."
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-4"
      >
        <Field id="forgot-email" label="Email address" type="email" autoComplete="email" required placeholder="name@email.com" icon={<Mail className="h-4 w-4" />} value={email} onChange={(event) => setEmail(event.target.value)} />
        {submitted && (
          <p role="status" className="rounded-lg border border-[#DCE4E2] bg-white px-3 py-2 text-sm text-[#55666B]">
            No reset email was sent. Password recovery is not available in this demo.
          </p>
        )}
        <Button type="submit" className={SUBMIT}>Continue</Button>
      </form>
      <p className="mt-6 text-center text-xs text-[#55666B]">
        <Link href="/login" className="font-semibold text-[#0D5C63] hover:underline">Back to sign in</Link>
      </p>
    </AuthFrame>
  );
}