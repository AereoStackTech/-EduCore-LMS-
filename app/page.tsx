import React from 'react';
import { listCourses, listLearningPaths } from '@/lib/db';
import { HomeView } from '@/components/home-view';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [courses, learningPaths] = await Promise.all([
    listCourses(),
    listLearningPaths(),
  ]);

  return <HomeView courses={courses} learningPaths={learningPaths} />;
}
