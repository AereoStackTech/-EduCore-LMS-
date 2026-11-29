import React from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getInstructorStudioData } from '@/lib/db';
import { InstructorStudioView } from '@/components/instructor-studio-view';

export const dynamic = 'force-dynamic';

export default async function InstructorPage() {
  const session = await getServerSession(authOptions);
  const authorized =
    session?.user?.role === 'INSTRUCTOR' || session?.user?.role === 'ADMIN';

  if (!authorized) {
    return (
      <InstructorStudioView
        authorized={false}
        courses={[]}
        roster={[]}
        revenueSeries={[]}
        stats={{
          totalRevenue: 0,
          totalEnrollments: 0,
          avgCompletionRate: 0,
          certificatesIssued: 0,
        }}
      />
    );
  }

  const data = await getInstructorStudioData();

  return (
    <InstructorStudioView
      authorized
      userName={session.user.name}
      userRole={session.user.role}
      courses={data.courses}
      roster={data.roster}
      revenueSeries={data.revenueSeries}
      stats={data.stats}
    />
  );
}
