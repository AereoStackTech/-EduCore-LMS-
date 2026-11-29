'use client';

import React, { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { SessionProvider, signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import type { Locale, Role } from '@/lib/types';

type Theme = 'light' | 'dark';

interface PreferencesContextValue {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  switchingRole: Role | null;
  switchDemoRole: (role: Role, redirectTo?: string) => Promise<void>;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const listeners = new Set<() => void>();

function subscribePrefs(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notifyPrefs() {
  listeners.forEach((l) => l());
}

function getLocaleSnapshot(): Locale {
  try {
    const v = window.localStorage.getItem('lumina_locale');
    return v === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function getThemeSnapshot(): Theme {
  try {
    const v = window.localStorage.getItem('lumina_theme');
    return v === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function PreferencesInner({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const locale = useSyncExternalStore<Locale>(subscribePrefs, getLocaleSnapshot, () => 'ar');
  const theme = useSyncExternalStore<Theme>(subscribePrefs, getThemeSnapshot, () => 'light');
  const [switchingRole, setSwitchingRole] = useState<Role | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem('lumina_locale', next);
    } catch {
      // Ignore storage access restrictions
    }
    notifyPrefs();
  }, []);

  const toggleLocale = useCallback(() => {
    const current = getLocaleSnapshot();
    setLocale(current === 'ar' ? 'en' : 'ar');
  }, [setLocale]);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem('lumina_theme', next);
    } catch {
      // Ignore storage access restrictions
    }
    notifyPrefs();
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    setTheme(current === 'light' ? 'dark' : 'light');
  }, [setTheme]);

  const switchDemoRole = useCallback(
    async (role: Role, redirectTo?: string) => {
      setSwitchingRole(role);
      try {
        const res = await signIn('credentials', {
          demoRole: role,
          redirect: false,
        });
        if (!res?.error) {
          const target =
            redirectTo ??
            (role === 'STUDENT' ? '/learn/course-fullstack' : '/instructor');
          router.push(target);
          router.refresh();
        }
      } finally {
        setSwitchingRole(null);
      }
    },
    [router]
  );

  return (
    <PreferencesContext.Provider
      value={{
        locale,
        theme,
        setLocale,
        toggleLocale,
        setTheme,
        toggleTheme,
        switchingRole,
        switchDemoRole,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <PreferencesInner>{children}</PreferencesInner>
    </SessionProvider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within AppProviders');
  }
  return ctx;
}
