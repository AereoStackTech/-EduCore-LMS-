'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Circle,
  Download,
  FileText,
  Globe,
  GraduationCap,
  ListTree,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Sun,
  X,
} from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';
import type { CertificateRecord, CourseRecord, LessonRecord } from '@/lib/types';

interface LessonPlayerViewProps {
  course: CourseRecord;
  initialCompletedIds: string[];
  initialCertificate: CertificateRecord | null;
  requiresSignIn: boolean;
  learnerName?: string;
}

export function LessonPlayerView({
  course,
  initialCompletedIds,
  initialCertificate,
  requiresSignIn,
  learnerName,
}: LessonPlayerViewProps) {
  const { locale, theme, toggleLocale, toggleTheme, switchDemoRole, switchingRole } =
    usePreferences();

  const flatLessons = useMemo(
    () =>
      course.chapters.flatMap((chapter) =>
        chapter.lessons.map((lesson) => ({ chapter, lesson }))
      ),
    [course.chapters]
  );

  const firstUnfinished = useMemo(() => {
    const found = flatLessons.find(
      (entry) => !initialCompletedIds.includes(entry.lesson.id)
    );
    return found?.lesson.id ?? flatLessons[0]?.lesson.id ?? '';
  }, [flatLessons, initialCompletedIds]);

  const [activeLessonId, setActiveLessonId] = useState<string>(firstUnfinished);
  const [completedIds, setCompletedIds] = useState<string[]>(initialCompletedIds);
  const [certificate, setCertificate] = useState<CertificateRecord | null>(
    initialCertificate
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'resources'>('overview');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;
  const NextArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  if (requiresSignIn) {
    return (
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-slate-950 dark:text-white">
            {pick(locale, 'ادخل إلى غرفة الدراسة المركّزة', 'Enter the Distraction-Free Study Room')}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {pick(
              locale,
              'لحفظ تقدمك اللحظي وإصدار شهادة PDF باسمك، فعّل جلسة الطالب التجريبية بنقرة واحدة أو سجّل الدخول.',
              'Activate the 1-click Student Demo session or sign in to save lesson progress and unlock your PDF certificate.'
            )}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              disabled={switchingRole !== null}
              onClick={() => switchDemoRole('STUDENT', `/learn/${course.id}`)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Play className="h-4 w-4" />
              <span>
                {switchingRole === 'STUDENT'
                  ? pick(locale, 'جاري الدخول...', 'Starting Session...')
                  : pick(locale, 'دخول فوري كطالب تجريبي', 'Enter Student Demo Instantly')}
              </span>
            </button>
            <Link
              href={`/courses/${course.slug}`}
              prefetch
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
            >
              {pick(locale, 'العودة لصفحة الدورة', 'Course Overview')}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const activeIndex = flatLessons.findIndex((e) => e.lesson.id === activeLessonId);
  const currentEntry = flatLessons[activeIndex] ?? flatLessons[0];
  const currentLesson: LessonRecord | undefined = currentEntry?.lesson;
  const totalLessons = flatLessons.length;
  const completedCount = completedIds.length;
  const progressPercent =
    totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);
  const isCurrentCompleted = currentLesson
    ? completedIds.includes(currentLesson.id)
    : false;

  const handleSpeedChange = (rate: number) => {
    setPlaybackRate(rate);
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
  };

  const handleToggleComplete = async () => {
    if (!currentLesson) return;
    const nextState = !isCurrentCompleted;
    setUpdatingId(currentLesson.id);

    // Optimistic update
    setCompletedIds((prev) =>
      nextState
        ? Array.from(new Set([...prev, currentLesson.id]))
        : prev.filter((id) => id !== currentLesson.id)
    );

    try {
      const res = await fetch(`/api/courses/${course.id}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: currentLesson.id,
          isCompleted: nextState,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setCompletedIds(data.completedLessonIds ?? []);
        if (data.certificate) {
          setCertificate(data.certificate);
        }
        // Auto-advance to next lesson if user just completed and another lesson exists
        if (nextState && activeIndex >= 0 && activeIndex < flatLessons.length - 1) {
          const nextLesson = flatLessons[activeIndex + 1]?.lesson;
          if (nextLesson && !data.completedLessonIds.includes(nextLesson.id)) {
            setActiveLessonId(nextLesson.id);
          }
        }
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const renderCurriculumTree = (onSelect?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-900 dark:text-white">
            {pick(locale, 'منهج الدورة', 'Course Curriculum')}
          </span>
          <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
            {progressPercent}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
          {completedCount} / {totalLessons}{' '}
          {pick(locale, 'دروس مكتملة', 'lessons completed')}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {course.chapters.map((chapter, chIdx) => (
          <div key={chapter.id} className="space-y-1">
            <p className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {chIdx + 1}. {pick(locale, chapter.titleAr, chapter.titleEn)}
            </p>
            <ul className="space-y-1">
              {chapter.lessons.map((lesson) => {
                const done = completedIds.includes(lesson.id);
                const active = lesson.id === activeLessonId;
                return (
                  <li key={lesson.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveLessonId(lesson.id);
                        onSelect?.();
                      }}
                      className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs transition-colors ${
                        active
                          ? 'bg-indigo-50 font-semibold text-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="leading-snug">
                          {pick(locale, lesson.titleAr, lesson.titleEn)}
                        </p>
                        <p className="mt-0.5 font-mono text-[11px] text-slate-400 tabular-nums">
                          {lesson.durationMin} {pick(locale, 'د', 'min')}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Certificate Unlock Footer inside Sidebar */}
      <div className="border-t border-slate-200 p-3.5 dark:border-slate-800">
        {progressPercent === 100 && certificate ? (
          <Link
            href={`/certificates/${certificate.id}`}
            prefetch
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Award className="h-4 w-4" />
            <span>{pick(locale, 'تحميل شهادة الإتمام PDF', 'Download PDF Certificate')}</span>
          </Link>
        ) : (
          <div className="rounded-xl bg-slate-100/80 p-3 text-xs text-slate-600 dark:bg-slate-900 dark:text-slate-400">
            <p className="font-medium text-slate-800 dark:text-slate-200">
              {pick(locale, 'شهادة الإتمام الرقمية', 'Completion Certificate')}
            </p>
            <p className="mt-0.5 text-[11px] tabular-nums">
              {pick(
                locale,
                `أكمل ${totalLessons - completedCount} دروس متبقية لإصدار شهادة PDF تلقائياً.`,
                `Complete ${totalLessons - completedCount} remaining lesson(s) to unlock your PDF certificate.`
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] dark:bg-[#0B1120]">
      {/* Compact Distraction-Free Study Header (h-14) */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-[#0B1120]">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/courses/${course.slug}`}
            prefetch
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <BackArrow className="h-4 w-4" />
            <span className="hidden sm:inline">{pick(locale, 'خروج', 'Exit')}</span>
          </Link>

          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            aria-label={pick(locale, 'إظهار أو إخفاء شجرة الدروس', 'Toggle curriculum sidebar')}
            className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-4 w-4" />
            ) : (
              <PanelLeftOpen className="h-4 w-4" />
            )}
          </button>

          <h1 className="truncate text-sm font-semibold text-slate-950 dark:text-white">
            {pick(locale, course.titleAr, course.titleEn)}
          </h1>
        </div>

        {/* Right Controls: Progress + Mobile Drawer + Utilities */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-2.5 pe-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {progressPercent}%
            </span>
          </div>

          {progressPercent === 100 && certificate && (
            <Link
              href={`/certificates/${certificate.id}`}
              prefetch
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
            >
              <Award className="h-4 w-4" />
              <span>{pick(locale, 'الشهادة PDF', 'PDF Certificate')}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-100 lg:hidden whitespace-nowrap"
          >
            <ListTree className="h-4 w-4" />
            <span>{pick(locale, 'المنهج', 'Modules')}</span>
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={pick(locale, 'تبديل اللغة', 'Switch language')}
            className="inline-flex h-9 items-center gap-1 rounded-lg px-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">{locale === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={pick(locale, 'تبديل السمة', 'Toggle theme')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Split Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Collapsible Curriculum Sidebar */}
        {sidebarOpen && (
          <aside className="hidden w-80 shrink-0 border-e border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950/60 lg:block">
            {renderCurriculumTree()}
          </aside>
        )}

        {/* Video & Lesson Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
            {/* 100% Completion Certificate Banner */}
            {progressPercent === 100 && certificate && (
              <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="text-sm font-bold text-emerald-950 dark:text-emerald-100">
                      {pick(
                        locale,
                        `تهانينا${learnerName ? ` ${learnerName}` : ''}! أتممت الدورة بنسبة 100%`,
                        `Congratulations${learnerName ? `, ${learnerName}` : ''}! You completed 100% of this course`
                      )}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-300 font-mono tabular-nums">
                      {pick(locale, 'رقم التحقق:', 'Verification ID:')} {certificate.verificationCode}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/certificates/${certificate.id}`}
                  prefetch
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
                >
                  <Award className="h-4 w-4" />
                  <span>{pick(locale, 'عرض وتحميل الشهادة PDF', 'View & Download PDF')}</span>
                </Link>
              </div>
            )}

            {/* Responsive Video Player */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-800">
              <div className="relative aspect-video w-full">
                {currentLesson && (
                  <video
                    key={currentLesson.id}
                    ref={videoRef}
                    src={currentLesson.videoUrl}
                    controls
                    playsInline
                    poster={course.imageUrl}
                    className="h-full w-full"
                  />
                )}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs text-slate-300">
                <span className="truncate">
                  {currentEntry
                    ? pick(locale, currentEntry.chapter.titleAr, currentEntry.chapter.titleEn)
                    : ''}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-slate-400">{pick(locale, 'السرعة:', 'Speed:')}</span>
                  {[1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => handleSpeedChange(rate)}
                      className={`rounded px-2 py-0.5 font-mono text-[11px] tabular-nums transition-colors ${
                        playbackRate === rate
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Lesson Title + Primary "Complete Lesson" Action Bar */}
            {currentLesson && (
              <div className="mt-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {pick(
                      locale,
                      `الدرس ${activeIndex + 1} من ${totalLessons} · ${currentLesson.durationMin} دقيقة`,
                      `Lesson ${activeIndex + 1} of ${totalLessons} · ${currentLesson.durationMin} min`
                    )}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white sm:text-2xl">
                    {pick(locale, currentLesson.titleAr, currentLesson.titleEn)}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    disabled={updatingId === currentLesson.id}
                    onClick={handleToggleComplete}
                    className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors whitespace-nowrap ${
                      isCurrentCompleted
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    <span>
                      {isCurrentCompleted
                        ? pick(locale, 'تم إكمال الدرس', 'Completed')
                        : pick(locale, 'إكمال الدرس', 'Complete Lesson')}
                    </span>
                  </button>

                  {activeIndex < flatLessons.length - 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveLessonId(flatLessons[activeIndex + 1].lesson.id)
                      }
                      className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 whitespace-nowrap"
                    >
                      <span>{pick(locale, 'الدرس التالي', 'Next')}</span>
                      <NextArrow className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Tabs: Lesson Overview vs Attachments */}
            {currentLesson && (
              <div className="mt-6">
                <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 w-fit dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      activeTab === 'overview'
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {pick(locale, 'ملخص الدرس والنقاط الأساسية', 'Lesson Notes & Takeaways')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('resources')}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors tabular-nums ${
                      activeTab === 'resources'
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {pick(locale, 'المرفقات', 'Attachments')} ({currentLesson.attachments.length})
                  </button>
                </div>

                {activeTab === 'overview' ? (
                  <div className="mt-5 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {pick(locale, currentLesson.summaryAr, currentLesson.summaryEn)}
                    </p>
                    {currentLesson.keyTakeawaysAr.length > 0 && (
                      <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                        <h3 className="text-xs font-semibold text-slate-900 dark:text-white">
                          {pick(locale, 'أبرز نقاط التطبيق العملي', 'Key Practical Takeaways')}
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                          {pick(
                            locale,
                            currentLesson.keyTakeawaysAr,
                            currentLesson.keyTakeawaysEn
                          ).map((point) => (
                            <li key={point} className="flex items-start gap-2.5">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                    {currentLesson.attachments.length === 0 ? (
                      <div className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                        {pick(
                          locale,
                          'لا توجد ملفات مرفقة لهذا الدرس.',
                          'No downloadable attachments for this lesson.'
                        )}
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                        {currentLesson.attachments.map((att) => (
                          <li
                            key={att.id}
                            className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                          >
                            <div className="flex items-center gap-3">
                              <FileText className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                              <div>
                                <p className="text-sm font-medium text-slate-900 dark:text-white">
                                  {pick(locale, att.nameAr, att.nameEn)}
                                </p>
                                <p className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                  {att.fileType} · {att.fileSize}
                                </p>
                              </div>
                            </div>
                            <a
                              href={att.url}
                              download
                              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>{pick(locale, 'تحميل الملف', 'Download')}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Collapsible Curriculum Drawer */}
      {mobileDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[85%] max-w-xs flex-col bg-white shadow-2xl dark:bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-950 dark:text-white">
                {pick(locale, 'شجرة الوحدات والدروس', 'Curriculum Tree')}
              </span>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label={pick(locale, 'إغلاق المنهج', 'Close curriculum drawer')}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              {renderCurriculumTree(() => setMobileDrawerOpen(false))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
