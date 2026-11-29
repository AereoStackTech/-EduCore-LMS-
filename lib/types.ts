export type Role = 'ADMIN' | 'INSTRUCTOR' | 'STUDENT';

export type Locale = 'ar' | 'en';

export interface UserRecord {
  id: string;
  name: string;
  nameEn: string;
  email: string;
  passwordHash?: string | null;
  role: Role;
  bioAr?: string;
  bioEn?: string;
  interests: string[];
  payoutAccount?: string;
  onboarded: boolean;
  createdAt: string;
}

export interface AttachmentRecord {
  id: string;
  nameAr: string;
  nameEn: string;
  url: string;
  fileSize: string;
  fileType: 'PDF' | 'ZIP' | 'SQL' | 'FIG' | 'DOC';
  lessonId?: string;
  courseId?: string;
}

export interface LessonRecord {
  id: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  videoUrl: string;
  durationMin: number;
  position: number;
  isFree: boolean;
  isPublished: boolean;
  chapterId: string;
  keyTakeawaysAr: string[];
  keyTakeawaysEn: string[];
  attachments: AttachmentRecord[];
}

export interface ChapterRecord {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  position: number;
  isPublished: boolean;
  isFree: boolean;
  courseId: string;
  lessons: LessonRecord[];
}

export interface CourseRecord {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  categoryAr: string;
  categoryEn: string;
  categorySlug: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  imageUrl: string;
  previewVideoUrl: string;
  price: number;
  originalPrice?: number;
  rating: number;
  studentsCount: number;
  totalHours: number;
  isPublished: boolean;
  featured: boolean;
  instructorId: string;
  instructorNameAr: string;
  instructorNameEn: string;
  instructorRoleAr: string;
  instructorRoleEn: string;
  outcomesAr: string[];
  outcomesEn: string[];
  chapters: ChapterRecord[];
}

export interface UserProgressRecord {
  userId: string;
  lessonId: string;
  isCompleted: boolean;
  completedAt: string | null;
}

export interface PurchaseRecord {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  currency: string;
  status: 'COMPLETED' | 'PENDING';
  createdAt: string;
}

export interface CertificateRecord {
  id: string;
  verificationCode: string;
  userId: string;
  courseId: string;
  recipientName: string;
  courseTitleAr: string;
  courseTitleEn: string;
  instructorNameAr: string;
  instructorNameEn: string;
  issuedAt: string;
  totalHours: number;
}

export interface LearningPathRecord {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  coursesCount: number;
  totalHours: number;
  levelAr: string;
  levelEn: string;
  courseSlugs: string[];
}

export interface BlogPostRecord {
  slug: string;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  categoryAr: string;
  categoryEn: string;
  authorAr: string;
  authorEn: string;
  publishedAt: string;
  readMinutes: number;
  coverImage: string;
  contentAr: string;
  contentEn: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  changesAr: string[];
  changesEn: string[];
}

export interface StudentRosterRow {
  id: string;
  studentNameAr: string;
  studentNameEn: string;
  email: string;
  courseId: string;
  courseTitleAr: string;
  courseTitleEn: string;
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
  enrolledAt: string;
  certificateIssued: boolean;
  amountPaid: number;
}

export interface RevenuePoint {
  monthAr: string;
  monthEn: string;
  revenue: number;
  enrollments: number;
}
