'use client';

import React from 'react';
import Link from 'next/link';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';

interface LegalSection {
  headingAr: string;
  headingEn: string;
  bodyAr: string;
  bodyEn: string;
}

interface LegalPageViewProps {
  titleAr: string;
  titleEn: string;
  updatedAt: string;
  introAr: string;
  introEn: string;
  sections: LegalSection[];
}

export function LegalPageView({
  titleAr,
  titleEn,
  updatedAt,
  introAr,
  introEn,
  sections,
}: LegalPageViewProps) {
  const { locale } = usePreferences();

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        <Link href="/privacy" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {pick(locale, 'الخصوصية', 'Privacy')}
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/terms" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {pick(locale, 'الشروط', 'Terms')}
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/refund" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
          {pick(locale, 'الاسترجاع', 'Refund')}
        </Link>
        <span aria-hidden="true">·</span>
        <span>
          {pick(locale, 'آخر تحديث:', 'Last updated:')} {updatedAt}
        </span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
        {pick(locale, titleAr, titleEn)}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {pick(locale, introAr, introEn)}
      </p>

      <div className="mt-10 space-y-8 border-t border-slate-200 pt-8 dark:border-slate-800">
        {sections.map((sec) => (
          <section key={sec.headingEn} className="space-y-2.5">
            <h2 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
              {pick(locale, sec.headingAr, sec.headingEn)}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {pick(locale, sec.bodyAr, sec.bodyEn)}
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
