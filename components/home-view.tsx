'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Database,
  GraduationCap,
  Layers,
  Play,
  Search,
  Sparkles,
  Star,
  UserCheck,
  X,
} from 'lucide-react';
import { usePreferences } from './providers';
import { CourseImage } from './course-image';
import { dictionary, pick } from '@/lib/i18n';
import type { CourseRecord, LearningPathRecord } from '@/lib/types';

interface HomeViewProps {
  courses: CourseRecord[];
  learningPaths: LearningPathRecord[];
}

export function HomeView({ courses, learningPaths }: HomeViewProps) {
  const { locale, switchDemoRole, switchingRole } = usePreferences();
  const t = dictionary[locale];
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const ForwardArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const categories = useMemo(
    () => [
      { slug: 'all', label: t.home.allCategories },
      { slug: 'fullstack', label: pick(locale, 'تطوير الويب', 'Full-Stack') },
      { slug: 'design', label: pick(locale, 'تصميم المنتجات', 'Product Design') },
      { slug: 'data', label: pick(locale, 'هندسة البيانات', 'Data Engineering') },
      { slug: 'cloud', label: pick(locale, 'السحابة', 'Cloud & DevOps') },
    ],
    [locale, t.home.allCategories]
  );

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesCat = category === 'all' || course.categorySlug === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        course.titleAr.toLowerCase().includes(q) ||
        course.titleEn.toLowerCase().includes(q) ||
        course.subtitleAr.toLowerCase().includes(q) ||
        course.subtitleEn.toLowerCase().includes(q) ||
        course.categoryAr.toLowerCase().includes(q) ||
        course.categoryEn.toLowerCase().includes(q)
      );
    });
  }, [courses, category, search]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('courses');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const testimonials = [
    {
      nameAr: 'ديمة القحطاني',
      nameEn: 'Deema Al-Qahtani',
      roleAr: 'مطورة واجهات أولى · استوديو مدار الرقمي',
      roleEn: 'Senior Frontend Developer · Madar Digital Studio',
      quoteAr:
        'كنت أتنقل بين ثلاث منصات غير مترابطة لمتابعة الدروس وتنزيل المرفقات. مع مشغل لومينا ليرن الهادئ، أنهيت مسار هندسة Next.js في ثلاثة أسابيع وحصلت على شهادة PDF برقم تحقق جاهز للمشاركة.',
      quoteEn:
        'I used to lose focus bouncing between cluttered video portals and external file folders. With LuminaLearn calm player, I finished the Next.js track in three weeks and exported my verifiable PDF certificate.',
    },
    {
      nameAr: 'م. بدر السبيعي',
      nameEn: 'Eng. Bader Al-Subaie',
      roleAr: 'مدرب مستقل في قواعد البيانات · أكاديمية أفق',
      roleEn: 'Independent Database Instructor · Ofoq Academy',
      quoteAr:
        'إعادة ترتيب الوحدات بالسحب والإفلات وتصدير جدول تقدم الطلاب بصيغة CSV وفّر عليّ أكثر من 6 ساعات أسبوعياً من المتابعة اليدوية.',
      quoteEn:
        'Reordering modules via drag-and-drop and exporting student completion tables to CSV saved me over 6 hours every week compared to manual spreadsheets.',
    },
    {
      nameAr: 'راكان العلي',
      nameEn: 'Rakan Al-Ali',
      roleAr: 'مهندس برمجيات · فريق نبراس التقني',
      roleEn: 'Software Engineer · Nibras Tech Team',
      quoteAr:
        'معاينة الدروس المجانية مباشرة من صفحة الدورة قبل الاشتراك منحتني ثقة كاملة بجودة الشرح والعمق العملي للمنهج.',
      quoteEn:
        'Being able to preview unlocked curriculum lessons right on the course sales page gave me complete clarity on teaching depth before enrolling.',
    },
  ];

  const proofMetrics = [
    {
      value: '3,805+',
      label: pick(locale, 'متدرب نشط في المسارات التقنية (عرض افتراضي)', 'Active learners across technical tracks (demo dataset)'),
    },
    {
      value: '91%',
      label: pick(locale, 'متوسط إتمام الوحدات في واجهة الدراسة الهادئة', 'Average module completion inside the calm study room'),
    },
    {
      value: '< 200ms',
      label: pick(locale, 'زمن تحديث التقدم والتنقل المسبق بين الصفحات', 'Prefetched route transitions and progress updates'),
    },
    {
      value: '100%',
      label: pick(locale, 'تشغيل فوري بدون إعداد مسبق مع جاهزية Supabase', 'Zero-config fallback ready for Supabase PostgreSQL'),
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Hero Copy & Search Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {t.hero.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-3xl font-bold leading-[1.18] tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-[3.15rem]">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                {t.hero.subtitle}
              </p>

              {/* Course Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 start-3.5" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    aria-label={t.hero.searchPlaceholder}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/70 ps-10 pe-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-900"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      aria-label={pick(locale, 'مسح البحث', 'Clear search')}
                      className="absolute top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 end-2.5 dark:hover:text-slate-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-indigo-500 dark:hover:bg-indigo-400 whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.searchAction}</span>
                  <ForwardArrow className="h-4 w-4" />
                </button>
              </form>

              {/* 1-Click Instant Demo Switcher Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  disabled={switchingRole !== null}
                  onClick={() => switchDemoRole('STUDENT', '/learn/course-fullstack')}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-300 hover:text-indigo-700 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500/60 dark:hover:text-indigo-300 whitespace-nowrap shrink-0"
                >
                  <GraduationCap className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span>
                    {switchingRole === 'STUDENT'
                      ? pick(locale, 'جاري الدخول كطالب...', 'Entering Student Demo...')
                      : t.hero.demoStudent}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={switchingRole !== null}
                  onClick={() => switchDemoRole('INSTRUCTOR', '/instructor')}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-300 hover:text-emerald-700 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-500/60 dark:hover:text-emerald-300 whitespace-nowrap shrink-0"
                >
                  <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {switchingRole === 'INSTRUCTOR'
                      ? pick(locale, 'جاري فتح الاستوديو...', 'Opening Instructor Studio...')
                      : t.hero.demoInstructor}
                  </span>
                </button>

                <Link
                  href="/certificates/cert-demo-100"
                  prefetch
                  className="inline-flex h-10 items-center gap-1.5 px-2 text-xs font-medium text-slate-600 underline-offset-4 hover:text-indigo-600 hover:underline dark:text-slate-400 dark:hover:text-indigo-400 whitespace-nowrap shrink-0"
                >
                  <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{pick(locale, 'معاينة شهادة PDF', 'Inspect Sample PDF Certificate')}</span>
                </Link>
              </div>
            </motion.div>

            {/* Hero Editorial Visual Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900 lg:min-h-[420px]">
                <CourseImage
                  src="/images/hero-academy.jpg"
                  alt={pick(
                    locale,
                    'بيئة تعلم رقمية هادئة ومنظمة في لومينا ليرن',
                    'Calm sunlit modern study workspace at LuminaLearn'
                  )}
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 text-white">
                  <p className="text-xs font-medium text-slate-200">
                    {pick(
                      locale,
                      'غرفة الدراسة المركّزة · تتبع لحظي للإنجاز',
                      'Distraction-Free Study Room · Live Completion Tracking'
                    )}
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {pick(
                      locale,
                      'هندسة تطبيقات الويب بـ Next.js 15 و Supabase',
                      'Full-Stack Web Architecture with Next.js 15 & Supabase'
                    )}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
                      <div className="h-full w-3/5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="font-mono text-xs font-medium text-emerald-300 tabular-nums">
                      60%
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-column Proof Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 dark:border-slate-800 lg:grid-cols-4">
            {proofMetrics.map((metric) => (
              <div key={metric.value} className="space-y-1">
                <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 dark:text-white tabular-nums">
                  {metric.value}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Learning Paths */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.home.pathsHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {t.home.pathsSub}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {learningPaths.map((path, idx) => (
            <Link
              key={path.id}
              href={`/courses/${path.courseSlugs[0]}`}
              prefetch
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-indigo-500/60"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">0{idx + 1}</span>
                  <span className="tabular-nums">
                    {path.coursesCount} {pick(locale, 'دورات', 'courses')} · {path.totalHours}{' '}
                    {t.home.hours}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-950 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                  {pick(locale, path.titleAr, path.titleEn)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pick(locale, path.descriptionAr, path.descriptionEn)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <span>{pick(locale, path.levelAr, path.levelEn)}</span>
                <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                  <span>{pick(locale, 'ابدأ المسار', 'Start Track')}</span>
                  <ForwardArrow className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestselling Courses Marketplace Grid */}
      <section
        id="courses"
        className="border-y border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-950/40"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                {t.home.coursesHeading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                {t.home.coursesSub}
              </p>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              role="tablist"
              aria-label={pick(locale, 'تصفية الدورات حسب المجال', 'Filter courses by category')}
              className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900"
            >
              {categories.map((cat) => {
                const active = category === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.slug)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <BookOpen className="mx-auto h-9 w-9 text-slate-400" />
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                {pick(locale, 'لا توجد دورات مطابقة لبحثك حالياً', 'No courses match your current search')}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {pick(
                  locale,
                  'جرّب كلمة بحث أخرى أو استعرض جميع المجالات المتاحة.',
                  'Try a different keyword or reset the track filter to browse all courses.'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                }}
                className="mt-5 inline-flex h-10 items-center rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                {pick(locale, 'إعادة ضبط الفلاتر', 'Reset Filters')}
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
              {filteredCourses.map((course) => {
                const lessonsCount = course.chapters.reduce(
                  (sum, ch) => sum + ch.lessons.length,
                  0
                );
                return (
                  <article
                    key={course.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/60"
                  >
                    <Link
                      href={`/courses/${course.slug}`}
                      prefetch
                      className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800"
                    >
                      <CourseImage
                        src={course.imageUrl}
                        alt={pick(locale, course.titleAr, course.titleEn)}
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      {/* Clean unboxed metadata with typographic separators */}
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="truncate">
                          {pick(locale, course.categoryAr, course.categoryEn)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums whitespace-nowrap">
                          {course.totalHours} {t.home.hours}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-0.5 font-medium text-slate-700 dark:text-slate-200 tabular-nums">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {course.rating.toFixed(1)}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-base font-semibold leading-snug text-slate-950 dark:text-white">
                        <Link
                          href={`/courses/${course.slug}`}
                          prefetch
                          className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          {pick(locale, course.titleAr, course.titleEn)}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {pick(locale, course.subtitleAr, course.subtitleEn)}
                      </p>

                      <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <span>
                          {pick(locale, course.instructorNameAr, course.instructorNameEn)}
                        </span>
                        <span className="tabular-nums">
                          {lessonsCount} {t.home.lessons}
                        </span>
                      </div>

                      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <span className="font-mono text-lg font-bold text-slate-950 dark:text-white">
                            ${course.price}
                          </span>
                          {course.originalPrice && (
                            <span className="font-mono text-xs text-slate-400 line-through">
                              ${course.originalPrice}
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/courses/${course.slug}`}
                          prefetch
                          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 whitespace-nowrap shrink-0"
                        >
                          <span>{t.home.previewCourse}</span>
                          <ForwardArrow className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Platform Features Bento Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
            {t.home.bentoHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {t.home.bentoSub}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Tile 1: Distraction-Free Player */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
            <div>
              <Play className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-950 dark:text-white">
                {pick(
                  locale,
                  'مشغل دروس تفاعلي خالٍ من التشتيت',
                  'Distraction-Free Interactive Lesson Player'
                )}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pick(
                  locale,
                  'تخطيط مقسوم يضع الفيديو والمرفقات في مركز الاهتمام، مع شجرة منهج قابلة للطي على الجوال وشريط تقدم لحظي يتحدث فور الضغط على "إكمال الدرس".',
                  'Split-screen study room placing responsive video and downloadable resources center stage, paired with a collapsible mobile drawer and live progress tracking.'
                )}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {pick(locale, 'تتبع لحظي لكل درس', 'Instant per-lesson completion')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                {pick(locale, 'تحميل فوري للمرفقات', 'Direct resource downloads')}
              </span>
              <button
                type="button"
                onClick={() => switchDemoRole('STUDENT', '/learn/course-fullstack')}
                className="ms-auto font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
              >
                {pick(locale, 'افتح المشغل الآن ←', 'Launch Player →')}
              </button>
            </div>
          </div>

          {/* Tile 2: Automatic PDF Certificates */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <div>
              <Award className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-950 dark:text-white">
                {pick(
                  locale,
                  'شهادات إتمام PDF برقم تحقق فريد',
                  'Automated PDF Certificates with Verification ID'
                )}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pick(
                  locale,
                  'بمجرد بلوغ نسبة الإنجاز 100%، يُصدر النظام تلقائياً شهادة قابلة للتنزيل والطباعة باسم المتدرب وتاريخ الإتمام ورمز تحقق فريد.',
                  'The moment progress hits 100%, LuminaLearn mints a printable, downloadable PDF certificate bearing learner name, completion date, and unique verification ID.'
                )}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
                LUM-2026-DS94-821A
              </span>
              <Link
                href="/certificates/cert-demo-100"
                prefetch
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
              >
                {pick(locale, 'معاينة الشهادة ←', 'Inspect Certificate →')}
              </Link>
            </div>
          </div>

          {/* Tile 3: Drag & Drop Instructor Studio */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
            <div>
              <Layers className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-950 dark:text-white">
                {pick(
                  locale,
                  'استوديو المدرب بالسحب والإفلات',
                  'Drag-and-Drop Course Studio & CSV Reports'
                )}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pick(
                  locale,
                  'أعد ترتيب الوحدات والدروس بسلاسة، تابع رسوم المبيعات البيانية، واستخرج تقارير تقدم الطلاب بصيغة CSV عبر TanStack Table.',
                  'Reorder modules with accessible drag-and-drop, inspect monthly revenue charts, and export learner completion tables to CSV with TanStack Table.'
                )}
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <BarChart3 className="h-4 w-4" />
                {pick(locale, 'تحليلات + تصدير CSV', 'Analytics + CSV Export')}
              </span>
              <button
                type="button"
                onClick={() => switchDemoRole('INSTRUCTOR', '/instructor')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
              >
                {pick(locale, 'افتح الاستوديو ←', 'Open Studio →')}
              </button>
            </div>
          </div>

          {/* Tile 4: Zero-Config + Supabase PostgreSQL */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
            <div>
              <Database className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-950 dark:text-white">
                {pick(
                  locale,
                  'تشغيل فوري بدون إعداد مسبق وجاهزية كاملة لـ Supabase',
                  'Zero-Config In-Memory Fallback + Supabase PostgreSQL'
                )}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pick(
                  locale,
                  'مخطط Prisma ORM متكامل من 8 نماذج علائقية يعمل تلقائياً عند إضافة DATABASE_URL، ويعرض بيانات ثنائية اللغة من الذاكرة بسلاسة عند المعاينة الفورية.',
                  'Includes a full 8-model relational Prisma schema for Supabase PostgreSQL that activates automatically when DATABASE_URL is configured—while running cleanly in memory for instant previews.'
                )}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>User · Course · Chapter · Lesson · Attachment · UserProgress · Purchase · Certificate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              {t.home.testimonialsHeading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              {t.home.testimonialsSub}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.nameEn}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-900/60"
              >
                <blockquote className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  &ldquo;{pick(locale, item.quoteAr, item.quoteEn)}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {pick(locale, item.nameAr, item.nameEn)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {pick(locale, item.roleAr, item.roleEn)}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Compact Final CTA */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-indigo-200/80 bg-indigo-50/60 p-8 dark:border-indigo-900/60 dark:bg-indigo-950/30 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                {pick(
                  locale,
                  'جرّب دور الطالب أو المدرب خلال ثوانٍ بدون إعداد مسبق',
                  'Experience the Student Player or Instructor Studio in seconds'
                )}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {pick(
                  locale,
                  'استخدم مبدّل الدخول التجريبي لاستعراض مشغل الدروس، الشهادات، ومنشئ المناهج بالسحب والإفلات.',
                  'Use the 1-click Demo Mode Switcher to explore real lesson progress, PDF certificates, and drag-and-drop authoring.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/login"
                prefetch
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4" />
                <span>{pick(locale, 'افتح مبدّل الأدوار', 'Open Demo Switcher')}</span>
              </Link>
              <Link
                href="/onboarding"
                prefetch
                className="inline-flex h-11 items-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
              >
                {pick(locale, 'معالج الترحيب', 'Try Onboarding')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
