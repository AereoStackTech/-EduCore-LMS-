'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { Globe, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { usePreferences } from './providers';
import { dictionary, pick } from '@/lib/i18n';

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { locale, theme, toggleLocale, toggleTheme } = usePreferences();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = dictionary[locale];

  // Hide global marketing header inside distraction-free lesson player
  if (pathname?.startsWith('/learn/')) {
    return null;
  }

  const navItems = [
    { href: '/#courses', label: t.nav.courses },
    { href: '/pricing', label: t.nav.pricing },
    { href: '/blog', label: t.nav.blog },
    { href: '/instructor', label: t.nav.studio },
  ];

  const primaryHref = session?.user
    ? session.user.role === 'INSTRUCTOR' || session.user.role === 'ADMIN'
      ? '/instructor'
      : '/learn/course-fullstack'
    : '/login';

  const primaryLabel = session?.user
    ? session.user.role === 'INSTRUCTOR' || session.user.role === 'ADMIN'
      ? t.nav.studio
      : t.nav.dashboard
    : t.nav.signIn;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1120]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          href="/"
          prefetch
          className="font-display text-lg font-bold tracking-tight text-slate-950 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400 whitespace-nowrap shrink-0"
        >
          {t.brand}
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label={pick(locale, 'التنقل الرئيسي', 'Primary navigation')}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {navItems.map((item) => {
            const active =
              item.href !== '/#courses' && pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 dark:hover:text-white ${
                  active
                    ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                    : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Utilities + Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={pick(locale, 'تبديل اللغة إلى الإنجليزية', 'Switch language to Arabic')}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white whitespace-nowrap shrink-0"
          >
            <Globe className="h-4 w-4" />
            <span>{locale === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={pick(locale, 'تبديل الوضع الفاتح والداكن', 'Toggle light and dark theme')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white shrink-0"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {session?.user && (
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/' })}
              aria-label={pick(locale, 'تسجيل الخروج', 'Sign out')}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white shrink-0"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}

          <Link
            href={primaryHref}
            prefetch
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-indigo-500 dark:hover:bg-indigo-400 whitespace-nowrap shrink-0"
          >
            {primaryLabel}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={pick(locale, 'فتح القائمة', 'Toggle menu')}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-[#0B1120] md:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <Link
                href={primaryHref}
                prefetch
                onClick={() => setMobileOpen(false)}
                className="flex h-11 flex-1 items-center justify-center rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                {primaryLabel}
              </Link>
              {session?.user && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    signOut({ callbackUrl: '/' });
                  }}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  {pick(locale, 'خروج', 'Sign Out')}
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
