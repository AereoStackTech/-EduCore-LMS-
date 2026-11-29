import React from 'react';
import { notFound } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getCourseBySlug, hasUserPurchasedCourse } from '@/lib/db';
import { CourseSalesView } from '@/components/course-sales-view';

export const dynamic = 'force-dynamic';

export default async function CourseSalesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const session = await getServerSession(authOptions);
  const isEnrolled = session?.user?.id
    ? await hasUserPurchasedCourse(session.user.id, course.id)
    : false;

  return <CourseSalesView course={course} isEnrolled={isEnrolled} />;
}
