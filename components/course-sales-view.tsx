'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  FileText,
  Lock,
  Play,
  PlayCircle,
  Star,
  Users,
  X,
} from 'lucide-react';
import { usePreferences } from './providers';
import { CourseImage } from './course-image';
import { pick } from '@/lib/i18n';
import type { CourseRecord, LessonRecord } from '@/lib/types';

interface CourseSalesViewProps {
  course: CourseRecord;
  isEnrolled: boolean;
}

export function CourseSalesView({ course, isEnrolled }: CourseSalesViewProps) {
  const router = useRouter();
  const { data: session } = useSession();
  const { locale } = usePreferences();

  const [openChapters, setOpenChapters] = useState<string[]>(
    course.chapters.map((ch) => ch.id)
  );
  const [previewLesson, setPreviewLesson] = useState<LessonRecord | null>(null);
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolledNow, setEnrolledNow] = useState(isEnrolled);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;
  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);

  const toggleChapter = (id: string) => {
    setOpenChapters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCheckout = async () => {
    setEnrolling(true);
    setCheckoutError(null);
    try {
      // If visitor is not yet signed in, seamlessly activate Student Demo session first
      if (!session?.user) {
        const authRes = await signIn('credentials', {
          demoRole: 'STUDENT',
          redirect: false,
        });
        if (authRes?.error) {
          setCheckoutError(
            pick(locale, 'يرجى تسجيل الدخول أولاً لإتمام التسجيل.', 'Please sign in first to enroll.')
          );
          return;
        }
      }

      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: course.id }),
      });

      if (!res.ok) {
        setCheckoutError(
          pick(locale, 'تعذر إتمام التسجيل حالياً. حاول مرة أخرى.', 'Checkout could not be completed. Please retry.')
        );
        return;
      }

      setEnrolledNow(true);
      router.push(`/learn/${course.id}`);
      router.refresh();
    } finally {
      setEnrolling(false);
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/#courses"
        prefetch
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
      >
        <BackArrow className="h-3.5 w-3.5" />
        <span>{pick(locale, 'العودة إلى جميع الدورات', 'Back to All Courses')}</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-10 lg:col-span-8">
          {/* Course Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span className="font-medium text-indigo-600 dark:text-indigo-400">
                {pick(locale, course.categoryAr, course.categoryEn)}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {course.level === 'BEGINNER'
                  ? pick(locale, 'مستوى مبتدئ', 'Beginner')
                  : course.level === 'INTERMEDIATE'
                  ? pick(locale, 'مستوى متوسط', 'Intermediate')
                  : pick(locale, 'مستوى متقدم', 'Advanced')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-slate-800 dark:text-slate-200">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {course.rating.toFixed(1)}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {course.studentsCount.toLocaleString()}{' '}
                {pick(locale, 'متدرب', 'learners')}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {pick(locale, course.titleAr, course.titleEn)}
            </h1>

            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {pick(locale, course.descriptionAr, course.descriptionEn)}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-slate-600 dark:text-slate-400">
              <span>
                {pick(locale, 'إعداد المدرب:', 'Instructor:')}{' '}
                <strong className="font-semibold text-slate-950 dark:text-white">
                  {pick(locale, course.instructorNameAr, course.instructorNameEn)}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>{pick(locale, course.instructorRoleAr, course.instructorRoleEn)}</span>
            </div>
          </header>

          {/* Learning Outcomes */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              {pick(locale, 'ماذا ستتقن في هذه الدورة؟', 'What you will master')}
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {pick(locale, course.outcomesAr, course.outcomesEn).map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Collapsible Curriculum Accordion with Free Previews */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                {pick(locale, 'المنهج الدراسي والوحدات', 'Course Curriculum')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {course.chapters.length} {pick(locale, 'وحدات', 'modules')} · {totalLessons}{' '}
                {pick(locale, 'دروس', 'lessons')} · {course.totalHours}{' '}
                {pick(locale, 'ساعة', 'hours')}
              </p>
            </div>

            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {course.chapters.map((chapter) => {
                const isOpen = openChapters.includes(chapter.id);
                return (
                  <div key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => toggleChapter(chapter.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-950 dark:text-white">
                          {pick(locale, chapter.titleAr, chapter.titleEn)}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {pick(locale, chapter.descriptionAr, chapter.descriptionEn)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {chapter.lessons.length} {pick(locale, 'دروس', 'lessons')}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-400 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <ul className="divide-y divide-slate-100 border-t border-slate-100 bg-slate-50/40 dark:divide-slate-800/80 dark:border-slate-800 dark:bg-slate-950/30">
                        {chapter.lessons.map((lesson) => {
                          const canPreview = lesson.isFree || enrolledNow;
                          return (
                            <li
                              key={lesson.id}
                              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {canPreview ? (
                                  <PlayCircle className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                                ) : (
                                  <Lock className="h-4 w-4 shrink-0 text-slate-400" />
                                )}
                                <span className="truncate text-slate-800 dark:text-slate-200">
                                  {pick(locale, lesson.titleAr, lesson.titleEn)}
                                </span>
                              </div>

                              <div className="flex items-center gap-4 shrink-0">
                                {lesson.isFree && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewLesson(lesson)}
                                    className="text-xs font-semibold text-indigo-600 underline-offset-4 hover:underline dark:text-indigo-400 whitespace-nowrap"
                                  >
                                    {pick(locale, 'معاينة مجانية', 'Free Preview')}
                                  </button>
                                )}
                                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                  {lesson.durationMin} {pick(locale, 'د', 'min')}
                                </span>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Sticky Purchase & Intro Video Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {/* Intro Video Preview */}
            <div className="relative aspect-[16/10] w-full bg-slate-950">
              {playingTrailer ? (
                <video
                  src={course.previewVideoUrl}
                  controls
                  autoPlay
                  playsInline
                  poster={course.imageUrl}
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <CourseImage
                    src={course.imageUrl}
                    alt={pick(locale, course.titleAr, course.titleEn)}
                    priority
                  />
                  <button
                    type="button"
                    onClick={() => setPlayingTrailer(true)}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/45 text-white transition-colors hover:bg-slate-950/35"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-indigo-600 shadow-lg">
                      <Play className="h-6 w-6 fill-current" />
                    </span>
                    <span className="mt-2.5 text-xs font-semibold">
                      {pick(locale, 'تشغيل الفيديو التعريفي', 'Watch Course Preview')}
                    </span>
                  </button>
                </>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-baseline gap-2.5 tabular-nums">
                <span className="font-mono text-3xl font-bold text-slate-950 dark:text-white">
                  ${course.price}
                </span>
                {course.originalPrice && (
                  <span className="font-mono text-sm text-slate-400 line-through">
                    ${course.originalPrice}
                  </span>
                )}
                <span className="ms-auto text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {pick(locale, 'وصول مدى الحياة', 'Lifetime Access')}
                </span>
              </div>

              {checkoutError && (
                <p className="mt-3 rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
                  {checkoutError}
                </p>
              )}

              <div className="mt-5 space-y-2.5">
                {enrolledNow ? (
                  <Link
                    href={`/learn/${course.id}`}
                    prefetch
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <Play className="h-4 w-4" />
                    <span>{pick(locale, 'الدخول إلى مشغل الدروس', 'Enter Lesson Player')}</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled={enrolling}
                    onClick={handleCheckout}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>
                      {enrolling
                        ? pick(locale, 'جاري فتح الدورة...', 'Unlocking Course...')
                        : pick(locale, 'اشترك الآن عبر Stripe (محاكاة فورية)', 'Buy Now via Stripe (Instant Demo)')}
                    </span>
                  </button>
                )}

                <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                  {pick(
                    locale,
                    'في وضع العرض التجريبي يتم تفعيل الدورة فوراً دون أي رسوم بنكية.',
                    'In Demo Mode enrollment unlocks immediately with zero real charges.'
                  )}
                </p>
              </div>

              <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span className="tabular-nums">
                    {course.totalHours} {pick(locale, 'ساعة محتوى عملي منظم', 'hours of structured lessons')}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-slate-400" />
                  <span>{pick(locale, 'مرفقات وملفات تطبيقية قابلة للتحميل', 'Downloadable blueprints & source files')}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{pick(locale, 'شهادة إتمام PDF تلقائية عند بلوغ 100%', 'Verifiable PDF certificate at 100% completion')}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-slate-400" />
                  <span className="tabular-nums">
                    {course.studentsCount.toLocaleString()} {pick(locale, 'متدرب مسجل', 'enrolled learners')}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Free Preview Lesson Modal */}
      {previewLesson && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {pick(locale, 'معاينة درس مجاني', 'Free Lesson Preview')}
                </p>
                <h3 className="mt-0.5 text-sm font-semibold text-slate-950 dark:text-white">
                  {pick(locale, previewLesson.titleAr, previewLesson.titleEn)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewLesson(null)}
                aria-label={pick(locale, 'إغلاق المعاينة', 'Close preview')}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-slate-950">
              <video
                src={previewLesson.videoUrl}
                controls
                autoPlay
                playsInline
                poster={course.imageUrl}
                className="h-full w-full"
              />
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pick(locale, previewLesson.summaryAr, previewLesson.summaryEn)}
              </p>
              <div className="mt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewLesson(null)}
                  className="h-10 rounded-lg border border-slate-200 px-4 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200"
                >
                  {pick(locale, 'إغلاق', 'Close')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewLesson(null);
                    handleCheckout();
                  }}
                  className="h-10 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
                >
                  {pick(locale, 'افتح كامل الدورة الآن', 'Unlock Full Course')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
