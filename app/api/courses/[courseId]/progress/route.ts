import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { getCourseProgressForUser, toggleLessonProgress } from '@/lib/db';

const progressSchema = z.object({
  lessonId: z.string().min(1).max(100),
  isCompleted: z.boolean(),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const { courseId } = await context.params;
  const summary = await getCourseProgressForUser(session.user.id, courseId);
  if (!summary) {
    return NextResponse.json({ error: 'Course not found' }, { status: 404 });
  }
  return NextResponse.json(summary, { status: 200 });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = progressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid lesson progress payload' }, { status: 400 });
    }

    const { courseId } = await context.params;
    const updated = await toggleLessonProgress(
      session.user.id,
      courseId,
      parsed.data.lessonId,
      parsed.data.isCompleted
    );

    if (!updated) {
      return NextResponse.json({ error: 'Course or lesson not found' }, { status: 404 });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Unable to update lesson progress' }, { status: 400 });
  }
}
