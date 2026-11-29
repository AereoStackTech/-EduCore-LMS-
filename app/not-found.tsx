'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { usePreferences } from '@/components/providers';
import { pick } from '@/lib/i18n';

export default function NotFoundPage() {
  const { locale } = usePreferences();
  const Arrow = locale === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-indigo-400">
        <Compass className="h-7 w-7" />
      </div>
      <p className="font-mono text-sm font-medium text-indigo-600 dark:text-indigo-400 tabular-nums">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
        {pick(locale, 'تعذّر العثور على هذه الصفحة', 'We could not find this page')}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {pick(
          locale,
          'قد يكون رابط الدورة أو المقال قد تغيّر، أو أن الصفحة غير متاحة حالياً. يمكنك العودة إلى الصفحة الرئيسية لاستكشاف جميع الدورات.',
          'The course, article, or resource link may have moved. Return home to explore the full LuminaLearn catalog.'
        )}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          prefetch
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          <Arrow className="h-4 w-4" />
          <span>{pick(locale, 'العودة إلى الرئيسية', 'Back to Home')}</span>
        </Link>
        <Link
          href="/login"
          prefetch
          className="inline-flex h-11 items-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {pick(locale, 'مبدّل الدخول التجريبي', 'Demo Role Switcher')}
        </Link>
      </div>
    </main>
  );
}
