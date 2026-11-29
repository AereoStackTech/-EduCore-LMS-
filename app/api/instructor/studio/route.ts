import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getInstructorStudioData, isDatabaseConfigured } from '@/lib/db';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }
  if (session.user.role !== 'INSTRUCTOR' && session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Instructor or Admin permissions required' }, { status: 403 });
  }

  const data = await getInstructorStudioData();
  return NextResponse.json(
    {
      mode: isDatabaseConfigured ? 'supabase-postgres' : 'zero-config-memory',
      ...data,
    },
    { status: 200 }
  );
}
