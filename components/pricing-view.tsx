'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';

export function PricingView() {
  const { locale, switchDemoRole } = usePreferences();
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');

  const plans = [
    {
      id: 'single',
      audienceAr: 'للمتعلم المستقل بدورة محددة',
      audienceEn: 'For focused single-course learners',
      nameAr: 'شراء دورة فردية',
      nameEn: 'Single Course Purchase',
      priceMonthly: 69,
      priceAnnual: 69,
      unitAr: 'دفعة واحدة / مدى الحياة',
      unitEn: 'one-time / lifetime access',
      descAr: 'امتلك دورة واحدة بالكامل مع جميع التحديثات المستقبلية والمرفقات وشهادة الإتمام.',
      descEn: 'Own one complete course forever with all updates, downloadable files, and PDF certificate.',
      featuresAr: [
        'وصول مدى الحياة لجميع وحدات الدورة المختارة',
        'تحميل كامل المرفقات والملفات التطبيقية',
        'شهادة إتمام PDF برقم تحقق فريد عند 100%',
        'معاينة مجانية للدروس الأولى قبل الشراء',
      ],
      featuresEn: [
        'Lifetime access to every lesson in your selected course',
        'Full access to downloadable PDFs, templates & SQL labs',
        'Automatic verifiable PDF certificate at 100% completion',
        'Free unlocked preview lessons before purchase',
      ],
      ctaAr: 'استعرض الدورات',
      ctaEn: 'Browse Courses',
      href: '/#courses',
      highlighted: false,
    },
    {
      id: 'pro',
      audienceAr: 'للمتعلمين الطموحين في عدة مسارات',
      audienceEn: 'For learners advancing across multiple tracks',
      nameAr: 'الاشتراك الشامل Pro',
      nameEn: 'All-Access Pro Membership',
      priceMonthly: 39,
      priceAnnual: 29,
      unitAr: billing === 'annual' ? 'شهرياً (يُدفع سنوياً)' : 'شهرياً',
      unitEn: billing === 'annual' ? 'per month (billed annually)' : 'per month',
      descAr: 'وصول غير محدود لجميع الدورات الحالية والمستقبلية، المسارات التعليمية، والشهادات الموثقة.',
      descEn: 'Unlimited access to all published courses, structured learning paths, and verified certificates.',
      featuresAr: [
        'وصول غير محدود إلى جميع الدورات والمسارات التعليمية',
        'إصدار غير محدود لشهادات PDF برقم تحقق فريد',
        'تتبع متزامن للتقدم عبر جميع الأجهزة واللغات',
        'أولوية الوصول للدورات والاختبارات التفاعلية الجديدة',
      ],
      featuresEn: [
        'Unlimited enrollment across all courses and learning paths',
        'Unlimited verifiable PDF completion certificates',
        'Synced progress tracking across desktop and mobile',
        'Early access to upcoming modules and interactive quizzes',
      ],
      ctaAr: 'جرّب العضوية كطالب',
      ctaEn: 'Preview Student Access',
      actionRole: 'STUDENT' as const,
      highlighted: true,
    },
    {
      id: 'academy',
      audienceAr: 'للمدربين المستقلين والأكاديميات الرقمية',
      audienceEn: 'For independent instructors & digital academies',
      nameAr: 'باقة استوديو الأكاديمية',
      nameEn: 'Academy & Instructor Studio',
      priceMonthly: 99,
      priceAnnual: 74,
      unitAr: billing === 'annual' ? 'شهرياً (يُدفع سنوياً)' : 'شهرياً',
      unitEn: billing === 'annual' ? 'per month (billed annually)' : 'per month',
      descAr: 'أطلق أكاديميتك الخاصة بمنشئ دورات بالسحب والإفلات، تحليلات المبيعات، وتصدير تقارير الطلاب.',
      descEn: 'Run your own branded academy with drag-and-drop authoring, revenue analytics, and CSV reporting.',
      featuresAr: [
        'إنشاء ونشر دورات غير محدودة بالسحب والإفلات',
        'لوحة تحليلات المبيعات وجداول TanStack Table مع تصدير CSV',
        'دعم ثنائي اللغة RTL/LTR وتكامل Stripe و Supabase',
        'إدارة أدوار الفريق (مدير / مدرب / طالب)',
      ],
      featuresEn: [
        'Unlimited courses with drag-and-drop chapter reordering',
        'Revenue analytics and TanStack Table CSV exports',
        'Full bilingual RTL/LTR UX plus Stripe & Supabase support',
        'Multi-role team governance (Admin / Instructor / Student)',
      ],
      ctaAr: 'افتح استوديو المدرب',
      ctaEn: 'Launch Instructor Studio',
      actionRole: 'INSTRUCTOR' as const,
      highlighted: false,
    },
  ];

  const comparisonRows = [
    {
      labelAr: 'عدد الدورات المتاحة',
      labelEn: 'Included courses',
      single: pick(locale, 'دورة واحدة', '1 course'),
      pro: pick(locale, 'جميع الدورات (غير محدود)', 'All courses (unlimited)'),
      academy: pick(locale, 'إنشاء ونشر غير محدود', 'Unlimited authored courses'),
    },
    {
      labelAr: 'شهادات إتمام PDF برقم تحقق',
      labelEn: 'Verifiable PDF certificates',
      single: pick(locale, 'شهادة للدورة', '1 per course'),
      pro: pick(locale, 'غير محدود', 'Unlimited'),
      academy: pick(locale, 'مخصصة بشعار الأكاديمية', 'Custom academy branding'),
    },
    {
      labelAr: 'منشئ الدورات بالسحب والإفلات',
      labelEn: 'Drag-and-drop course builder',
      single: null,
      pro: null,
      academy: pick(locale, 'مشمول بالكامل', 'Included'),
    },
    {
      labelAr: 'تصدير تقارير الطلاب بصيغة CSV',
      labelEn: 'Student roster CSV export',
      single: null,
      pro: null,
      academy: pick(locale, 'تصدير فوري UTF-8', 'Instant UTF-8 export'),
    },
    {
      labelAr: 'دعم قاعدة بيانات Supabase مخصصة',
      labelEn: 'Dedicated Supabase PostgreSQL',
      single: null,
      pro: null,
      academy: pick(locale, 'جاهز عبر Prisma ORM', 'Ready via Prisma ORM'),
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
          {pick(locale, 'العضويات وخطط الأكاديميات', 'Memberships & Academy Plans')}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {pick(
            locale,
            'تسعير واضح للمتعلمين الأفراد واستوديوهات المدربين',
            'Transparent pricing for individual learners and academies'
          )}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {pick(
            locale,
            'اختر شراء دورة واحدة مدى الحياة، أو اشترك في الوصول الشامل، أو أطلق أكاديميتك الخاصة. الأسعار أدناه افتراضية لأغراض العرض التقني.',
            'Purchase individual courses for life, unlock all-access membership, or run an instructor academy. All prices are fictional portfolio demo values.'
          )}
        </p>

        {/* Billing Cadence Segmented Switch */}
        <div className="mt-8 inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              billing === 'monthly'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {pick(locale, 'فوترة شهرية', 'Monthly Billing')}
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              billing === 'annual'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            {pick(locale, 'فوترة سنوية · وفّر 25%', 'Annual Billing · Save 25%')}
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = billing === 'annual' ? plan.priceAnnual : plan.priceMonthly;
          return (
            <div
              key={plan.id}
              className={`flex flex-col rounded-2xl border p-7 ${
                plan.highlighted
                  ? 'border-indigo-600 bg-white dark:border-indigo-500 dark:bg-slate-900'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'
              }`}
            >
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {pick(locale, plan.audienceAr, plan.audienceEn)}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                {pick(locale, plan.nameAr, plan.nameEn)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pick(locale, plan.descAr, plan.descEn)}
              </p>

              <div className="mt-6 flex items-baseline gap-2 border-y border-slate-100 py-5 dark:border-slate-800">
                <span className="font-mono text-4xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
                  ${price}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {pick(locale, plan.unitAr, plan.unitEn)}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                {pick(locale, plan.featuresAr, plan.featuresEn).map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {plan.actionRole ? (
                  <button
                    type="button"
                    onClick={() => switchDemoRole(plan.actionRole)}
                    className={`flex h-11 w-full items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors ${
                      plan.highlighted
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                        : 'border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700'
                    }`}
                  >
                    {pick(locale, plan.ctaAr, plan.ctaEn)}
                  </button>
                ) : (
                  <Link
                    href={plan.href ?? '/#courses'}
                    prefetch
                    className="flex h-11 w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                  >
                    {pick(locale, plan.ctaAr, plan.ctaEn)}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Comparison Matrix */}
      <section className="mt-16 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
            {pick(locale, 'مقارنة تفصيلية للمزايا والحدود', 'Detailed Capability & Limit Comparison')}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-400">
                <th className="px-6 py-3.5 text-start">{pick(locale, 'الميزة', 'Capability')}</th>
                <th className="px-6 py-3.5 text-start">{pick(locale, 'دورة فردية', 'Single Course')}</th>
                <th className="px-6 py-3.5 text-start text-indigo-600 dark:text-indigo-400">
                  {pick(locale, 'الاشتراك الشامل Pro', 'All-Access Pro')}
                </th>
                <th className="px-6 py-3.5 text-start">{pick(locale, 'استوديو الأكاديمية', 'Academy Studio')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {comparisonRows.map((row) => (
                <tr key={row.labelEn} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                    {pick(locale, row.labelAr, row.labelEn)}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                    {row.single ?? <Minus className="h-4 w-4 text-slate-300 dark:text-slate-600" />}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    {row.pro ?? <Minus className="h-4 w-4 text-slate-300 dark:text-slate-600" />}
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                    {row.academy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
