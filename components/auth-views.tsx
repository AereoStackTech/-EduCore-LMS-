'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  GraduationCap,
  KeyRound,
  Mail,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';
import type { Role } from '@/lib/types';

interface LoginViewProps {
  oauthStatus: {
    googleEnabled: boolean;
    githubEnabled: boolean;
  };
}

export function LoginView({ oauthStatus }: LoginViewProps) {
  const router = useRouter();
  const { locale, switchDemoRole, switchingRole } = usePreferences();
  const [email, setEmail] = useState('student@luminalearn.demo');
  const [password, setPassword] = useState('LuminaDemo2026!');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [oauthNotice, setOauthNotice] = useState<string | null>(null);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });
      if (res?.error) {
        setErrorMsg(
          pick(
            locale,
            'بيانات الدخول غير صحيحة. يمكنك استخدام مبدّل الدخول التجريبي أعلاه للدخول الفوري.',
            'Invalid credentials. Use the Demo Mode Switcher above for instant 1-click access.'
          )
        );
      } else {
        router.push('/learn/course-fullstack');
        router.refresh();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleOAuth = (provider: 'google' | 'github', enabled: boolean) => {
    setOauthNotice(null);
    if (!enabled) {
      setOauthNotice(
        pick(
          locale,
          `مزود ${provider === 'google' ? 'Google' : 'GitHub'} جاهز في NextAuth.js ويفعّل تلقائياً فور إضافة مفاتيح العميل في ملف .env. استخدم مبدّل الدخول التجريبي أعلاه للمعاينة الفورية.`,
          `${provider === 'google' ? 'Google' : 'GitHub'} OAuth is wired in NextAuth.js and activates once client credentials are added to .env. Use the Demo Switcher above for instant preview.`
        )
      );
      return;
    }
    signIn(provider, { callbackUrl: '/onboarding' });
  };

  const demoRoles: {
    role: Role;
    titleAr: string;
    titleEn: string;
    descAr: string;
    descEn: string;
    target: string;
    icon: React.ReactNode;
  }[] = [
    {
      role: 'STUDENT',
      titleAr: 'طالب (STUDENT)',
      titleEn: 'Student (STUDENT)',
      descAr: 'مشغل الدروس، تتبع التقدم، وشهادات PDF',
      descEn: 'Lesson player, live progress & PDF certificates',
      target: '/learn/course-fullstack',
      icon: <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
    },
    {
      role: 'INSTRUCTOR',
      titleAr: 'مدرب (INSTRUCTOR)',
      titleEn: 'Instructor (INSTRUCTOR)',
      descAr: 'بناء الدورات بالسحب والإفلات وتصدير CSV',
      descEn: 'Drag-and-drop builder, charts & CSV exports',
      target: '/instructor',
      icon: <UserCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      role: 'ADMIN',
      titleAr: 'مدير (ADMIN)',
      titleEn: 'Admin (ADMIN)',
      descAr: 'صلاحيات شاملة للمناهج والعمليات الأكاديمية',
      descEn: 'Full platform governance & studio access',
      target: '/instructor',
      icon: <ShieldCheck className="h-5 w-5 text-slate-700 dark:text-slate-300" />,
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left/Start: 1-Click Demo Mode Switcher */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {pick(locale, 'معاينة فورية بدون إعداد مسبق', 'Instant Zero-Config Preview')}
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {pick(locale, 'مبدّل الدخول التجريبي (Demo Mode Switcher)', 'Demo Mode Role Switcher')}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {pick(
              locale,
              'اختر دوراً واحداً للدخول الفوري بجلسة NextAuth.js حقيقية واستكشاف المنصة من زاوية الطالب أو المدرب أو المدير بنقرة واحدة.',
              'Select a role below to sign into a live NextAuth.js session immediately and inspect the learner player or instructor studio.'
            )}
          </p>

          <div className="mt-6 space-y-3">
            {demoRoles.map((item) => {
              const isBusy = switchingRole === item.role;
              return (
                <button
                  key={item.role}
                  type="button"
                  disabled={switchingRole !== null}
                  onClick={() => switchDemoRole(item.role, item.target)}
                  className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-start transition-colors hover:border-indigo-400 hover:bg-indigo-50/40 disabled:opacity-60 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/30"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="mt-0.5 shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950 dark:text-white">
                        {pick(locale, item.titleAr, item.titleEn)}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        {pick(locale, item.descAr, item.descEn)}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0">
                    {isBusy
                      ? pick(locale, 'جاري الدخول...', 'Signing in...')
                      : pick(locale, 'دخول فوري', 'Enter Now')}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
            {pick(
              locale,
              'ملاحظة: LuminaLearn LMS نموذج عرض تقني مستقل ضمن محفظة أعمال AereoStack، وجميع الحسابات والدورات افتراضية بالكامل.',
              'Disclaimer: LuminaLearn LMS is an independent portfolio showcase by AereoStack. All demo accounts and courses are fictional.'
            )}
          </p>
        </section>

        {/* Right/End: Standard Credentials & OAuth Sign-In */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {pick(locale, 'تسجيل الدخول بالبريد الإلكتروني', 'Sign in with Email or OAuth')}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {pick(
              locale,
              'ليس لديك حساب؟ ',
              'Need an account? '
            )}
            <Link
              href="/register"
              prefetch
              className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {pick(locale, 'إنشاء حساب جديد', 'Create a new account')}
            </Link>
          </p>

          <form onSubmit={handleCredentialsSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {pick(locale, 'البريد الإلكتروني', 'Email Address')}
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 start-3.5" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white ps-10 pe-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  {pick(locale, 'كلمة المرور', 'Password')}
                </label>
                <Link
                  href="/reset-password"
                  prefetch
                  className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {pick(locale, 'نسيت كلمة المرور؟', 'Forgot password?')}
                </Link>
              </div>
              <div className="relative mt-1.5">
                <KeyRound className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 start-3.5" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white ps-10 pe-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex h-11 w-full items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
            >
              {submitting
                ? pick(locale, 'جاري التحقق...', 'Verifying...')
                : pick(locale, 'تسجيل الدخول', 'Sign In')}
            </button>
          </form>

          {/* OAuth Providers */}
          <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              {pick(locale, 'أو المتابعة عبر موفري الهوية (NextAuth.js)', 'Or continue with OAuth (NextAuth.js)')}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleOAuth('google', oauthStatus.googleEnabled)}
                className="flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => handleOAuth('github', oauthStatus.githubEnabled)}
                className="flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                GitHub
              </button>
            </div>
            {oauthNotice && (
              <p className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                {oauthNotice}
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export function RegisterView() {
  const router = useRouter();
  const { locale } = usePreferences();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'STUDENT' | 'INSTRUCTOR'>('STUDENT');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(
          data.error ||
            pick(locale, 'تعذر إنشاء الحساب. تحقق من الحقول المدخلة.', 'Unable to create account.')
        );
        return;
      }

      await signIn('credentials', { email, password, redirect: false });
      router.push('/onboarding');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          {pick(locale, 'إنشاء حساب جديد', 'Create your LuminaLearn account')}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          {pick(locale, 'لديك حساب بالفعل؟ ', 'Already have an account? ')}
          <Link href="/login" prefetch className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            {pick(locale, 'تسجيل الدخول', 'Sign in')}
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <span className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              {pick(locale, 'نوع الحساب', 'Account Role')}
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
              <button
                type="button"
                onClick={() => setRole('STUDENT')}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  role === 'STUDENT'
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {pick(locale, 'طالب', 'Student')}
              </button>
              <button
                type="button"
                onClick={() => setRole('INSTRUCTOR')}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  role === 'INSTRUCTOR'
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {pick(locale, 'مدرب', 'Instructor')}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="reg-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              {pick(locale, 'الاسم الكامل', 'Full Name')}
            </label>
            <input
              id="reg-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              {pick(locale, 'البريد الإلكتروني', 'Email Address')}
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              {pick(locale, 'كلمة المرور (8 أحرف على الأقل)', 'Password (min 8 characters)')}
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex h-11 w-full items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting
              ? pick(locale, 'جاري الإنشاء...', 'Creating Account...')
              : pick(locale, 'إنشاء الحساب والمتابعة للترحيب', 'Create Account & Continue')}
          </button>
        </form>
      </div>
    </main>
  );
}

export function ResetPasswordView() {
  const { locale } = usePreferences();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <main className="mx-auto max-w-md px-4 py-14 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
          {pick(locale, 'استعادة كلمة المرور', 'Reset your password')}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {pick(
            locale,
            'أدخل بريدك الإلكتروني المسجل لإرسال رابط إعادة التعيين الآمن.',
            'Enter your account email to receive a secure password reset link.'
          )}
        </p>

        {sent ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="font-semibold">
                  {pick(locale, 'تمت محاكاة إرسال رابط الاستعادة', 'Reset link request recorded (Demo Mode)')}
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  {pick(
                    locale,
                    'في الوضع التجريبي لا يتم إرسال بريد إلكتروني فعلي. يمكنك الدخول فوراً عبر مبدّل الأدوار في صفحة تسجيل الدخول.',
                    'No outbound email is sent in Demo Mode. You can sign in immediately using the Demo Mode Switcher on /login.'
                  )}
                </p>
              </div>
            </div>
            <Link
              href="/login"
              prefetch
              className="mt-4 inline-flex text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {pick(locale, 'العودة إلى تسجيل الدخول', 'Return to Sign In')}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                {pick(locale, 'البريد الإلكتروني', 'Email Address')}
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
            <button
              type="submit"
              className="flex h-11 w-full items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {pick(locale, 'إرسال رابط الاستعادة', 'Send Reset Link')}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
