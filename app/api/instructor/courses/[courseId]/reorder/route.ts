import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import {
  addChapterToCourse,
  reorderCourseCurriculum,
  toggleChapterPublish,
} from '@/lib/db';

const reorderSchema = z.object({
  chapterIds: z.array(z.string().min(1)).min(1),
  lessonsByChapter: z.record(z.string(), z.array(z.string().min(1))).optional(),
});

const addChapterSchema = z.object({
  titleAr: z.string().trim().min(2).max(140),
  titleEn: z.string().trim().min(2).max(140),
  isFree: z.boolean().default(false),
});

const togglePublishSchema = z.object({
  chapterId: z.string().min(1),
});

async function requireInstructor() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return { error: NextResponse.json({ error: 'Authentication required' }, { status: 401 }) };
  }
  if (session.user.role !== 'INSTRUCTOR' && session.user.role !== 'ADMIN') {
    return { error: NextResponse.json({ error: 'Instructor permissions required' }, { status: 403 }) };
  }
  return { session };
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const guard = await requireInstructor();
  if (guard.error) return guard.error;

  try {
    const body = await req.json();
    const parsed = reorderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid reorder payload' }, { status: 400 });
    }

    const { courseId } = await context.params;
    const updated = await reorderCourseCurriculum(
      courseId,
      parsed.data.chapterIds,
      parsed.data.lessonsByChapter
    );
    if (!updated) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json({ course: updated }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to reorder curriculum' }, { status: 400 });
  }
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const guard = await requireInstructor();
  if (guard.error) return guard.error;

  try {
    const body = await req.json();
    const parsed = addChapterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid chapter payload' }, { status: 400 });
    }

    const { courseId } = await context.params;
    const chapter = await addChapterToCourse(courseId, parsed.data);
    if (!chapter) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json({ chapter }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to add chapter' }, { status: 400 });
  }
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const guard = await requireInstructor();
  if (guard.error) return guard.error;

  try {
    const body = await req.json();
    const parsed = togglePublishSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid chapter toggle payload' }, { status: 400 });
    }

    const { courseId } = await context.params;
    const chapter = await toggleChapterPublish(courseId, parsed.data.chapterId);
    if (!chapter) {
      return NextResponse.json({ error: 'Chapter not found' }, { status: 404 });
    }

    return NextResponse.json({ chapter }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to update chapter state' }, { status: 400 });
  }
}
