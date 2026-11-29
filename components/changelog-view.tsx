'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';
import type { ChangelogEntry } from '@/lib/types';

export function ChangelogView({ entries }: { entries: ChangelogEntry[] }) {
  const { locale } = usePreferences();

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
          {pick(locale, 'سجل التحديثات والإصدارات', 'Platform Changelog & Releases')}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {pick(locale, 'تطورات منصة لومينا ليرن', 'What is new in LuminaLearn LMS')}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          {pick(
            locale,
            'توثيق متسلسل لأبرز التحسينات في مشغل الدروس، استوديو المدرب، ومعمارية البيانات السحابية.',
            'Chronological release notes documenting improvements across the lesson player, Instructor Studio, and data layer.'
          )}
        </p>
      </div>

      <div className="mt-12 space-y-8">
        {entries.map((entry) => (
          <section
            key={entry.version}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-400">
                {entry.version}
              </span>
              <span aria-hidden="true">·</span>
              <span>{entry.date}</span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
              {pick(locale, entry.titleAr, entry.titleEn)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {pick(locale, entry.summaryAr, entry.summaryEn)}
            </p>
            <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
              {pick(locale, entry.changesAr, entry.changesEn).map((change) => (
                <li key={change} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{change}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
