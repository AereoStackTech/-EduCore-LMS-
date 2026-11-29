import crypto from 'crypto';
import { getMockStore } from './mock-store';
import { hashPassword } from './password';
import type {
  BlogPostRecord,
  CertificateRecord,
  ChangelogEntry,
  ChapterRecord,
  CourseRecord,
  LearningPathRecord,
  LessonRecord,
  PurchaseRecord,
  RevenuePoint,
  Role,
  StudentRosterRow,
  UserRecord,
} from './types';

/**
 * Zero-Config Database Guard:
 * Checks process.env.DATABASE_URL BEFORE attempting to instantiate PrismaClient.
 * When unset (e.g., instant preview or Vercel sandbox), Prisma is never called
 * and the repository seamlessly serves the rich bilingual in-memory store.
 */
export const isDatabaseConfigured = Boolean(
  process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0
);

// Lazy Prisma accessor — only loaded dynamically when DATABASE_URL is explicitly configured
let prismaPromise: Promise<unknown> | null = null;
export async function getPrismaClientIfConfigured() {
  if (!isDatabaseConfigured) return null;
  if (!prismaPromise) {
    prismaPromise = import('@prisma/client').then((mod) => {
      const ClientCtor = (mod as unknown as { PrismaClient?: new () => unknown }).PrismaClient;
      return ClientCtor ? new ClientCtor() : null;
    });
  }
  return prismaPromise;
}

export async function listCourses(params?: { search?: string; category?: string }): Promise<CourseRecord[]> {
  const store = getMockStore();
  let items = store.courses.filter((c) => c.isPublished);

  if (params?.category && params.category !== 'all') {
    items = items.filter((c) => c.categorySlug === params.category);
  }
  if (params?.search && params.search.trim().length > 0) {
    const q = params.search.trim().toLowerCase();
    items = items.filter(
      (c) =>
        c.titleAr.toLowerCase().includes(q) ||
        c.titleEn.toLowerCase().includes(q) ||
        c.subtitleAr.toLowerCase().includes(q) ||
        c.subtitleEn.toLowerCase().includes(q) ||
        c.categoryAr.toLowerCase().includes(q) ||
        c.categoryEn.toLowerCase().includes(q)
    );
  }
  return items;
}

export async function getCourseBySlug(slug: string): Promise<CourseRecord | null> {
  const store = getMockStore();
  return store.courses.find((c) => c.slug === slug) ?? null;
}

export async function getCourseById(id: string): Promise<CourseRecord | null> {
  const store = getMockStore();
  return store.courses.find((c) => c.id === id || c.slug === id) ?? null;
}

export async function listLearningPaths(): Promise<LearningPathRecord[]> {
  return getMockStore().learningPaths;
}

export async function listBlogPosts(): Promise<BlogPostRecord[]> {
  return getMockStore().blogPosts;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostRecord | null> {
  return getMockStore().blogPosts.find((p) => p.slug === slug) ?? null;
}

export async function listChangelog(): Promise<ChangelogEntry[]> {
  return getMockStore().changelog;
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const normalized = email.trim().toLowerCase();
  return getMockStore().users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export async function findUserById(id: string): Promise<UserRecord | null> {
  return getMockStore().users.find((u) => u.id === id) ?? null;
}

export async function findDemoUserByRole(role: Role): Promise<UserRecord> {
  const store = getMockStore();
  const match = store.users.find((u) => u.role === role);
  if (match) return match;
  return store.users[0];
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  role: Role;
}): Promise<{ user?: UserRecord; error?: string }> {
  const store = getMockStore();
  const normalized = input.email.trim().toLowerCase();
  if (store.users.some((u) => u.email.toLowerCase() === normalized)) {
    return { error: 'EMAIL_EXISTS' };
  }
  const user: UserRecord = {
    id: `user-${crypto.randomBytes(6).toString('hex')}`,
    name: input.name.trim(),
    nameEn: input.name.trim(),
    email: normalized,
    passwordHash: hashPassword(input.password),
    role: input.role,
    interests: [],
    onboarded: false,
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);
  return { user };
}

export async function updateUserOnboarding(
  userId: string,
  payload: {
    interests?: string[];
    bioAr?: string;
    bioEn?: string;
    payoutAccount?: string;
    role?: Role;
  }
): Promise<UserRecord | null> {
  const store = getMockStore();
  const user = store.users.find((u) => u.id === userId);
  if (!user) return null;
  if (payload.interests) user.interests = payload.interests;
  if (payload.bioAr !== undefined) user.bioAr = payload.bioAr;
  if (payload.bioEn !== undefined) user.bioEn = payload.bioEn;
  if (payload.payoutAccount !== undefined) user.payoutAccount = payload.payoutAccount;
  if (payload.role && payload.role !== 'ADMIN') user.role = payload.role;
  user.onboarded = true;
  return user;
}

export async function getUserPurchases(userId: string): Promise<PurchaseRecord[]> {
  return getMockStore().purchases.filter((p) => p.userId === userId);
}

export async function hasUserPurchasedCourse(userId: string, courseId: string): Promise<boolean> {
  const store = getMockStore();
  const user = store.users.find((u) => u.id === userId);
  if (user && (user.role === 'INSTRUCTOR' || user.role === 'ADMIN')) {
    return true;
  }
  return store.purchases.some((p) => p.userId === userId && p.courseId === courseId);
}

export async function createPurchase(userId: string, courseId: string): Promise<PurchaseRecord | null> {
  const store = getMockStore();
  const course = store.courses.find((c) => c.id === courseId || c.slug === courseId);
  if (!course) return null;

  const existing = store.purchases.find((p) => p.userId === userId && p.courseId === course.id);
  if (existing) return existing;

  const purchase: PurchaseRecord = {
    id: `pur-${crypto.randomBytes(6).toString('hex')}`,
    userId,
    courseId: course.id,
    amount: course.price,
    currency: 'USD',
    status: 'COMPLETED',
    createdAt: new Date().toISOString(),
  };
  store.purchases.push(purchase);
  course.studentsCount += 1;

  const user = store.users.find((u) => u.id === userId);
  const totalLessons = course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
  if (user && !store.roster.some((r) => r.email === user.email && r.courseId === course.id)) {
    store.roster.unshift({
      id: `st-${crypto.randomBytes(4).toString('hex')}`,
      studentNameAr: user.name,
      studentNameEn: user.nameEn || user.name,
      email: user.email,
      courseId: course.id,
      courseTitleAr: course.titleAr,
      courseTitleEn: course.titleEn,
      completedLessons: 0,
      totalLessons,
      progressPercent: 0,
      enrolledAt: new Date().toISOString().slice(0, 10),
      certificateIssued: false,
      amountPaid: course.price,
    });
  }

  return purchase;
}

export async function getCourseProgressForUser(userId: string, courseId: string) {
  const store = getMockStore();
  const course = store.courses.find((c) => c.id === courseId || c.slug === courseId);
  if (!course) return null;

  const allLessons = course.chapters.flatMap((ch) => ch.lessons);
  const lessonIds = new Set(allLessons.map((l) => l.id));
  const completedLessonIds = store.progress
    .filter((p) => p.userId === userId && p.isCompleted && lessonIds.has(p.lessonId))
    .map((p) => p.lessonId);

  const totalLessons = allLessons.length;
  const completedCount = completedLessonIds.length;
  const progressPercent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100);

  const certificate =
    store.certificates.find((cert) => cert.userId === userId && cert.courseId === course.id) ?? null;

  return {
    courseId: course.id,
    completedLessonIds,
    completedCount,
    totalLessons,
    progressPercent,
    certificate,
  };
}

export async function toggleLessonProgress(
  userId: string,
  courseId: string,
  lessonId: string,
  isCompleted: boolean
) {
  const store = getMockStore();
  const course = store.courses.find((c) => c.id === courseId || c.slug === courseId);
  if (!course) return null;

  const lessonExists = course.chapters.some((ch) => ch.lessons.some((l) => l.id === lessonId));
  if (!lessonExists) return null;

  const existing = store.progress.find((p) => p.userId === userId && p.lessonId === lessonId);
  if (existing) {
    existing.isCompleted = isCompleted;
    existing.completedAt = isCompleted ? new Date().toISOString() : null;
  } else {
    store.progress.push({
      userId,
      lessonId,
      isCompleted,
      completedAt: isCompleted ? new Date().toISOString() : null,
    });
  }

  const summary = await getCourseProgressForUser(userId, course.id);
  if (!summary) return null;

  // Automatically issue certificate upon reaching 100%
  if (summary.progressPercent === 100 && !summary.certificate) {
    const user = store.users.find((u) => u.id === userId);
    const codeSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const newCert: CertificateRecord = {
      id: `cert-${crypto.randomBytes(5).toString('hex')}`,
      verificationCode: `LUM-2026-${codeSuffix}`,
      userId,
      courseId: course.id,
      recipientName: user ? `${user.name} / ${user.nameEn}` : 'LuminaLearn Graduate',
      courseTitleAr: course.titleAr,
      courseTitleEn: course.titleEn,
      instructorNameAr: course.instructorNameAr,
      instructorNameEn: course.instructorNameEn,
      issuedAt: new Date().toISOString(),
      totalHours: course.totalHours,
    };
    store.certificates.push(newCert);
    summary.certificate = newCert;
  }

  // Keep instructor roster in sync
  const user = store.users.find((u) => u.id === userId);
  if (user) {
    const rosterRow = store.roster.find((r) => r.email === user.email && r.courseId === course.id);
    if (rosterRow) {
      rosterRow.completedLessons = summary.completedCount;
      rosterRow.totalLessons = summary.totalLessons;
      rosterRow.progressPercent = summary.progressPercent;
      rosterRow.certificateIssued = Boolean(summary.certificate);
    }
  }

  return summary;
}

export async function getCertificateById(id: string): Promise<CertificateRecord | null> {
  const store = getMockStore();
  return (
    store.certificates.find((c) => c.id === id || c.verificationCode.toLowerCase() === id.toLowerCase()) ??
    null
  );
}

export async function listUserCertificates(userId: string): Promise<CertificateRecord[]> {
  return getMockStore().certificates.filter((c) => c.userId === userId);
}

export async function getInstructorStudioData(): Promise<{
  courses: CourseRecord[];
  roster: StudentRosterRow[];
  revenueSeries: RevenuePoint[];
  stats: {
    totalRevenue: number;
    totalEnrollments: number;
    avgCompletionRate: number;
    certificatesIssued: number;
  };
}> {
  const store = getMockStore();
  const totalRevenue = store.revenueSeries.reduce((acc, p) => acc + p.revenue, 0);
  const totalEnrollments = store.revenueSeries.reduce((acc, p) => acc + p.enrollments, 0);
  const avgCompletionRate =
    store.roster.length === 0
      ? 0
      : Math.round(store.roster.reduce((acc, r) => acc + r.progressPercent, 0) / store.roster.length);
  const certificatesIssued = store.roster.filter((r) => r.certificateIssued).length;

  return {
    courses: store.courses,
    roster: store.roster,
    revenueSeries: store.revenueSeries,
    stats: {
      totalRevenue,
      totalEnrollments,
      avgCompletionRate,
      certificatesIssued,
    },
  };
}

export async function reorderCourseCurriculum(
  courseId: string,
  orderedChapterIds: string[],
  lessonsByChapter?: Record<string, string[]>
): Promise<CourseRecord | null> {
  const store = getMockStore();
  const course = store.courses.find((c) => c.id === courseId);
  if (!course) return null;

  const chapterMap = new Map<string, ChapterRecord>(course.chapters.map((ch) => [ch.id, ch]));
  const reorderedChapters: ChapterRecord[] = [];

  orderedChapterIds.forEach((chId, index) => {
    const ch = chapterMap.get(chId);
    if (ch) {
      ch.position = index + 1;
      if (lessonsByChapter && lessonsByChapter[chId]) {
        const lessonMap = new Map<string, LessonRecord>(ch.lessons.map((l) => [l.id, l]));
        const nextLessons: LessonRecord[] = [];
        lessonsByChapter[chId].forEach((lsId, lsIdx) => {
          const ls = lessonMap.get(lsId);
          if (ls) {
            ls.position = lsIdx + 1;
            nextLessons.push(ls);
          }
        });
        // Append any untouched lessons just in case
        ch.lessons.forEach((ls) => {
          if (!nextLessons.some((n) => n.id === ls.id)) {
            ls.position = nextLessons.length + 1;
            nextLessons.push(ls);
          }
        });
        ch.lessons = nextLessons;
      }
      reorderedChapters.push(ch);
    }
  });

  // Append any chapters not in orderedChapterIds
  course.chapters.forEach((ch) => {
    if (!reorderedChapters.some((r) => r.id === ch.id)) {
      ch.position = reorderedChapters.length + 1;
      reorderedChapters.push(ch);
    }
  });

  course.chapters = reorderedChapters;
  return course;
}

export async function addChapterToCourse(
  courseId: string,
  input: { titleAr: string; titleEn: string; isFree: boolean }
): Promise<ChapterRecord | null> {
  const store = getMockStore();
  const course = store.courses.find((c) => c.id === courseId);
  if (!course) return null;

  const newChapterId = `ch-${crypto.randomBytes(4).toString('hex')}`;
  const newLessonId = `ls-${crypto.randomBytes(4).toString('hex')}`;
  const chapter: ChapterRecord = {
    id: newChapterId,
    titleAr: input.titleAr.trim(),
    titleEn: input.titleEn.trim(),
    descriptionAr: 'وحدة مضافة حديثاً عبر استوديو المدرب.',
    descriptionEn: 'Newly authored module from Instructor Studio.',
    position: course.chapters.length + 1,
    isPublished: true,
    isFree: input.isFree,
    courseId: course.id,
    lessons: [
      {
        id: newLessonId,
        titleAr: 'الدرس الافتتاحي للوحدة',
        titleEn: 'Module Kickoff Lesson',
        summaryAr: 'نظرة تمهيدية على أهداف هذه الوحدة والمخرجات التطبيقية المتوقعة.',
        summaryEn: 'Overview of this module learning objectives and practical deliverables.',
        videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        durationMin: 12,
        position: 1,
        isFree: input.isFree,
        isPublished: true,
        chapterId: newChapterId,
        keyTakeawaysAr: ['فهم الإطار العام للوحدة', 'تطبيق التمرين العملي المرفق'],
        keyTakeawaysEn: ['Grasp the core module objectives', 'Complete the guided exercise'],
        attachments: [],
      },
    ],
  };
  course.chapters.push(chapter);
  return chapter;
}

export async function toggleChapterPublish(courseId: string, chapterId: string): Promise<ChapterRecord | null> {
  const store = getMockStore();
  const course = store.courses.find((c) => c.id === courseId);
  if (!course) return null;
  const chapter = course.chapters.find((c) => c.id === chapterId);
  if (!chapter) return null;
  chapter.isPublished = !chapter.isPublished;
  return chapter;
}
