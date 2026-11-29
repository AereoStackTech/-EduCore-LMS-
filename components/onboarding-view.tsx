'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CreditCard,
  GraduationCap,
  UserCheck,
} from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';

const INTEREST_TOPICS = [
  { id: 'fullstack', ar: 'هندسة تطبيقات الويب (Next.js & TypeScript)', en: 'Full-Stack Web Engineering (Next.js & TypeScript)' },
  { id: 'design', ar: 'تصميم أنظمة الواجهات وتجربة المستخدم', en: 'UI Design Systems & Product Craft' },
  { id: 'data', ar: 'قواعد البيانات والتحليلات (PostgreSQL)', en: 'PostgreSQL Data Engineering & Analytics' },
  { id: 'cloud', ar: 'الحوسبة السحابية والنشر المستمر', en: 'Cloud Operations & Continuous Delivery' },
  { id: 'security', ar: 'أمن التطبيقات والمصادقة متعددة الأدوار', en: 'Application Security & Multi-Role Auth' },
  { id: 'edtech', ar: 'صناعة المحتوى التعليمي وتصميم المناهج', en: 'Curriculum Authoring & Digital Academies' },
];

export function OnboardingView() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const { locale, switchDemoRole, switchingRole } = usePreferences();

  const initialRole =
    session?.user?.role === 'INSTRUCTOR' || session?.user?.role === 'ADMIN'
      ? 'INSTRUCTOR'
      : 'STUDENT';

  const [roleMode, setRoleMode] = useState<'STUDENT' | 'INSTRUCTOR'>(initialRole);
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['fullstack', 'design']);
  const [studyGoal, setStudyGoal] = useState('6h');
  const [bioAr, setBioAr] = useState('مدرب مستقل في هندسة تطبيقات الويب وبناء الأنظمة السحابية الحديثة.');
  const [bioEn, setBioEn] = useState('Independent instructor specializing in full-stack web engineering and cloud systems.');
  const [payoutAccount, setPayoutAccount] = useState('acct_demo_lumina_payout_2026');
  const [saving, setSaving] = useState(false);

  const ForwardArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFinish = async () => {
    setSaving(true);
    try {
      if (!session?.user) {
        await switchDemoRole(
          roleMode,
          roleMode === 'INSTRUCTOR' ? '/instructor' : '/learn/course-fullstack'
        );
        return;
      }

      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: roleMode,
          interests: selectedInterests,
          bioAr,
          bioEn,
          payoutAccount,
        }),
      });

      if (res.ok) {
        await update({ role: roleMode, onboarded: true });
      }

      router.push(roleMode === 'INSTRUCTOR' ? '/instructor' : '/learn/course-fullstack');
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        {/* Header & Step Indicator */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 tabular-nums">
              {pick(locale, `معالج الترحيب · الخطوة ${step} من 2`, `Onboarding Wizard · Step ${step} of 2`)}
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-slate-950 dark:text-white">
              {roleMode === 'STUDENT'
                ? pick(locale, 'خصّص مسار تعلّمك في لومينا ليرن', 'Personalize your learning experience')
                : pick(locale, 'إعداد ملف المدرب وحساب استلام الأرباح', 'Configure your Instructor Studio & payouts')}
            </h1>
          </div>

          {/* Role Toggle */}
          <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950 shrink-0">
            <button
              type="button"
              onClick={() => {
                setRoleMode('STUDENT');
                setStep(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                roleMode === 'STUDENT'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>{pick(locale, 'مسار الطالب', 'Student')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setRoleMode('INSTRUCTOR');
                setStep(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                roleMode === 'INSTRUCTOR'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>{pick(locale, 'مسار المدرب', 'Instructor')}</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300 dark:bg-indigo-400"
            style={{ width: step === 1 ? '50%' : '100%' }}
          />
        </div>

        {/* STUDENT FLOW */}
        {roleMode === 'STUDENT' && step === 1 && (
          <div className="mt-8 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                {pick(locale, 'اختر مجالات الاهتمام التي ترغب بإتقانها', 'Select the domains you want to master')}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {pick(locale, 'يمكنك تعديل اختياراتك لاحقاً في أي وقت.', 'Choose one or more tracks to tailor your dashboard.')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INTEREST_TOPICS.map((topic) => {
                const active = selectedInterests.includes(topic.id);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => toggleInterest(topic.id)}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-start text-sm transition-colors ${
                      active
                        ? 'border-indigo-600 bg-indigo-50/60 font-medium text-indigo-950 dark:border-indigo-500 dark:bg-indigo-950/40 dark:text-indigo-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300'
                    }`}
                  >
                    <span>{pick(locale, topic.ar, topic.en)}</span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        active
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {roleMode === 'STUDENT' && step === 2 && (
          <div className="mt-8 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                {pick(locale, 'حدد وتيرة التعلم الأسبوعية المستهدفة', 'Choose your weekly learning cadence')}
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {pick(locale, 'يساعدك تحديد وتيرة ثابتة على إنهاء الدورات وإصدار الشهادات بانتظام.', 'A consistent weekly cadence keeps course completion predictable.')}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: '3h', titleAr: 'وتيرة هادئة', titleEn: 'Steady Pace', detailAr: '3 ساعات أسبوعياً', detailEn: '3 hrs / week' },
                { id: '6h', titleAr: 'وتيرة متوازنة', titleEn: 'Balanced Track', detailAr: '6 ساعات أسبوعياً', detailEn: '6 hrs / week' },
                { id: '10h', titleAr: 'وتيرة مكثفة', titleEn: 'Intensive Sprint', detailAr: '10+ ساعات أسبوعياً', detailEn: '10+ hrs / week' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStudyGoal(opt.id)}
                  className={`rounded-xl border p-4 text-start transition-colors ${
                    studyGoal === opt.id
                      ? 'border-indigo-600 bg-indigo-50/60 dark:border-indigo-500 dark:bg-indigo-950/40'
                      : 'border-slate-200 hover:border-slate-300 dark:border-slate-800'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {pick(locale, opt.titleAr, opt.titleEn)}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    {pick(locale, opt.detailAr, opt.detailEn)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* INSTRUCTOR FLOW */}
        {roleMode === 'INSTRUCTOR' && step === 1 && (
          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                  {pick(locale, 'الملف التعريفي للمدرب والأكاديمية', 'Instructor Bio & Academic Profile')}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {pick(locale, 'يظهر هذا التعريف في صفحات مبيعات دوراتك وتوقيع الشهادات.', 'Shown on your course sales pages and issued PDF certificates.')}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {pick(locale, 'النبذة التعريفية (بالعربية)', 'Instructor Bio (Arabic)')}
                </label>
                <textarea
                  rows={3}
                  value={bioAr}
                  onChange={(e) => setBioAr(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  {pick(locale, 'النبذة التعريفية (بالإنجليزية)', 'Instructor Bio (English)')}
                </label>
                <textarea
                  rows={3}
                  value={bioEn}
                  onChange={(e) => setBioEn(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        )}

        {roleMode === 'INSTRUCTOR' && step === 2 && (
          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-3">
              <CreditCard className="mt-0.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h2 className="text-base font-semibold text-slate-950 dark:text-white">
                  {pick(locale, 'إعداد حساب استلام الأرباح (Stripe Connect Simulation)', 'Payout Account Configuration')}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {pick(
                    locale,
                    'في الوضع التجريبي نستخدم معرف حساب افتراضي لمحاكاة تحويل عوائد الدورات.',
                    'In Demo Mode a simulated payout identifier is stored to demonstrate revenue tracking.'
                  )}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                {pick(locale, 'معرف حساب Stripe Connect / التحويل البنكي', 'Stripe Connect Account / Payout Reference')}
              </label>
              <input
                type="text"
                value={payoutAccount}
                onChange={(e) => setPayoutAccount(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 font-mono text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6 dark:border-slate-800">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex h-10 items-center rounded-xl border border-slate-200 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {pick(locale, 'السابق', 'Previous')}
            </button>
          ) : (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {session?.user
                ? `${pick(locale, 'مسجل باسم:', 'Signed in as:')} ${session.user.email}`
                : pick(locale, 'سيتم تفعيل جلسة معاينة تلقائياً عند الإكمال', 'A demo session will activate on completion')}
            </span>
          )}

          {step === 1 ? (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <span>{pick(locale, 'الخطوة التالية', 'Next Step')}</span>
              <ForwardArrow className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={saving || switchingRole !== null}
              onClick={handleFinish}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              <span>
                {saving || switchingRole
                  ? pick(locale, 'جاري الحفظ...', 'Saving...')
                  : roleMode === 'INSTRUCTOR'
                  ? pick(locale, 'حفظ وفتح استوديو المدرب', 'Save & Open Instructor Studio')
                  : pick(locale, 'حفظ وبدء التعلم', 'Save & Start Learning')}
              </span>
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
