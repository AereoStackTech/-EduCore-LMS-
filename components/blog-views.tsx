'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePreferences } from './providers';
import { CourseImage } from './course-image';
import { pick } from '@/lib/i18n';
import type { BlogPostRecord } from '@/lib/types';

export function BlogIndexView({ posts }: { posts: BlogPostRecord[] }) {
  const { locale } = usePreferences();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const ForwardArrow = locale === 'ar' ? ArrowLeft : ArrowRight;

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.categoryEn)));
    return ['all', ...unique];
  }, [posts]);

  const visiblePosts = useMemo(() => {
    if (selectedCategory === 'all') return posts;
    return posts.filter((p) => p.categoryEn === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {pick(locale, 'المدونة التعليمية · مقالات MDX', 'Educational Blog · MDX Articles')}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            {pick(
              locale,
              'مقالات هندسية وتصميمية حول مستقبل التعلم الرقمي',
              'Engineering & design essays on modern digital learning'
            )}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
          {categories.map((cat) => {
            const sample = posts.find((p) => p.categoryEn === cat);
            const label =
              cat === 'all'
                ? pick(locale, 'جميع المقالات', 'All Articles')
                : sample
                ? pick(locale, sample.categoryAr, sample.categoryEn)
                : cat;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {visiblePosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/60"
          >
            <Link
              href={`/blog/${post.slug}`}
              prefetch
              className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800"
            >
              <CourseImage
                src={post.coverImage}
                alt={pick(locale, post.titleAr, post.titleEn)}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>{pick(locale, post.categoryAr, post.categoryEn)}</span>
                <span aria-hidden="true">·</span>
                <span>{post.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {post.readMinutes} {pick(locale, 'دقائق', 'min read')}
                </span>
              </div>

              <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-slate-950 dark:text-white">
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch
                  className="hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {pick(locale, post.titleAr, post.titleEn)}
                </Link>
              </h2>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {pick(locale, post.excerptAr, post.excerptEn)}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
                <span className="text-slate-600 dark:text-slate-400">
                  {pick(locale, post.authorAr, post.authorEn)}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch
                  className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400"
                >
                  <span>{pick(locale, 'اقرأ المقال', 'Read Article')}</span>
                  <ForwardArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export function BlogArticleView({ post }: { post: BlogPostRecord }) {
  const { locale } = usePreferences();
  const BackArrow = locale === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <Link
        href="/blog"
        prefetch
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
      >
        <BackArrow className="h-3.5 w-3.5" />
        <span>{pick(locale, 'العودة إلى المدونة', 'Back to Blog')}</span>
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span className="font-medium text-indigo-600 dark:text-indigo-400">
            {pick(locale, post.categoryAr, post.categoryEn)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{post.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <span>
            {post.readMinutes} {pick(locale, 'دقائق للقراءة', 'min read')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{pick(locale, post.authorAr, post.authorEn)}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          {pick(locale, post.titleAr, post.titleEn)}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {pick(locale, post.excerptAr, post.excerptEn)}
        </p>
      </header>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
        <CourseImage
          src={post.coverImage}
          alt={pick(locale, post.titleAr, post.titleEn)}
          priority
        />
      </div>

      <article className="prose prose-slate mt-10 max-w-none dark:prose-invert prose-headings:font-display prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-pre:rounded-xl prose-pre:border prose-pre:border-slate-200 dark:prose-pre:border-slate-800">
        <Markdown remarkPlugins={[remarkGfm]}>
          {pick(locale, post.contentAr, post.contentEn)}
        </Markdown>
      </article>
    </main>
  );
}
