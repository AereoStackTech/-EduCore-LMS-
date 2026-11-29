'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  BarChart3,
  DollarSign,
  Layers,
  ShieldAlert,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { usePreferences } from './providers';
import { InstructorCourseBuilder } from './instructor-course-builder';
import { InstructorAnalyticsCharts } from './instructor-analytics-charts';
import { InstructorStudentsTable } from './instructor-students-table';
import { pick } from '@/lib/i18n';
import type { CourseRecord, RevenuePoint, StudentRosterRow } from '@/lib/types';

interface InstructorStudioViewProps {
  authorized: boolean;
  userName?: string;
  userRole?: string;
  courses: CourseRecord[];
  roster: StudentRosterRow[];
  revenueSeries: RevenuePoint[];
  stats: {
    totalRevenue: number;
    totalEnrollments: number;
    avgCompletionRate: number;
    certificatesIssued: number;
  };
}

export function InstructorStudioView({
  authorized,
  userName,
  userRole,
  courses,
  roster,
  revenueSeries,
  stats,
}: InstructorStudioViewProps) {
  const { locale, switchDemoRole, switchingRole } = usePreferences();
  const [activeTab, setActiveTab] = useState<'builder' | 'analytics' | 'students'>(
    'builder'
  );

  if (!authorized) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
            {pick(locale, 'استوديو المدرب مخصص لصلاحيات المدرب والمدير', 'Instructor Studio Requires Instructor Access')}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {pick(
              locale,
              'تم تفعيل حماية الصلاحيات (RBAC) على الخادم. يمكنك التبديل فوراً إلى حساب المدرب التجريبي بنقرة واحدة لتجربة السحب والإفلات وتقارير CSV.',
              'Server-side RBAC restricts this workspace to Instructor and Admin roles. Switch to the Demo Instructor session in one click to test drag-and-drop authoring and CSV exports.'
            )}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              disabled={switchingRole !== null}
              onClick={() => switchDemoRole('INSTRUCTOR', '/instructor')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <UserCheck className="h-4 w-4" />
              <span>
                {switchingRole === 'INSTRUCTOR'
                  ? pick(locale, 'جاري تفعيل دور المدرب...', 'Switching to Instructor...')
                  : pick(locale, 'تبديل فوري إلى دور المدرب', 'Switch to Instructor Demo')}
              </span>
            </button>
            <Link
              href="/login"
              prefetch
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              {pick(locale, 'صفحة تسجيل الدخول', 'Sign In Page')}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const kpis = [
    {
      label: pick(locale, 'إجمالي الإيرادات (6 أشهر)', 'Total Revenue (6 mo)'),
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: <DollarSign className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />,
    },
    {
      label: pick(locale, 'إجمالي التسجيلات', 'Total Enrollments'),
      value: stats.totalEnrollments.toLocaleString(),
      icon: <Users className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />,
    },
    {
      label: pick(locale, 'متوسط إتمام الطلاب', 'Avg. Completion Rate'),
      value: `${stats.avgCompletionRate}%`,
      icon: <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      label: pick(locale, 'الشهادات الصادرة', 'Certificates Issued'),
      value: stats.certificatesIssued.toLocaleString(),
      icon: <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Studio Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {pick(locale, 'استوديو المدرب وإدارة المناهج', 'Instructor Studio & Curriculum Operations')}
            {userName ? ` · ${userName} (${userRole})` : ''}
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {pick(locale, 'إدارة الدورات، المبيعات، وتقدم الطلاب', 'Author courses, monitor sales & track completion')}
          </h1>
        </div>

        {/* Workspace Section Tabs */}
        <div
          role="tablist"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'builder'}
            onClick={() => setActiveTab('builder')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'builder'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{pick(locale, 'منشئ الدورات (سحب وإفلات)', 'Course Builder')}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'analytics'}
            onClick={() => setActiveTab('analytics')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>{pick(locale, 'رسوم المبيعات', 'Sales Charts')}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'students'}
            onClick={() => setActiveTab('students')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'students'
                ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>{pick(locale, 'جدول الطلاب وتصدير CSV', 'Students & CSV')}</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{kpi.label}</span>
              {kpi.icon}
            </div>
            <p className="mt-3 font-mono text-2xl font-bold tracking-tight text-slate-950 dark:text-white tabular-nums">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Active Studio Panel */}
      <div className="mt-8">
        {activeTab === 'builder' && (
          <InstructorCourseBuilder initialCourses={courses} />
        )}
        {activeTab === 'analytics' && (
          <InstructorAnalyticsCharts series={revenueSeries} />
        )}
        {activeTab === 'students' && <InstructorStudentsTable rows={roster} />}
      </div>
    </main>
  );
}
