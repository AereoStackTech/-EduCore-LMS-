'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { usePreferences } from '@/components/providers';
import { pick } from '@/lib/i18n';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { locale } = usePreferences();

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-400">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <p className="font-mono text-sm font-medium text-slate-500 tabular-nums">500</p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
        {pick(locale, 'حدث خطأ غير متوقع أثناء العرض', 'Something went wrong loading this view')}
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {pick(
          locale,
          'تعمل المنصة بوضع بيانات ذاكرة مرن دون الحاجة لقاعدة بيانات. يمكنك إعادة المحاولة فوراً أو الرجوع للصفحة الرئيسية.',
          'LuminaLearn includes resilient zero-config recovery. Try reloading this view or return to the main catalog.'
        )}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{pick(locale, 'إعادة المحاولة', 'Try Again')}</span>
        </button>
        <Link
          href="/"
          prefetch
          className="inline-flex h-11 items-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          {pick(locale, 'الصفحة الرئيسية', 'Go Home')}
        </Link>
      </div>
    </main>
  );
}
