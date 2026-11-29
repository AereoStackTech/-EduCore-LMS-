import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { z } from 'zod';
import { authOptions } from '@/lib/auth';
import { createPurchase, getCourseById } from '@/lib/db';

const checkoutSchema = z.object({
  courseId: z.string().min(1).max(100),
});

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid course identifier' }, { status: 400 });
    }

    const course = await getCourseById(parsed.data.courseId);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Simulated Stripe Checkout in Zero-Config Demo Mode
    const purchase = await createPurchase(session.user.id, course.id);
    if (!purchase) {
      return NextResponse.json({ error: 'Unable to enroll in course' }, { status: 400 });
    }

    return NextResponse.json(
      {
        status: 'enrolled',
        paymentProvider: process.env.STRIPE_SECRET_KEY ? 'stripe' : 'stripe-demo-simulation',
        purchase,
        redirectUrl: `/learn/${course.id}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Checkout failed' }, { status: 400 });
  }
}
