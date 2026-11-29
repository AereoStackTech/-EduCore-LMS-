'use client';

import React, { useMemo, useState } from 'react';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, Download, Search, Users } from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';
import type { StudentRosterRow } from '@/lib/types';

export function InstructorStudentsTable({ rows }: { rows: StudentRosterRow[] }) {
  const { locale } = usePreferences();
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'progressPercent', desc: true },
  ]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'active'>('all');

  const filteredData = useMemo(() => {
    const q = globalFilter.trim().toLowerCase();
    return rows.filter((row) => {
      if (statusFilter === 'completed' && row.progressPercent < 100) return false;
      if (statusFilter === 'active' && row.progressPercent >= 100) return false;
      if (!q) return true;
      return (
        row.studentNameAr.toLowerCase().includes(q) ||
        row.studentNameEn.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.courseTitleAr.toLowerCase().includes(q) ||
        row.courseTitleEn.toLowerCase().includes(q)
      );
    });
  }, [rows, globalFilter, statusFilter]);

  const columns = useMemo<ColumnDef<StudentRosterRow>[]>(
    () => [
      {
        accessorKey: locale === 'ar' ? 'studentNameAr' : 'studentNameEn',
        header: pick(locale, 'الطالب', 'Student'),
        cell: ({ row }) => (
          <div>
            <p className="font-medium text-slate-950 dark:text-white">
              {pick(locale, row.original.studentNameAr, row.original.studentNameEn)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {row.original.email}
            </p>
          </div>
        ),
      },
      {
        accessorKey: locale === 'ar' ? 'courseTitleAr' : 'courseTitleEn',
        header: pick(locale, 'الدورة المسجلة', 'Enrolled Course'),
        cell: ({ row }) => (
          <span className="text-slate-700 dark:text-slate-300">
            {pick(locale, row.original.courseTitleAr, row.original.courseTitleEn)}
          </span>
        ),
      },
      {
        accessorKey: 'progressPercent',
        header: pick(locale, 'نسبة الإنجاز', 'Completion'),
        cell: ({ row }) => {
          const pct = row.original.progressPercent;
          return (
            <div className="flex items-center gap-3 min-w-[140px]">
              <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${
                    pct === 100 ? 'bg-emerald-500' : 'bg-indigo-600 dark:bg-indigo-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                {pct}% ({row.original.completedLessons}/{row.original.totalLessons})
              </span>
            </div>
          );
        },
      },
      {
        accessorKey: 'certificateIssued',
        header: pick(locale, 'الشهادة', 'Certificate'),
        cell: ({ row }) =>
          row.original.certificateIssued ? (
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {pick(locale, 'صادرة (PDF)', 'Issued (PDF)')}
            </span>
          ) : (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {pick(locale, 'قيد الدراسة', 'In Progress')}
            </span>
          ),
      },
      {
        accessorKey: 'amountPaid',
        header: pick(locale, 'المبلغ', 'Paid'),
        cell: ({ row }) => (
          <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums">
            ${row.original.amountPaid}
          </span>
        ),
      },
      {
        accessorKey: 'enrolledAt',
        header: pick(locale, 'تاريخ الالتحاق', 'Enrolled'),
        cell: ({ row }) => (
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {row.original.enrolledAt}
          </span>
        ),
      },
    ],
    [locale]
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const handleExportCsv = () => {
    const headers = [
      'Student Name (AR)',
      'Student Name (EN)',
      'Email',
      'Course',
      'Completed Lessons',
      'Total Lessons',
      'Progress %',
      'Certificate Issued',
      'Amount Paid (USD)',
      'Enrolled Date',
    ];

    const escapeCsv = (val: string | number | boolean) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const lines = [
      headers.map(escapeCsv).join(','),
      ...filteredData.map((r) =>
        [
          r.studentNameAr,
          r.studentNameEn,
          r.email,
          r.courseTitleEn,
          r.completedLessons,
          r.totalLessons,
          `${r.progressPercent}%`,
          r.certificateIssued ? 'Yes' : 'No',
          r.amountPaid,
          r.enrolledAt,
        ]
          .map(escapeCsv)
          .join(',')
      ),
    ];

    // UTF-8 BOM ensures Arabic characters open cleanly in Excel
    const blob = new Blob(['\uFEFF' + lines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `luminalearn-students-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center dark:border-slate-800">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 start-3" />
          <input
            type="text"
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder={pick(locale, 'ابحث باسم الطالب أو البريد أو الدورة...', 'Search student, email, or course...')}
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 ps-9 pe-3 text-xs text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-950">
            {(
              [
                { id: 'all', ar: 'الكل', en: 'All' },
                { id: 'completed', ar: 'مكتمل 100%', en: '100% Done' },
                { id: 'active', ar: 'قيد التعلم', en: 'In Progress' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStatusFilter(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  statusFilter === opt.id
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {pick(locale, opt.ar, opt.en)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700 whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" />
            <span>{pick(locale, 'تصدير CSV', 'Export CSV')}</span>
          </button>
        </div>
      </div>

      {/* TanStack Table */}
      {table.getRowModel().rows.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <Users className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
            {pick(locale, 'لا توجد سجلات طلاب مطابقة', 'No matching student records')}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {pick(locale, 'عدّل عبارة البحث أو حالة التصفية لعرض جميع المسجلين.', 'Clear the filter or try another query.')}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr
                  key={headerGroup.id}
                  className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400"
                >
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-5 py-3.5 text-start">
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white whitespace-nowrap"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        <ArrowUpDown className="h-3.5 w-3.5 opacity-60" />
                      </button>
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-5 py-3.5">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
