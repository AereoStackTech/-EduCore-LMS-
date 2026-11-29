import React from 'react';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getCourseById, getCourseProgressForUser } from '@/lib/db';
import { LessonPlayerView } from '@/components/lesson-player-view';

export const dynamic = 'force-dynamic';

export default async function LearnCoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = await getCourseById(courseId);
  if (!course) notFound();

  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return (
      <LessonPlayerView
        course={course}
        initialCompletedIds={[]}
        initialCertificate={null}
        requiresSignIn
      />
    );
  }

  const progress = await getCourseProgressForUser(session.user.id, course.id);

  return (
    <LessonPlayerView
      course={course}
      initialCompletedIds={progress?.completedLessonIds ?? []}
      initialCertificate={progress?.certificate ?? null}
      requiresSignIn={false}
      learnerName={session.user.name}
    />
  );
}
