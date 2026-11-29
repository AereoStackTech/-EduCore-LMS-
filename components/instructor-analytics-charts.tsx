'use client';

import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';
import type { RevenuePoint } from '@/lib/types';

export function InstructorAnalyticsCharts({ series }: { series: RevenuePoint[] }) {
  const { locale, theme } = usePreferences();

  const data = series.map((pt) => ({
    month: pick(locale, pt.monthAr, pt.monthEn),
    revenue: pt.revenue,
    enrollments: pt.enrollments,
  }));

  const gridStroke = theme === 'dark' ? '#1e293b' : '#e2e8f0';
  const tickFill = theme === 'dark' ? '#94a3b8' : '#64748b';
  const tooltipBg = theme === 'dark' ? '#0f172a' : '#ffffff';
  const tooltipBorder = theme === 'dark' ? '#1e293b' : '#e2e8f0';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Revenue Area Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5">
          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
            {pick(locale, 'إيرادات الدورات الشهرية (USD)', 'Monthly Course Revenue (USD)')}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {pick(locale, 'نمو المبيعات خلال آخر 6 أشهر (بيانات عرض افتراضية)', 'Six-month gross sales trajectory (demo dataset)')}
          </p>
        </div>

        <div className="h-72 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="luminaRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: tickFill, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: tickFill, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name={pick(locale, 'الإيرادات ($)', 'Revenue ($)')}
                stroke="#4f46e5"
                strokeWidth={2.5}
                fill="url(#luminaRevenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Enrollments Bar Chart */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5">
          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
            {pick(locale, 'التسجيلات الجديدة شهرياً', 'Monthly New Enrollments')}
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {pick(locale, 'عدد المتدربين المنضمين عبر المسارات والدورات الفردية', 'Learners joining via individual courses and Pro plans')}
          </p>
        </div>

        <div className="h-72 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: tickFill, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: tickFill, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Bar
                dataKey="enrollments"
                name={pick(locale, 'التسجيلات', 'Enrollments')}
                fill="#10b981"
                radius={[8, 8, 0, 0]}
                maxBarSize={42}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
