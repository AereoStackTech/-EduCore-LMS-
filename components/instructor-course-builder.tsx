'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Check,
  ExternalLink,
  Eye,
  EyeOff,
  GripVertical,
  Plus,
} from 'lucide-react';
import { usePreferences } from './providers';
import { pick } from '@/lib/i18n';
import type { ChapterRecord, CourseRecord, LessonRecord } from '@/lib/types';

function SortableLessonRow({
  lesson,
  locale,
}: {
  lesson: LessonRecord;
  locale: 'ar' | 'en';
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: lesson.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-white px-3 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900 ${
        isDragging ? 'z-20 shadow-md ring-2 ring-indigo-500/40' : ''
      }`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          {...attributes}
          {...listeners}
          aria-label={pick(locale, 'اسحب لإعادة ترتيب الدرس', 'Drag to reorder lesson')}
          className="cursor-grab touch-none rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 active:cursor-grabbing dark:hover:bg-slate-800"
        >
          <GripVertical className="h-3.5 w-3.5" />
        </button>
        <span className="truncate font-medium text-slate-800 dark:text-slate-200">
          {pick(locale, lesson.titleAr, lesson.titleEn)}
        </span>
      </div>
      <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
        {lesson.isFree && (
          <span className="font-medium text-emerald-700 dark:text-emerald-400">
            {pick(locale, 'معاينة مجانية', 'Free Preview')}
          </span>
        )}
        <span className="font-mono">
          {lesson.durationMin} {pick(locale, 'د', 'min')}
        </span>
      </div>
    </li>
  );
}

function SortableChapterCard({
  chapter,
  locale,
  onTogglePublish,
  onLessonsReorder,
}: {
  chapter: ChapterRecord;
  locale: 'ar' | 'en';
  onTogglePublish: (chapterId: string) => void;
  onLessonsReorder: (chapterId: string, orderedLessons: LessonRecord[]) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: chapter.id });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleLessonDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIdx = chapter.lessons.findIndex((l) => l.id === active.id);
    const newIdx = chapter.lessons.findIndex((l) => l.id === over.id);
    if (oldIdx === -1 || newIdx === -1) return;
    const next = arrayMove(chapter.lessons, oldIdx, newIdx).map((l, idx) => ({
      ...l,
      position: idx + 1,
    }));
    onLessonsReorder(chapter.id, next);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60 ${
        isDragging ? 'z-30 shadow-xl ring-2 ring-indigo-500/40' : ''
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            {...attributes}
            {...listeners}
            aria-label={pick(locale, 'اسحب لإعادة ترتيب الوحدة', 'Drag to reorder module')}
            className="cursor-grab touch-none rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700 active:cursor-grabbing dark:hover:bg-slate-800"
          >
            <GripVertical className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-950 dark:text-white">
              {pick(locale, chapter.titleAr, chapter.titleEn)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {chapter.lessons.length} {pick(locale, 'دروس', 'lessons')} ·{' '}
              {chapter.isPublished
                ? pick(locale, 'منشورة', 'Published')
                : pick(locale, 'مسودة', 'Draft')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onTogglePublish(chapter.id)}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          {chapter.isPublished ? (
            <>
              <Eye className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{pick(locale, 'منشورة', 'Published')}</span>
            </>
          ) : (
            <>
              <EyeOff className="h-3.5 w-3.5 text-slate-400" />
              <span>{pick(locale, 'مسودة', 'Draft')}</span>
            </>
          )}
        </button>
      </div>

      {/* Nested Sortable Lessons */}
      <div className="mt-3.5 ps-2 sm:ps-8">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleLessonDragEnd}
        >
          <SortableContext
            items={chapter.lessons.map((l) => l.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="space-y-2">
              {chapter.lessons.map((lesson) => (
                <SortableLessonRow key={lesson.id} lesson={lesson} locale={locale} />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}

export function InstructorCourseBuilder({
  initialCourses,
}: {
  initialCourses: CourseRecord[];
}) {
  const { locale } = usePreferences();
  const [courses, setCourses] = useState<CourseRecord[]>(initialCourses);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourses[0]?.id ?? ''
  );
  const [saveNotice, setSaveNotice] = useState<string | null>(null);
  const [addingChapter, setAddingChapter] = useState(false);
  const [newTitleAr, setNewTitleAr] = useState('');
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newIsFree, setNewIsFree] = useState(false);

  const selectedCourse = courses.find((c) => c.id === selectedCourseId) ?? courses[0];

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const persistCurriculum = async (courseId: string, chapters: ChapterRecord[]) => {
    const chapterIds = chapters.map((c) => c.id);
    const lessonsByChapter: Record<string, string[]> = {};
    chapters.forEach((ch) => {
      lessonsByChapter[ch.id] = ch.lessons.map((l) => l.id);
    });

    const res = await fetch(`/api/instructor/courses/${courseId}/reorder`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chapterIds, lessonsByChapter }),
    });

    if (res.ok) {
      setSaveNotice(
        pick(locale, 'تم حفظ الترتيب الجديد بنجاح', 'Curriculum order saved')
      );
      setTimeout(() => setSaveNotice(null), 2500);
    }
  };

  const handleChapterDragEnd = (event: DragEndEvent) => {
    if (!selectedCourse) return;
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = selectedCourse.chapters.findIndex((c) => c.id === active.id);
    const newIndex = selectedCourse.chapters.findIndex((c) => c.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    const reordered = arrayMove(selectedCourse.chapters, oldIndex, newIndex).map(
      (ch, idx) => ({ ...ch, position: idx + 1 })
    );

    setCourses((prev) =>
      prev.map((c) =>
        c.id === selectedCourse.id ? { ...c, chapters: reordered } : c
      )
    );
    void persistCurriculum(selectedCourse.id, reordered);
  };

  const handleLessonsReorder = (chapterId: string, orderedLessons: LessonRecord[]) => {
    if (!selectedCourse) return;
    const updatedChapters = selectedCourse.chapters.map((ch) =>
      ch.id === chapterId ? { ...ch, lessons: orderedLessons } : ch
    );
    setCourses((prev) =>
      prev.map((c) =>
        c.id === selectedCourse.id ? { ...c, chapters: updatedChapters } : c
      )
    );
    void persistCurriculum(selectedCourse.id, updatedChapters);
  };

  const handleTogglePublish = async (chapterId: string) => {
    if (!selectedCourse) return;
    const res = await fetch(
      `/api/instructor/courses/${selectedCourse.id}/reorder`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId }),
      }
    );
    if (res.ok) {
      setCourses((prev) =>
        prev.map((c) =>
          c.id === selectedCourse.id
            ? {
                ...c,
                chapters: c.chapters.map((ch) =>
                  ch.id === chapterId ? { ...ch, isPublished: !ch.isPublished } : ch
                ),
              }
            : c
        )
      );
    }
  };

  const handleAddChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse || !newTitleAr.trim() || !newTitleEn.trim()) return;
    const res = await fetch(
      `/api/instructor/courses/${selectedCourse.id}/reorder`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          titleAr: newTitleAr,
          titleEn: newTitleEn,
          isFree: newIsFree,
        }),
      }
    );
    if (res.ok) {
      const data = await res.json();
      setCourses((prev) =>
        prev.map((c) =>
          c.id === selectedCourse.id
            ? { ...c, chapters: [...c.chapters, data.chapter] }
            : c
        )
      );
      setNewTitleAr('');
      setNewTitleEn('');
      setNewIsFree(false);
      setAddingChapter(false);
      setSaveNotice(
        pick(locale, 'تمت إضافة الوحدة الجديدة للمنهج', 'New module added to curriculum')
      );
      setTimeout(() => setSaveNotice(null), 2500);
    }
  };

  if (!selectedCourse) return null;

  return (
    <section className="space-y-6">
      {/* Course Picker & Status Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-1">
          <label
            htmlFor="course-selector"
            className="block text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            {pick(locale, 'الدورة المحددة للتحرير بالسحب والإفلات', 'Active Course for Drag-and-Drop Authoring')}
          </label>
          <select
            id="course-selector"
            value={selectedCourse.id}
            onChange={(e) => setSelectedCourseId(e.target.value)}
            className="h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-950 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {pick(locale, course.titleAr, course.titleEn)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {saveNotice && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Check className="h-4 w-4" />
              {saveNotice}
            </span>
          )}
          <Link
            href={`/learn/${selectedCourse.id}`}
            prefetch
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{pick(locale, 'معاينة كطالب', 'Preview Player')}</span>
          </Link>
          <button
            type="button"
            onClick={() => setAddingChapter((p) => !p)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            <span>{pick(locale, 'إضافة وحدة جديدة', 'Add Module')}</span>
          </button>
        </div>
      </div>

      {/* Add Chapter Inline Form */}
      {addingChapter && (
        <form
          onSubmit={handleAddChapter}
          className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-5 dark:border-indigo-900/60 dark:bg-indigo-950/20"
        >
          <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
            {pick(locale, 'إضافة وحدة تعليمية جديدة', 'Create a New Course Module')}
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                {pick(locale, 'عنوان الوحدة (بالعربية)', 'Module Title (Arabic)')}
              </label>
              <input
                type="text"
                required
                value={newTitleAr}
                onChange={(e) => setNewTitleAr(e.target.value)}
                placeholder="الوحدة الرابعة: الاختبارات التفاعلية"
                className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                {pick(locale, 'عنوان الوحدة (بالإنجليزية)', 'Module Title (English)')}
              </label>
              <input
                type="text"
                required
                value={newTitleEn}
                onChange={(e) => setNewTitleEn(e.target.value)}
                placeholder="Module 4: Interactive Assessments"
                className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={newIsFree}
                onChange={(e) => setNewIsFree(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>{pick(locale, 'إتاحة كمعاينة مجانية للزوار', 'Unlock as free preview module')}</span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAddingChapter(false)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {pick(locale, 'إلغاء', 'Cancel')}
              </button>
              <button
                type="submit"
                className="h-9 rounded-lg bg-indigo-600 px-4 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                {pick(locale, 'حفظ الوحدة', 'Save Module')}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Sortable Curriculum Board */}
      <div className="space-y-3">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {pick(
            locale,
            'اسحب أيقونة المقبض بجانب أي وحدة أو درس لإعادة الترتيب الفوري والحفظ التلقائي.',
            'Drag the grip handle next to any module or lesson to reorder and persist immediately.'
          )}
        </p>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleChapterDragEnd}
        >
          <SortableContext
            items={selectedCourse.chapters.map((ch) => ch.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-4">
              {selectedCourse.chapters.map((chapter) => (
                <SortableChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  locale={locale}
                  onTogglePublish={handleTogglePublish}
                  onLessonsReorder={handleLessonsReorder}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </section>
  );
}
