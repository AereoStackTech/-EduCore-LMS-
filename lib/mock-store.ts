import { hashPassword } from './password';
import type {
  BlogPostRecord,
  CertificateRecord,
  ChangelogEntry,
  CourseRecord,
  LearningPathRecord,
  PurchaseRecord,
  RevenuePoint,
  StudentRosterRow,
  UserProgressRecord,
  UserRecord,
} from './types';

export interface MockStoreState {
  users: UserRecord[];
  courses: CourseRecord[];
  progress: UserProgressRecord[];
  purchases: PurchaseRecord[];
  certificates: CertificateRecord[];
  learningPaths: LearningPathRecord[];
  blogPosts: BlogPostRecord[];
  changelog: ChangelogEntry[];
  roster: StudentRosterRow[];
  revenueSeries: RevenuePoint[];
}

function createInitialStore(): MockStoreState {
  const demoHash = hashPassword('LuminaDemo2026!');

  const users: UserRecord[] = [
    {
      id: 'student-demo',
      name: 'ليان المنصور',
      nameEn: 'Layan Al-Mansoor',
      email: 'student@luminalearn.demo',
      passwordHash: demoHash,
      role: 'STUDENT',
      bioAr: 'مهندسة واجهات أمامية تسعى لإتقان هندسة التطبيقات السحابية الكاملة.',
      bioEn: 'Frontend engineer building mastery in full-stack cloud architecture.',
      interests: ['fullstack', 'design-systems', 'postgresql'],
      onboarded: true,
      createdAt: '2026-09-12T08:00:00.000Z',
    },
    {
      id: 'instructor-demo',
      name: 'م. طارق السالم',
      nameEn: 'Eng. Tariq Al-Salem',
      email: 'instructor@luminalearn.demo',
      passwordHash: demoHash,
      role: 'INSTRUCTOR',
      bioAr: 'مهندس معماري للأنظمة السحابية ومؤلف مناهج تطبيقية في هندسة الويب وقواعد البيانات.',
      bioEn: 'Cloud systems architect and curriculum author specializing in web engineering and relational data.',
      interests: ['fullstack', 'cloud-devops'],
      payoutAccount: 'acct_demo_lumina_tariq',
      onboarded: true,
      createdAt: '2026-06-01T08:00:00.000Z',
    },
    {
      id: 'admin-demo',
      name: 'سارة العتيبي',
      nameEn: 'Sara Al-Otaibi',
      email: 'admin@luminalearn.demo',
      passwordHash: demoHash,
      role: 'ADMIN',
      bioAr: 'مديرة العمليات الأكاديمية وضمان جودة المناهج في لومينا ليرن.',
      bioEn: 'Academic operations lead overseeing curriculum standards on LuminaLearn.',
      interests: ['fullstack', 'data-engineering'],
      onboarded: true,
      createdAt: '2026-05-01T08:00:00.000Z',
    },
  ];

  const courses: CourseRecord[] = [
    {
      id: 'course-fullstack',
      slug: 'fullstack-nextjs-architecture',
      titleAr: 'هندسة تطبيقات الويب الكاملة بـ Next.js 15 و Supabase',
      titleEn: 'Full-Stack Web Architecture with Next.js 15 & Supabase',
      subtitleAr: 'ابنِ أنظمة SaaS إنتاجية باستخدام App Router، Prisma ORM، ومصادقة الأدوار الآمنة.',
      subtitleEn: 'Build production SaaS applications with App Router, Prisma ORM, and role-based auth.',
      descriptionAr:
        'مسار عملي متكامل يأخذك من تصميم مخطط قواعد البيانات العلائقية في PostgreSQL عبر Prisma إلى بناء واجهات تفاعلية فائقة السرعة بـ Next.js 15 App Router، مع تطبيق أنماط المصادقة متعددة الأدوار ونشر التطبيق بأعلى معايير الأداء.',
      descriptionEn:
        'A hands-on engineering course guiding you from relational schema modeling in PostgreSQL with Prisma to responsive Server Components in Next.js 15 App Router, role-based access control, and production cloud deployment.',
      categoryAr: 'تطوير الويب المتكامل',
      categoryEn: 'Full-Stack Engineering',
      categorySlug: 'fullstack',
      level: 'INTERMEDIATE',
      imageUrl: '/images/course-fullstack.jpg',
      previewVideoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      price: 89,
      originalPrice: 129,
      rating: 4.9,
      studentsCount: 1420,
      totalHours: 14.5,
      isPublished: true,
      featured: true,
      instructorId: 'instructor-demo',
      instructorNameAr: 'م. طارق السالم',
      instructorNameEn: 'Eng. Tariq Al-Salem',
      instructorRoleAr: 'مهندس معماري للأنظمة السحابية',
      instructorRoleEn: 'Principal Cloud Systems Architect',
      outcomesAr: [
        'تصميم مخطط بيانات علائقي متكامل في Prisma و Supabase PostgreSQL',
        'تطبيق Server Components و Route Handlers مع التحقق الصارم بالمدخلات عبر Zod',
        'بناء نظام مصادقة بصلاحيات متعددة (Admin / Instructor / Student) باستخدام NextAuth.js',
        'تصميم طبقة Fallback ذكية لضمان عمل المنصة دون توقف في بيئات المعاينة',
      ],
      outcomesEn: [
        'Model relational schemas with Prisma ORM and Supabase PostgreSQL',
        'Architect Next.js 15 Server Components and Zod-validated Route Handlers',
        'Implement multi-role RBAC authentication with NextAuth.js',
        'Design zero-config fallback data layers for resilient deployments',
      ],
      chapters: [
        {
          id: 'ch-fs-1',
          titleAr: 'الوحدة الأولى: أساسيات معمارية App Router وتنظيم المشروع',
          titleEn: 'Module 1: App Router Architecture & Project Foundations',
          descriptionAr: 'فهم الفصل بين مكونات الخادم والعميل وهيكلة الطبقات القابلة للتوسع.',
          descriptionEn: 'Master Server vs Client component boundaries and scalable repository layering.',
          position: 1,
          isPublished: true,
          isFree: true,
          courseId: 'course-fullstack',
          lessons: [
            {
              id: 'ls-fs-1',
              titleAr: 'مقدمة في معمارية التطبيقات السحابية الحديثة',
              titleEn: 'Introduction to Modern Cloud App Architecture',
              summaryAr:
                'نظرة شاملة على بنية المنصة التعليمية، تدفق البيانات بين المتصفح والخادم، وكيفية تحقيق زمن استجابة منخفض مع الحفاظ على وضوح الكود.',
              summaryEn:
                'A comprehensive walkthrough of modern SaaS topology, server-client boundaries, and keeping response latency predictable at scale.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 14,
              position: 1,
              isFree: true,
              isPublished: true,
              chapterId: 'ch-fs-1',
              keyTakeawaysAr: [
                'دفع مكونات العميل إلى أطراف شجرة الواجهة لتحسين الأداء',
                'هيكلة طبقة الخدمات المستقلة عن واجهة المستخدم',
                'تجهيز متغيرات البيئة الآمنة بين التطوير والإنتاج',
              ],
              keyTakeawaysEn: [
                'Keep Client Components at the interactive leaves of the tree',
                'Decouple domain services from route UI components',
                'Separate server secrets from public client configuration',
              ],
              attachments: [
                {
                  id: 'att-fs-1',
                  nameAr: 'مخطط المعمارية الشاملة (PDF)',
                  nameEn: 'Reference Architecture Blueprint (PDF)',
                  url: '/api/attachments/att-fs-1',
                  fileSize: '1.8 MB',
                  fileType: 'PDF',
                  lessonId: 'ls-fs-1',
                  courseId: 'course-fullstack',
                },
                {
                  id: 'att-fs-2',
                  nameAr: 'قالب هيكل المشروع المبدئي (ZIP)',
                  nameEn: 'Starter Repository Structure (ZIP)',
                  url: '/api/attachments/att-fs-2',
                  fileSize: '420 KB',
                  fileType: 'ZIP',
                  lessonId: 'ls-fs-1',
                  courseId: 'course-fullstack',
                },
              ],
            },
            {
              id: 'ls-fs-2',
              titleAr: 'تصميم مخطط Prisma ORM المتوافق مع Supabase PostgreSQL',
              titleEn: 'Designing Relational Prisma Schemas for Supabase',
              summaryAr:
                'كتابة النماذج العلائقية للدورات والوحدات والدروس والمشتريات مع الفهارس المركبة والقيود المرجعية للحفاظ على سلامة البيانات.',
              summaryEn:
                'Authoring relational models for courses, chapters, lessons, progress, and certificates with composite indexes and referential integrity.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 22,
              position: 2,
              isFree: true,
              isPublished: true,
              chapterId: 'ch-fs-1',
              keyTakeawaysAr: [
                'استخدام DIRECT_URL للترحيلات و DATABASE_URL للاتصال المجمّع (pgBouncer)',
                'فرض فهرس فريد لزوج (userId, lessonId) في جدول التقدم',
                'عزل طبقة البيانات لدعم وضع المعاينة الفوري',
              ],
              keyTakeawaysEn: [
                'Configure pooled DATABASE_URL alongside DIRECT_URL for migrations',
                'Enforce unique (userId, lessonId) constraints for progress tracking',
                'Isolate repository adapters to support zero-config previews',
              ],
              attachments: [
                {
                  id: 'att-fs-3',
                  nameAr: 'ملف schema.prisma المرجعي (SQL/Prisma)',
                  nameEn: 'Annotated Prisma Schema Reference (SQL)',
                  url: '/api/attachments/att-fs-3',
                  fileSize: '64 KB',
                  fileType: 'SQL',
                  lessonId: 'ls-fs-2',
                  courseId: 'course-fullstack',
                },
              ],
            },
          ],
        },
        {
          id: 'ch-fs-2',
          titleAr: 'الوحدة الثانية: المصادقة متعددة الأدوار وتجربة التعلم التفاعلية',
          titleEn: 'Module 2: Multi-Role Auth & Interactive Lesson Player',
          descriptionAr: 'بناء صلاحيات الطالب والمدرب والمدير مع تتبع التقدم اللحظي.',
          descriptionEn: 'Implement RBAC authorization alongside real-time lesson completion workflows.',
          position: 2,
          isPublished: true,
          isFree: false,
          courseId: 'course-fullstack',
          lessons: [
            {
              id: 'ls-fs-3',
              titleAr: 'إعداد NextAuth.js بصلاحيات الأدوار الثلاثة',
              titleEn: 'Configuring NextAuth.js with 3-Tier RBAC',
              summaryAr:
                'تخصيص callbacks لرموز JWT والجلسات لحمل دور المستخدم بأمان، والتحقق من الصلاحيات على مستوى الخادم قبل تنفيذ أي تعديل.',
              summaryEn:
                'Customizing JWT and session callbacks to propagate user roles securely and enforcing server-side authorization checks on mutations.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 19,
              position: 1,
              isFree: false,
              isPublished: true,
              chapterId: 'ch-fs-2',
              keyTakeawaysAr: [
                'تشفير كلمات المرور بخوارزمية scrypt على الخادم فقط',
                'التحقق من الدور في مسارات /api/instructor لمنع الوصول غير المصرح',
                'توفير مبدّل دخول تجريبي آمن للمعاينة الفورية',
              ],
              keyTakeawaysEn: [
                'Hash credentials server-side using salted scrypt',
                'Guard instructor mutation endpoints with strict role checks',
                'Provide instant demo role switching for sandbox evaluation',
              ],
              attachments: [
                {
                  id: 'att-fs-4',
                  nameAr: 'دليل التحقق الأمني للمصادقة (PDF)',
                  nameEn: 'RBAC Security Checklist (PDF)',
                  url: '/api/attachments/att-fs-4',
                  fileSize: '910 KB',
                  fileType: 'PDF',
                  lessonId: 'ls-fs-3',
                  courseId: 'course-fullstack',
                },
              ],
            },
            {
              id: 'ls-fs-4',
              titleAr: 'تتبع تقدم الطالب لحظياً وتحديث الشجرة التفاعلية',
              titleEn: 'Real-Time Progress Tracking & Optimistic UI',
              summaryAr:
                'بناء نقطة نهاية تحديث حالة الدرس وحساب نسبة الإنجاز بدقة فورية لتحديث شريط التقدم وإصدار الشهادة تلقائياً عند 100%.',
              summaryEn:
                'Building idempotent lesson completion endpoints that recalculate course completion ratios and trigger certificate issuance at 100%.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 16,
              position: 2,
              isFree: false,
              isPublished: true,
              chapterId: 'ch-fs-2',
              keyTakeawaysAr: [
                'إدارة الحالة المتفائلة (Optimistic Updates) مع الاستعادة عند الخطأ',
                'توليد رمز تحقق فريد للشهادة تلقائياً فور بلوغ نسبة 100%',
              ],
              keyTakeawaysEn: [
                'Apply optimistic state updates with rollback safety',
                'Automatically mint unique verification codes at 100% completion',
              ],
              attachments: [],
            },
          ],
        },
        {
          id: 'ch-fs-3',
          titleAr: 'الوحدة الثالثة: استوديو المدرب بالسحب والإفلات وتصدير التقارير',
          titleEn: 'Module 3: Drag-and-Drop Authoring & Analytics Export',
          descriptionAr: 'تمكين المدرب من ترتيب المناهج ومراقبة أداء الطلاب بوضوح.',
          descriptionEn: 'Empower instructors with accessible curriculum reordering and CSV reporting.',
          position: 3,
          isPublished: true,
          isFree: false,
          courseId: 'course-fullstack',
          lessons: [
            {
              id: 'ls-fs-5',
              titleAr: 'بناء منشئ المناهج التفاعلي باستخدام dnd-kit',
              titleEn: 'Building an Accessible Course Builder with dnd-kit',
              summaryAr:
                'تطبيق السحب والإفلات لإعادة ترتيب الوحدات والدروس بسلاسة على سطح المكتب والهاتف، وحفظ الترتيب الجديد عبر واجهة برمجية متزامنة.',
              summaryEn:
                'Implementing pointer and keyboard-accessible chapter reordering with immediate batch persistence to the server.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 21,
              position: 1,
              isFree: false,
              isPublished: true,
              chapterId: 'ch-fs-3',
              keyTakeawaysAr: [
                'دعم السحب بلوحة المفاتيح واللمس لتجربة وصول شاملة',
                'تحديث حقول position دفعة واحدة دون تضارب في الفهارس',
              ],
              keyTakeawaysEn: [
                'Support keyboard and touch sensors for accessible sorting',
                'Persist batch position arrays atomically on reorder',
              ],
              attachments: [
                {
                  id: 'att-fs-5',
                  nameAr: 'مقتطفات كود إعادة الترتيب (DOC)',
                  nameEn: 'Reorder Mutation Patterns (DOC)',
                  url: '/api/attachments/att-fs-5',
                  fileSize: '310 KB',
                  fileType: 'DOC',
                  lessonId: 'ls-fs-5',
                  courseId: 'course-fullstack',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'course-design',
      slug: 'product-design-systems',
      titleAr: 'تصميم أنظمة واجهات المستخدم وتجربة التعلم الهادئة',
      titleEn: 'Product Design Systems & Calm Learning Interfaces',
      subtitleAr: 'ابتكر نظم تصميم ثنائية اللغة (RTL/LTR) تجمع بين الوضوح الطباعي ودقة التباين.',
      subtitleEn: 'Craft bilingual RTL/LTR design systems rooted in typographic hierarchy and WCAG AA contrast.',
      descriptionAr:
        'تعلّم كيفية بناء نظام تصميم عملي ومتسق لتطبيقات الويب الحديثة مع التركيز على دعم العربية (RTL) والإنجليزية (LTR)، التوازن البصري بين الوضعين الفاتح والداكن، وصياغة مكونات مركّزة تحترم انتباه المستخدم.',
      descriptionEn:
        'Learn how to engineer cohesive bilingual design systems for modern web products—covering RTL mirroring, light/dark optical contrast, tabular numerals, and distraction-free study layouts.',
      categoryAr: 'تصميم المنتجات الرقمية',
      categoryEn: 'Product Design',
      categorySlug: 'design',
      level: 'BEGINNER',
      imageUrl: '/images/course-design.jpg',
      previewVideoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      price: 69,
      originalPrice: 99,
      rating: 4.8,
      studentsCount: 980,
      totalHours: 9.5,
      isPublished: true,
      featured: true,
      instructorId: 'instructor-demo',
      instructorNameAr: 'أ. نورة الراشد',
      instructorNameEn: 'Noura Al-Rashid',
      instructorRoleAr: 'قائدة تصميم أنظمة الواجهات',
      instructorRoleEn: 'Staff Design Systems Lead',
      outcomesAr: [
        'تطبيق قاعدة التوزيع اللوني 60-30-10 في الواجهات التعليمية',
        'ضبط التسلسل الطباعي ثنائي اللغة والأرقام المجدولة',
        'تصميم مكونات قابلة للتكيّف بين RTL و LTR دون تكسّر في الهوامش',
      ],
      outcomesEn: [
        'Apply disciplined 60-30-10 color balance across editorial and study layouts',
        'Pair Arabic and Latin typefaces with tabular numeric alignment',
        'Build logical-property layouts that mirror seamlessly across RTL and LTR',
      ],
      chapters: [
        {
          id: 'ch-ds-1',
          titleAr: 'الوحدة الأولى: المبادئ البصرية والتسلسل الطباعي',
          titleEn: 'Module 1: Visual Clarity & Typographic Hierarchy',
          descriptionAr: 'تأسيس شبكة التباعد، اختيار الخطوط العربية واللاتينية، وضبط التباين.',
          descriptionEn: 'Establish spatial grids, bilingual font pairings, and optical contrast.',
          position: 1,
          isPublished: true,
          isFree: true,
          courseId: 'course-design',
          lessons: [
            {
              id: 'ls-ds-1',
              titleAr: 'هندسة التباين وتوزيع الألوان 60-30-10',
              titleEn: 'Contrast Engineering & 60-30-10 Palette Discipline',
              summaryAr: 'كيفية اختيار ألوان خلفية هادئة تمنح القارئ راحة بصرية لفترات الدراسة الطويلة.',
              summaryEn: 'Selecting calm neutral surfaces and disciplined focal accents for extended reading.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 15,
              position: 1,
              isFree: true,
              isPublished: true,
              chapterId: 'ch-ds-1',
              keyTakeawaysAr: ['التأكد من نسبة تباين 4.5:1 للنصوص الأساسية', 'تجنب الإشارات اللونية المنفردة دون نص مرافق'],
              keyTakeawaysEn: ['Enforce 4.5:1 WCAG AA contrast for body prose', 'Always pair semantic hue with explicit labels'],
              attachments: [
                {
                  id: 'att-ds-1',
                  nameAr: 'دليل الألوان والرموز التصميمية (FIG)',
                  nameEn: 'Design Tokens & Palette Spec (FIG)',
                  url: '/api/attachments/att-ds-1',
                  fileSize: '2.4 MB',
                  fileType: 'FIG',
                  lessonId: 'ls-ds-1',
                  courseId: 'course-design',
                },
              ],
            },
            {
              id: 'ls-ds-2',
              titleAr: 'التصميم المنطقي لدعم العربية (RTL) والإنجليزية (LTR)',
              titleEn: 'Logical Properties for Seamless RTL & LTR Mirroring',
              summaryAr: 'استخدام الهوامش المنطقية ps/pe/ms/me لضمان انعكاس دقيق للواجهات.',
              summaryEn: 'Using CSS logical properties so navigation, trees, and icons flip gracefully.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 18,
              position: 2,
              isFree: false,
              isPublished: true,
              chapterId: 'ch-ds-1',
              keyTakeawaysAr: ['استبدال الاتجاهات الثابتة بخصائص منطقية', 'توحيد اتجاه الأيقونات المعبرة عن التقدم'],
              keyTakeawaysEn: ['Replace physical left/right rules with start/end logical classes', 'Mirror directional chevrons cleanly'],
              attachments: [],
            },
          ],
        },
        {
          id: 'ch-ds-2',
          titleAr: 'الوحدة الثانية: مكونات مشغل الدروس والشهادات',
          titleEn: 'Module 2: Study Player & Printable Certificate Craft',
          descriptionAr: 'تطبيق عملي لبناء شجرة دروس هادئة وشهادة قابلة للطباعة.',
          descriptionEn: 'Hands-on patterns for split study panes and print-ready credential layouts.',
          position: 2,
          isPublished: true,
          isFree: false,
          courseId: 'course-design',
          lessons: [
            {
              id: 'ls-ds-3',
              titleAr: 'تصميم واجهة الدراسة الخالية من المشتتات',
              titleEn: 'Designing Distraction-Free Study Viewports',
              summaryAr: 'موازنة مساحة الفيديو مع شجرة المنهج القابلة للطي على الشاشات الصغيرة.',
              summaryEn: 'Balancing video focus with collapsible mobile curriculum drawers.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 20,
              position: 1,
              isFree: false,
              isPublished: true,
              chapterId: 'ch-ds-2',
              keyTakeawaysAr: ['تقليل عناصر الواجهة أثناء تشغيل الفيديو', 'إبقاء زر إكمال الدرس في متناول الإبهام على الجوال'],
              keyTakeawaysEn: ['Minimize chrome around active video playback', 'Keep lesson completion within thumb reach on mobile'],
              attachments: [],
            },
          ],
        },
      ],
    },
    {
      id: 'course-data',
      slug: 'data-engineering-postgres',
      titleAr: 'هندسة البيانات والتحليلات المتقدمة بـ PostgreSQL',
      titleEn: 'Data Engineering & Analytics with PostgreSQL',
      subtitleAr: 'أداء الاستعلامات، الفهرسة الذكية، وبناء لوحات التحليلات اللحظية للتطبيقات السحابية.',
      subtitleEn: 'Query optimization, indexing strategies, and real-time analytics pipelines on PostgreSQL.',
      descriptionAr:
        'تعمق في قدرات PostgreSQL الحديثة لبناء طبقة بيانات عالية الموثوقية للتطبيقات التعليمية والتجارية: من تصميم الجداول المطبّعة إلى استعلامات النوافذ (Window Functions) وتحسين خطط التنفيذ.',
      descriptionEn:
        'Deep-dive into PostgreSQL engineering for modern cloud applications: covering normalized modeling, indexing strategies, window functions, and analytical reporting queries.',
      categoryAr: 'هندسة البيانات',
      categoryEn: 'Data Engineering',
      categorySlug: 'data',
      level: 'ADVANCED',
      imageUrl: '/images/course-data.jpg',
      previewVideoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      price: 99,
      originalPrice: 139,
      rating: 4.9,
      studentsCount: 760,
      totalHours: 16,
      isPublished: true,
      featured: true,
      instructorId: 'instructor-demo',
      instructorNameAr: 'د. فيصل الحربي',
      instructorNameEn: 'Dr. Faisal Al-Harbi',
      instructorRoleAr: 'خبير قواعد البيانات والأنظمة التحليلية',
      instructorRoleEn: 'Database Systems & Analytics Specialist',
      outcomesAr: [
        'تحليل خطط التنفيذ EXPLAIN ANALYZE وتسريع الاستعلامات البطيئة',
        'تصميم الفهارس المركبة والجزئية لقواعد بيانات SaaS متعددة المستأجرين',
        'بناء تقارير الإيرادات ونسب الإنجاز باستخدام CTEs و Window Functions',
      ],
      outcomesEn: [
        'Interpret EXPLAIN ANALYZE plans and eliminate sequential scan bottlenecks',
        'Design composite and partial indexes for multi-tenant SaaS workloads',
        'Construct cohort completion and revenue reports with SQL window functions',
      ],
      chapters: [
        {
          id: 'ch-dt-1',
          titleAr: 'الوحدة الأولى: الفهرسة المتقدمة وتحليل الأداء',
          titleEn: 'Module 1: Advanced Indexing & Query Profiling',
          descriptionAr: 'فهم بنية B-Tree و GIN وقياس تكلفة الاستعلامات بدقة.',
          descriptionEn: 'Understand B-Tree internals, composite index order, and query profiling.',
          position: 1,
          isPublished: true,
          isFree: true,
          courseId: 'course-data',
          lessons: [
            {
              id: 'ls-dt-1',
              titleAr: 'قراءة خطط التنفيذ EXPLAIN ANALYZE عملياً',
              titleEn: 'Practical Guide to EXPLAIN ANALYZE',
              summaryAr: 'تشخيص الاستعلامات البطيئة في جداول التقدم والمشتريات وتحسينها بخطوات قابلة للقياس.',
              summaryEn: 'Diagnosing slow enrollment and progress queries with measurable latency reductions.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 24,
              position: 1,
              isFree: true,
              isPublished: true,
              chapterId: 'ch-dt-1',
              keyTakeawaysAr: ['التمييز بين Index Scan و Bitmap Heap Scan', 'تقليل عمليات القراءة من القرص عبر الفهارس المغطية'],
              keyTakeawaysEn: ['Distinguish Index Scans from sequential table reads', 'Use covering indexes to cut heap lookups'],
              attachments: [
                {
                  id: 'att-dt-1',
                  nameAr: 'تمارين تحسين الاستعلامات (SQL)',
                  nameEn: 'Query Optimization Lab Workbook (SQL)',
                  url: '/api/attachments/att-dt-1',
                  fileSize: '128 KB',
                  fileType: 'SQL',
                  lessonId: 'ls-dt-1',
                  courseId: 'course-data',
                },
              ],
            },
            {
              id: 'ls-dt-2',
              titleAr: 'استعلامات النوافذ لتحليل إتمام الدورات',
              titleEn: 'Window Functions for Learner Completion Cohorts',
              summaryAr: 'حساب نسب التقدم التراكمية ومعدلات الاحتفاظ الشهري في استعلام SQL واحد.',
              summaryEn: 'Compute cumulative completion rates and monthly cohort retention in a single SQL pass.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 26,
              position: 2,
              isFree: false,
              isPublished: true,
              chapterId: 'ch-dt-1',
              keyTakeawaysAr: ['استخدام OVER PARTITION BY لحساب الإجماليات دون فقدان الصفوف', 'تهيئة المخرجات مباشرة للوحات التحكم'],
              keyTakeawaysEn: ['Aggregate per-course metrics without collapsing row detail', 'Shape analytical datasets directly for dashboard charts'],
              attachments: [],
            },
          ],
        },
      ],
    },
    {
      id: 'course-cloud',
      slug: 'cloud-deployment-scalability',
      titleAr: 'الحوسبة السحابية والنشر المستمر للمنصات الرقمية',
      titleEn: 'Cloud Deployment & Continuous Delivery Foundations',
      subtitleAr: 'استراتيجيات النشر بدون توقف، مراقبة الموثوقية، وإدارة تخزين الوسائط السحابية.',
      subtitleEn: 'Zero-downtime deployments, observability fundamentals, and cloud media storage pipelines.',
      descriptionAr:
        'تعرف على المنهجية العملية لنشر وإدارة تطبيقات الويب السحابية بثقة، بدءاً من إعداد بيئات المعاينة الآلية وحتى تأمين ملفات الدورات والمرفقات عبر Supabase Storage وخطوط CI/CD.',
      descriptionEn:
        'Master pragmatic cloud operations for web platforms—from automated preview environments and secret hygiene to securing course media with signed cloud URLs.',
      categoryAr: 'السحابة والبنية التحتية',
      categoryEn: 'Cloud & DevOps',
      categorySlug: 'cloud',
      level: 'INTERMEDIATE',
      imageUrl: '/images/course-cloud.jpg',
      previewVideoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      price: 79,
      originalPrice: 109,
      rating: 4.8,
      studentsCount: 645,
      totalHours: 11,
      isPublished: true,
      featured: true,
      instructorId: 'instructor-demo',
      instructorNameAr: 'م. طارق السالم',
      instructorNameEn: 'Eng. Tariq Al-Salem',
      instructorRoleAr: 'مهندس معماري للأنظمة السحابية',
      instructorRoleEn: 'Principal Cloud Systems Architect',
      outcomesAr: [
        'إعداد خطوط النشر التلقائي واختبارات البناء قبل الإطلاق',
        'حماية الملفات والمرفقات عبر روابط موقّعة مؤقتة في Supabase Storage',
        'تصميم سياسات التخزين المؤقت (Caching) لتقليل زمن التحميل العالمي',
      ],
      outcomesEn: [
        'Configure automated CI build checks and zero-downtime releases',
        'Protect downloadable course assets using short-lived signed URLs',
        'Apply edge caching strategies for sub-second global page loads',
      ],
      chapters: [
        {
          id: 'ch-cl-1',
          titleAr: 'الوحدة الأولى: جاهزية الإنتاج وإدارة الأسرار السحابية',
          titleEn: 'Module 1: Production Readiness & Secret Hygiene',
          descriptionAr: 'تنظيم متغيرات البيئة وتأمين الاتصال بين الخادم والتخزين السحابي.',
          descriptionEn: 'Structure environment secrets and secure server-to-storage communication.',
          position: 1,
          isPublished: true,
          isFree: true,
          courseId: 'course-cloud',
          lessons: [
            {
              id: 'ls-cl-1',
              titleAr: 'تأمين تخزين ملفات الدورات عبر الروابط الموقّعة',
              titleEn: 'Securing Course Media with Signed Storage URLs',
              summaryAr: 'كيفية منع الروابط المباشرة غير المصرح بها وتوليد روابط تنزيل صالحة للطلاب المسجلين فقط.',
              summaryEn: 'Prevent unauthorized asset scraping by issuing short-lived signed download URLs exclusively to enrolled learners.',
              videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
              durationMin: 17,
              position: 1,
              isFree: true,
              isPublished: true,
              chapterId: 'ch-cl-1',
              keyTakeawaysAr: ['التحقق من سجل الشراء قبل إصدار رابط التحميل', 'تحديد مدة صلاحية قصيرة لروابط الملفات الخاصة'],
              keyTakeawaysEn: ['Verify active course purchase before generating download URLs', 'Use short expiration windows for private attachments'],
              attachments: [],
            },
          ],
        },
      ],
    },
  ];

  // Demo student is enrolled in course-fullstack (3/5 completed) and course-design (3/3 completed -> certificate ready!)
  const purchases: PurchaseRecord[] = [
    {
      id: 'pur-demo-1',
      userId: 'student-demo',
      courseId: 'course-fullstack',
      amount: 89,
      currency: 'USD',
      status: 'COMPLETED',
      createdAt: '2026-10-14T10:30:00.000Z',
    },
    {
      id: 'pur-demo-2',
      userId: 'student-demo',
      courseId: 'course-design',
      amount: 69,
      currency: 'USD',
      status: 'COMPLETED',
      createdAt: '2026-09-20T09:15:00.000Z',
    },
  ];

  const progress: UserProgressRecord[] = [
    { userId: 'student-demo', lessonId: 'ls-fs-1', isCompleted: true, completedAt: '2026-10-15T12:00:00.000Z' },
    { userId: 'student-demo', lessonId: 'ls-fs-2', isCompleted: true, completedAt: '2026-10-18T14:20:00.000Z' },
    { userId: 'student-demo', lessonId: 'ls-fs-3', isCompleted: true, completedAt: '2026-10-22T18:45:00.000Z' },
    // All 3 lessons of course-design completed
    { userId: 'student-demo', lessonId: 'ls-ds-1', isCompleted: true, completedAt: '2026-09-22T11:00:00.000Z' },
    { userId: 'student-demo', lessonId: 'ls-ds-2', isCompleted: true, completedAt: '2026-09-25T16:10:00.000Z' },
    { userId: 'student-demo', lessonId: 'ls-ds-3', isCompleted: true, completedAt: '2026-09-29T19:00:00.000Z' },
  ];

  const certificates: CertificateRecord[] = [
    {
      id: 'cert-demo-100',
      verificationCode: 'LUM-2026-DS94-821A',
      userId: 'student-demo',
      courseId: 'course-design',
      recipientName: 'ليان المنصور / Layan Al-Mansoor',
      courseTitleAr: 'تصميم أنظمة واجهات المستخدم وتجربة التعلم الهادئة',
      courseTitleEn: 'Product Design Systems & Calm Learning Interfaces',
      instructorNameAr: 'أ. نورة الراشد',
      instructorNameEn: 'Noura Al-Rashid',
      issuedAt: '2026-09-29T19:05:00.000Z',
      totalHours: 9.5,
    },
  ];

  const learningPaths: LearningPathRecord[] = [
    {
      id: 'path-fullstack',
      titleAr: 'مسار مهندس تطبيقات SaaS المتكاملة',
      titleEn: 'Full-Stack SaaS Engineer Track',
      descriptionAr: 'تدرّج من بناء واجهات Next.js السريعة إلى قواعد بيانات Supabase ونشر الأنظمة السحابية.',
      descriptionEn: 'Progress from Next.js App Router architecture through PostgreSQL engineering to cloud delivery.',
      coursesCount: 3,
      totalHours: 41.5,
      levelAr: 'متوسط إلى متقدم',
      levelEn: 'Intermediate to Advanced',
      courseSlugs: ['fullstack-nextjs-architecture', 'data-engineering-postgres', 'cloud-deployment-scalability'],
    },
    {
      id: 'path-product-ui',
      titleAr: 'مسار تصميم وتطوير أنظمة الواجهات',
      titleEn: 'Design Systems & UI Architecture Track',
      descriptionAr: 'اجمع بين دقة التصميم ثنائي اللغة RTL/LTR والتنفيذ الهندسي النظيف بمكونات React الحديثة.',
      descriptionEn: 'Unite bilingual RTL/LTR product design craft with clean React component implementation.',
      coursesCount: 2,
      totalHours: 24,
      levelAr: 'مبتدئ إلى متوسط',
      levelEn: 'Beginner to Intermediate',
      courseSlugs: ['product-design-systems', 'fullstack-nextjs-architecture'],
    },
    {
      id: 'path-data-cloud',
      titleAr: 'مسار البنية السحابية وهندسة البيانات',
      titleEn: 'Cloud Infrastructure & Data Track',
      descriptionAr: 'إتقان PostgreSQL التحليلي وتأمين التخزين السحابي وخطوط النشر الموثوقة.',
      descriptionEn: 'Master analytical PostgreSQL workloads, signed cloud storage, and reliable CI/CD delivery.',
      coursesCount: 2,
      totalHours: 27,
      levelAr: 'متقدم',
      levelEn: 'Advanced',
      courseSlugs: ['data-engineering-postgres', 'cloud-deployment-scalability'],
    },
  ];

  const blogPosts: BlogPostRecord[] = [
    {
      slug: 'distraction-free-course-players',
      titleAr: 'كيف يرفع التصميم الهادئ لمشغل الدروس نسبة إتمام الدورات بنسبة 34%؟',
      titleEn: 'How Distraction-Free Lesson Players Lift Course Completion by 34%',
      excerptAr:
        'تحليل عملي لكيفية تقليل العبء المعرفي في واجهات التعلم الرقمي عبر تخطيط مقسوم واضح، شريط تقدم لحظي، وإبراز مرفقات الدرس في سياقها.',
      excerptEn:
        'A practical breakdown of reducing cognitive friction in digital study rooms through calm split layouts, real-time progress cues, and contextual attachments.',
      categoryAr: 'تجربة التعلم',
      categoryEn: 'Learning Experience',
      authorAr: 'أ. نورة الراشد',
      authorEn: 'Noura Al-Rashid',
      publishedAt: '2026-11-12',
      readMinutes: 6,
      coverImage: '/images/course-design.jpg',
      contentAr: `## لماذا يتوقف الطلاب عند الدرس الثالث؟

تُظهر ملاحظات منصات التعليم الرقمي أن معظم المتعلمين لا يغادرون الدورة بسبب صعوبة المادة العلمية، بل بسبب **التشتت البصري** في واجهة الدراسة: قوائم مزدحمة، تنبيهات متلاحقة، وصعوبة الوصول إلى ملفات التمارين أثناء المشاهدة.

### ثلاث قواعد هندسية لغرفة دراسة مركّزة

1. **مرساة بصرية واحدة**: اجعل مشغل الفيديو العنصر المهيمن في الشاشة بنسبة تتراوح بين 65% و70% من العرض المتاح على سطح المكتب.
2. **شجرة منهج قابلة للطي**: يجب أن يتمكن الطالب من رؤية موقعه الحالي في الوحدة بلمحة واحدة، وإخفاء الشجرة بالكامل عند الحاجة للتركيز العميق أو عبر قائمة سفلية سلسة على الجوال.
3. **تغذية راجعة فورية عند الإنجاز**: عند الضغط على زر *إكمال الدرس*، يجب أن يتحدث شريط التقدم لحظياً باستخدام أرقام مجدولة (\`tabular-nums\`) مع الانتقال السلس للدرس التالي.

\`\`\`ts
// حساب نسبة الإنجاز اللحظية
export function computeCompletionPercent(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}
\`\`\`

### الشهادة كمحفز ختامي موثق

عندما يرى المتدرب المسافة الدقيقة المتبقية للوصول إلى \`100%\` وإصدار شهادة إتمام برقم تحقق فريد، تتحول العملية التعليمية من مشاهدة سلبية إلى مسار واضح المعالم.`,
      contentEn: `## Why Learners Drop Off Around Lesson Three

Across digital academies, learner drop-off rarely stems from curriculum depth alone—it is overwhelmingly driven by **interface friction**: crowded sidebars, competing visual chrome, and hunting for downloadable files while watching a lecture.

### Three Architectural Principles for Calm Study Rooms

1. **One Dominant Focal Anchor**: Dedicate 65%–70% of desktop viewport width to the responsive video player and structured lesson notes.
2. **Collapsible Curriculum Tree**: Keep chapter hierarchy one glance away on desktop, and collapse it into a clean slide-over drawer on mobile so playback and completion stay front and center.
3. **Immediate Progress Feedback**: Clicking *Complete Lesson* should update the progress bar immediately using tabular numerals (\`tabular-nums\`) and smoothly cue the next module.

\`\`\`ts
// Real-time completion ratio calculation
export function computeCompletionPercent(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}
\`\`\`

### Verifiable Completion Credentials

Showing learners the exact remaining distance to \`100%\`—and issuing a printable PDF certificate with a unique verification code the moment they finish—turns passive video viewing into structured momentum.`,
    },
    {
      slug: 'zero-config-prisma-supabase-architecture',
      titleAr: 'معمارية Zero-Config Fallback: كيف يعمل نظام LMS بسلاسة مع وبدون قاعدة بيانات',
      titleEn: 'Zero-Config Fallback Architecture for Prisma & Supabase LMS Platforms',
      excerptAr:
        'استراتيجية عزل طبقة البيانات التي تسمح بنشر ومعاينة منصة تعليمية كاملة فوراً دون أخطاء 500، مع الترقية التلقائية إلى Supabase PostgreSQL.',
      excerptEn:
        'How to isolate your repository layer so an EdTech platform boots cleanly in zero-config preview mode and upgrades automatically when DATABASE_URL is supplied.',
      categoryAr: 'الهندسة الخلفية',
      categoryEn: 'Backend Architecture',
      authorAr: 'م. طارق السالم',
      authorEn: 'Eng. Tariq Al-Salem',
      publishedAt: '2026-10-28',
      readMinutes: 7,
      coverImage: '/images/course-fullstack.jpg',
      contentAr: `## التحدي في معاينة تطبيقات Full-Stack

عندما يقوم عميل أو مقيّم بفتح رابط معاينة لتطبيق يعتمد على Prisma و PostgreSQL دون تهيئة متغير \`DATABASE_URL\`، تفشل معظم المشاريع التقليدية بخطأ \`500 Internal Server Error\`.

### نمط مستودع البيانات المزدوج (Dual Repository Pattern)

الحل الهندسي النظيف يبدأ بفحص \`process.env.DATABASE_URL\` قبل تهيئة \`PrismaClient\` إطلاقاً:

- عند **غياب المتغير**: تعمل واجهات API ومكونات الخادم ضد مخزن ذاكرة غني ثنائي اللغة يدعم القراءة والكتابة لحظياً.
- عند **توفير رابط Supabase**: يتم توجيه نفس العقود البرمجية (Repository Contracts) تلقائياً إلى Prisma ORM وقاعدة PostgreSQL الحقيقية.

### لماذا نفضل PostgreSQL + Supabase لأنظمة LMS؟

تتطلب أنظمة التعلم علاقات صارمة متعددة المستويات (\`Course → Chapter → Lesson → UserProgress\`) واستعلامات تجميعية دقيقة لنسب الإنجاز والمبيعات، وهو ما تتفوق فيه قواعد البيانات العلائقية عبر الفهارس الفريدة والقيود المرجعية.`,
      contentEn: `## The Preview Friction Problem in Full-Stack Apps

When evaluators or prospective buyers launch a full-stack LMS preview without configuring \`DATABASE_URL\`, tightly coupled Prisma setups immediately crash with \`500 Internal Server Error\`.

### The Dual Repository Pattern

By checking \`process.env.DATABASE_URL\` strictly before instantiating \`PrismaClient\`:

- **When unset**: All API routes and Server Components serve rich, mutable bilingual data from an in-memory store with valid HTTP 200 JSON responses.
- **When Supabase is connected**: The exact same repository interface delegates cleanly to Prisma ORM and PostgreSQL without changing a single UI component.

### Why PostgreSQL + Supabase Fits LMS Workloads

Hierarchical curricula (\`Course → Chapter → Lesson → UserProgress\`), unique enrollment constraints, and revenue cohort reporting naturally thrive on relational integrity and SQL indexing.`,
    },
    {
      slug: 'bilingual-rtl-ltr-edtech-typography',
      titleAr: 'دليل الطباعة العربية والإنجليزية في المنصات التعليمية الحديثة',
      titleEn: 'Bilingual Arabic & English Typography for Modern EdTech Platforms',
      excerptAr:
        'كيف نزاوج بين IBM Plex Sans Arabic و Plus Jakarta Sans لضمان قراءة مريحة للدروس، مع ضبط الأرقام المجدولة في الجداول والتقارير.',
      excerptEn:
        'Pairing IBM Plex Sans Arabic with Plus Jakarta Sans for long-form readability, crisp headings, and aligned tabular figures across dashboards.',
      categoryAr: 'تصميم النظم',
      categoryEn: 'Design Systems',
      authorAr: 'د. فيصل الحربي',
      authorEn: 'Dr. Faisal Al-Harbi',
      publishedAt: '2026-10-05',
      readMinutes: 5,
      coverImage: '/images/course-data.jpg',
      contentAr: `## التوازن الطباعي بين العربية واللاتينية

أحد أكبر التحديات في بناء منصة تعليمية ثنائية اللغة هو اختلاف ارتفاع الحروف (x-height) وكثافة الخط بين النصوص العربية واللاتينية.

### توصياتنا العملية في لومينا ليرن

- استخدام **IBM Plex Sans Arabic** للنصوص والعناوين العربية بفضل وضوحه الممتاز في القراءة الطويلة.
- استخدام **Plus Jakarta Sans** للنصوص الإنجليزية لمنح العناوين طابعاً أكاديمياً معاصراً.
- فرض \`font-variant-numeric: tabular-nums\` على جميع الأسعار، مدد الدروس، نسب الإنجاز، وأعمدة جداول المدرب لضمان اصطفاف عمودي دقيق.`,
      contentEn: `## Balancing Arabic & Latin Optical Rhythm

Building a genuinely bilingual LMS means resolving height, weight, and rhythm differences between Arabic and Latin scripts rather than treating RTL as an afterthought.

### Our Production Stack in LuminaLearn

- **IBM Plex Sans Arabic** for crisp Arabic legibility across both display headings and extended lesson notes.
- **Plus Jakarta Sans** for contemporary English display clarity and body scannability.
- Strict \`font-variant-numeric: tabular-nums\` across pricing cards, lesson durations, progress indicators, and TanStack Table metrics.`,
    },
  ];

  const changelog: ChangelogEntry[] = [
    {
      version: 'v2.4.0',
      date: '2026-11-22',
      titleAr: 'مولد الشهادات التلقائي بصيغة PDF وتصدير تقارير CSV',
      titleEn: 'Automated PDF Certificate Engine & UTF-8 CSV Reporting',
      summaryAr: 'إصدار شهادات إتمام قابلة للتحميل والطباعة فور بلوغ 100% مع دعم كامل للغة العربية في تقارير المدرب.',
      summaryEn: 'Instant printable & downloadable PDF certificates upon 100% completion plus UTF-8 BOM CSV exports for instructors.',
      changesAr: [
        'توليد ملف PDF رسمي باسم الطالب وتاريخ الإنجاز ورقم التحقق الفريد LUM-2026',
        'إضافة تصدير CSV لجدول تقدم الطلاب في استوديو المدرب مع دعم الترميز العربي',
        'تحسين تجربة شجرة الدروس على الجوال عبر درج تنقل سريع قابل للطي',
      ],
      changesEn: [
        'Client-side PDF certificate download with recipient name, completion date, and unique LUM-2026 verification code',
        'Added UTF-8 BOM CSV export to the Instructor Studio TanStack Table',
        'Refined mobile lesson player with a collapsible curriculum drawer',
      ],
    },
    {
      version: 'v2.2.0',
      date: '2026-10-18',
      titleAr: 'منشئ الدورات بالسحب والإفلات في استوديو المدرب',
      titleEn: 'Drag-and-Drop Course Builder in Instructor Studio',
      summaryAr: 'إعادة ترتيب الوحدات والدروس بالسحب والإفلات مع حفظ فوري للترتيب وتبديل حالة النشر.',
      summaryEn: 'Accessible chapter & lesson reordering powered by dnd-kit with instant persistence and publish toggles.',
      changesAr: [
        'دعم السحب والإفلات للوحدات والدروس مع لوحة المفاتيح واللمس',
        'إضافة وحدة أو درس جديد مباشرة من لوحة استوديو المدرب',
        'لوحة رسوم بيانية للإيرادات الشهرية ونمو التسجيلات',
      ],
      changesEn: [
        'Pointer, touch, and keyboard-accessible curriculum drag-and-drop sorting',
        'Inline creation of new chapters and lessons inside Instructor Studio',
        'Monthly revenue and enrollment analytics visualizations via Recharts',
      ],
    },
    {
      version: 'v2.0.0',
      date: '2026-09-09',
      titleAr: 'طبقة Zero-Config Fallback ودعم ثنائي اللغة RTL/LTR',
      titleEn: 'Zero-Config In-Memory Fallback & Full Bilingual RTL/LTR Engine',
      summaryAr: 'تشغيل فوري بدون قاعدة بيانات مع الترقية التلقائية إلى Supabase PostgreSQL عند إضافة DATABASE_URL.',
      summaryEn: 'Instant zero-setup preview mode with automatic Supabase PostgreSQL activation once DATABASE_URL is configured.',
      changesAr: [
        'فحص DATABASE_URL قبل تهيئة Prisma لمنع أخطاء 500 في بيئات المعاينة',
        'تبديل فوري بين العربية (RTL) والإنجليزية (LTR) والوضعين الفاتح والداكن',
        'مبدّل دخول تجريبي فوري لاختبار أدوار الطالب والمدرب والمدير بنقرة واحدة',
      ],
      changesEn: [
        'Environment-guarded Prisma initialization with complete bilingual in-memory store',
        'Instant Arabic (RTL) / English (LTR) switching and Light/Dark theme support',
        'One-click Demo Mode Switcher for Student, Instructor, and Admin roles',
      ],
    },
  ];

  const roster: StudentRosterRow[] = [
    {
      id: 'st-1',
      studentNameAr: 'ليان المنصور',
      studentNameEn: 'Layan Al-Mansoor',
      email: 'student@luminalearn.demo',
      courseId: 'course-design',
      courseTitleAr: 'تصميم أنظمة واجهات المستخدم',
      courseTitleEn: 'Product Design Systems',
      completedLessons: 3,
      totalLessons: 3,
      progressPercent: 100,
      enrolledAt: '2026-09-20',
      certificateIssued: true,
      amountPaid: 69,
    },
    {
      id: 'st-2',
      studentNameAr: 'ليان المنصور',
      studentNameEn: 'Layan Al-Mansoor',
      email: 'student@luminalearn.demo',
      courseId: 'course-fullstack',
      courseTitleAr: 'هندسة تطبيقات الويب بـ Next.js 15',
      courseTitleEn: 'Full-Stack Web Architecture',
      completedLessons: 3,
      totalLessons: 5,
      progressPercent: 60,
      enrolledAt: '2026-10-14',
      certificateIssued: false,
      amountPaid: 89,
    },
    {
      id: 'st-3',
      studentNameAr: 'عمر الدوسري',
      studentNameEn: 'Omar Al-Dosari',
      email: 'omar.dosari@example.demo',
      courseId: 'course-fullstack',
      courseTitleAr: 'هندسة تطبيقات الويب بـ Next.js 15',
      courseTitleEn: 'Full-Stack Web Architecture',
      completedLessons: 5,
      totalLessons: 5,
      progressPercent: 100,
      enrolledAt: '2026-10-02',
      certificateIssued: true,
      amountPaid: 89,
    },
    {
      id: 'st-4',
      studentNameAr: 'ريم الشمري',
      studentNameEn: 'Reem Al-Shammari',
      email: 'reem.shammari@example.demo',
      courseId: 'course-data',
      courseTitleAr: 'هندسة البيانات بـ PostgreSQL',
      courseTitleEn: 'Data Engineering with PostgreSQL',
      completedLessons: 2,
      totalLessons: 2,
      progressPercent: 100,
      enrolledAt: '2026-10-09',
      certificateIssued: true,
      amountPaid: 99,
    },
    {
      id: 'st-5',
      studentNameAr: 'خالد الغامدي',
      studentNameEn: 'Khalid Al-Ghamdi',
      email: 'khalid.ghamdi@example.demo',
      courseId: 'course-cloud',
      courseTitleAr: 'الحوسبة السحابية والنشر المستمر',
      courseTitleEn: 'Cloud Deployment Foundations',
      completedLessons: 1,
      totalLessons: 1,
      progressPercent: 100,
      enrolledAt: '2026-10-21',
      certificateIssued: true,
      amountPaid: 79,
    },
    {
      id: 'st-6',
      studentNameAr: 'منى الزهراني',
      studentNameEn: 'Mona Al-Zahrani',
      email: 'mona.zahrani@example.demo',
      courseId: 'course-fullstack',
      courseTitleAr: 'هندسة تطبيقات الويب بـ Next.js 15',
      courseTitleEn: 'Full-Stack Web Architecture',
      completedLessons: 4,
      totalLessons: 5,
      progressPercent: 80,
      enrolledAt: '2026-11-01',
      certificateIssued: false,
      amountPaid: 89,
    },
    {
      id: 'st-7',
      studentNameAr: 'يوسف القحطاني',
      studentNameEn: 'Yousef Al-Qahtani',
      email: 'yousef.qahtani@example.demo',
      courseId: 'course-data',
      courseTitleAr: 'هندسة البيانات بـ PostgreSQL',
      courseTitleEn: 'Data Engineering with PostgreSQL',
      completedLessons: 1,
      totalLessons: 2,
      progressPercent: 50,
      enrolledAt: '2026-11-08',
      certificateIssued: false,
      amountPaid: 99,
    },
    {
      id: 'st-8',
      studentNameAr: 'هند العبدالله',
      studentNameEn: 'Hind Al-Abdullah',
      email: 'hind.abdullah@example.demo',
      courseId: 'course-design',
      courseTitleAr: 'تصميم أنظمة واجهات المستخدم',
      courseTitleEn: 'Product Design Systems',
      completedLessons: 2,
      totalLessons: 3,
      progressPercent: 67,
      enrolledAt: '2026-11-15',
      certificateIssued: false,
      amountPaid: 69,
    },
  ];

  const revenueSeries: RevenuePoint[] = [
    { monthAr: 'يونيو', monthEn: 'Jun', revenue: 4280, enrollments: 51 },
    { monthAr: 'يوليو', monthEn: 'Jul', revenue: 5640, enrollments: 68 },
    { monthAr: 'أغسطس', monthEn: 'Aug', revenue: 6910, enrollments: 84 },
    { monthAr: 'سبتمبر', monthEn: 'Sep', revenue: 8150, enrollments: 97 },
    { monthAr: 'أكتوبر', monthEn: 'Oct', revenue: 9720, enrollments: 116 },
    { monthAr: 'نوفمبر', monthEn: 'Nov', revenue: 11480, enrollments: 138 },
  ];

  return {
    users,
    courses,
    progress,
    purchases,
    certificates,
    learningPaths,
    blogPosts,
    changelog,
    roster,
    revenueSeries,
  };
}

const globalForMockStore = globalThis as unknown as {
  __luminaStore?: MockStoreState;
};

export function getMockStore(): MockStoreState {
  if (!globalForMockStore.__luminaStore) {
    globalForMockStore.__luminaStore = createInitialStore();
  }
  return globalForMockStore.__luminaStore;
}
