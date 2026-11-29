import { NextRequest, NextResponse } from 'next/server';
import { isDatabaseConfigured, listCourses } from '@/lib/db';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') ?? undefined;
  const category = searchParams.get('category') ?? undefined;

  const courses = await listCourses({ search, category });
  return NextResponse.json(
    {
      mode: isDatabaseConfigured ? 'supabase-postgres' : 'zero-config-memory',
      courses,
    },
    { status: 200 }
  );
}
