'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { usePreferences } from './providers';
import { dictionary, pick } from '@/lib/i18n';

export function SiteFooter() {
  const pathname = usePathname();
  const { locale } = usePreferences();
  const t = dictionary[locale];

  if (pathname?.startsWith('/learn/')) {
    return null;
  }

  return (
    <footer className="no-print border-t border-slate-200 bg-white dark:border-slate-800/90 dark:bg-[#0B1120]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              prefetch
              className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white"
            >
              {t.brand}
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.footer.disclaimer}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.footer.platform}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/#courses" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.courses}
                </Link>
              </li>
              <li>
                <Link href="/pricing" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.pricing}
                </Link>
              </li>
              <li>
                <Link href="/instructor" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.studio}
                </Link>
              </li>
              <li>
                <Link href="/onboarding" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {pick(locale, 'معالج الإعداد', 'Onboarding')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.footer.resources}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/blog" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.nav.blog}
                </Link>
              </li>
              <li>
                <Link href="/changelog" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.footer.changelog}
                </Link>
              </li>
              <li>
                <Link href="/certificates/cert-demo-100" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {pick(locale, 'نموذج شهادة PDF', 'Sample PDF Certificate')}
                </Link>
              </li>
              <li>
                <Link href="/login" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {pick(locale, 'مبدّل الأدوار التجريبي', 'Demo Role Switcher')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/privacy" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terms" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link href="/refund" prefetch className="hover:text-indigo-600 dark:hover:text-indigo-400">
                  {t.footer.refund}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center">
          <p>{t.footer.rights}</p>
          <p className="tabular-nums">
            {pick(
              locale,
              'Next.js 15 · Prisma ORM · NextAuth.js · Supabase PostgreSQL',
              'Next.js 15 · Prisma ORM · NextAuth.js · Supabase PostgreSQL'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
