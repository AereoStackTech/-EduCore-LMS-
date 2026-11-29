import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { updateUserOnboarding } from '@/lib/db';

const onboardingSchema = z.object({
  role: z.enum(['STUDENT', 'INSTRUCTOR']).optional(),
  interests: z.array(z.string().max(40)).max(10).optional(),
  bioAr: z.string().max(400).optional(),
  bioEn: z.string().max(400).optional(),
  payoutAccount: z.string().max(100).optional(),
});

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = onboardingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid onboarding data' }, { status: 400 });
    }

    const updated = await updateUserOnboarding(session.user.id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'User profile not found' }, { status: 404 });
    }

    return NextResponse.json(
      {
        onboarded: updated.onboarded,
        role: updated.role,
        interests: updated.interests,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Unable to save onboarding preferences' }, { status: 400 });
  }
}
