import type { Locale } from './types';

export function pick<T>(locale: Locale, ar: T, en: T): T {
  return locale === 'ar' ? ar : en;
}

export const dictionary = {
  ar: {
    brand: 'لومينا ليرن',
    nav: {
      courses: 'الدورات',
      pricing: 'العضويات',
      blog: 'المدونة',
      studio: 'استوديو المدرب',
      signIn: 'تسجيل الدخول',
      dashboard: 'مساحة التعلم',
    },
    hero: {
      eyebrow: 'نموذج منصة تعليمية سحابية متكاملة · AereoStack',
      title: 'تعلّم بوضوح تام، ودرّب بأدوات احترافية منظمة',
      subtitle:
        'أكاديمية رقمية تجمع بين استكشاف الدورات ومسارات التعلم الممنهجة، مشغل دروس خالٍ من التشتيت يتتبع تقدمك لحظياً، واستوديو متكامل للمدربين لبناء المناهج ومتابعة المبيعات.',
      searchPlaceholder: 'ابحث عن دورة، مهارة، أو مسار تعليمي (مثل Next.js أو PostgreSQL)...',
      searchAction: 'استكشاف الدورات',
      demoStudent: 'جرّب المنصة كطالب',
      demoInstructor: 'جرّب استوديو المدرب',
    },
    home: {
      pathsHeading: 'المسارات التعليمية المنظمة',
      pathsSub: 'خرائط تعلم متدرجة تجمع الدورات المتكاملة للوصول إلى جاهزية عملية كاملة.',
      coursesHeading: 'الدورات الأكثر التحاقاً',
      coursesSub: 'مناهج عملية محدثة مع معاينة مجانية للوحدات الأولى وشهادة إتمام رقمية موثقة.',
      allCategories: 'جميع المجالات',
      bentoHeading: 'منظومة تعليمية مصممة للتركيز والنتائج',
      bentoSub: 'أربع طبقات مترابطة تخدم الطالب والمدرب في تجربة موحدة سريعة الاستجابة.',
      testimonialsHeading: 'تجارب طلاب ومدربي المنصة',
      testimonialsSub: 'أثر حقيقي في تنظيم المحتوى وتسريع إتمام المسارات التعليمية (بيانات عرض افتراضية).',
      previewCourse: 'استعراض المنهج',
      continueLearning: 'متابعة التعلم',
      hours: 'ساعة',
      lessons: 'درس',
      students: 'متدرب',
      freePreview: 'معاينة مجانية متاحة',
    },
    footer: {
      disclaimer:
        'نموذج عرض تقني مستقل ضمن محفظة أعمال AereoStack. جميع الدورات، المدربين، الطلاب، الشهادات، وبيانات المبيعات المعروضة افتراضية بالكامل لأغراض العرض التقني ولا تمثل مؤسسة تعليمية قائمة.',
      platform: 'المنصة',
      resources: 'المصادر',
      legal: 'السياسات القانونية',
      changelog: 'سجل التحديثات',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
      refund: 'سياسة الاسترجاع',
      rights: '© 2026 LuminaLearn LMS — نموذج محفظة أعمال مستقل من تطوير AereoStack.',
    },
  },
  en: {
    brand: 'LuminaLearn',
    nav: {
      courses: 'Courses',
      pricing: 'Pricing',
      blog: 'Blog',
      studio: 'Instructor Studio',
      signIn: 'Sign In',
      dashboard: 'Learning Space',
    },
    hero: {
      eyebrow: 'Independent Full-Stack EdTech Concept · AereoStack',
      title: 'Learn with calm clarity, teach with structured precision',
      subtitle:
        'A cloud academy uniting structured learning paths, a distraction-free lesson player with real-time progress and PDF certificates, and a drag-and-drop studio for instructors.',
      searchPlaceholder: 'Search courses, skills, or learning paths (e.g., Next.js, PostgreSQL)...',
      searchAction: 'Explore Courses',
      demoStudent: 'Preview as Student',
      demoInstructor: 'Open Instructor Studio',
    },
    home: {
      pathsHeading: 'Structured Learning Paths',
      pathsSub: 'Curated multi-course sequences built to move learners from fundamentals to production fluency.',
      coursesHeading: 'Bestselling Courses',
      coursesSub: 'Hands-on curricula with unlocked free preview lessons and verifiable completion certificates.',
      allCategories: 'All Tracks',
      bentoHeading: 'Engineered for focus and measurable progress',
      bentoSub: 'Four connected layers uniting discovery, distraction-free study, certificates, and course authoring.',
      testimonialsHeading: 'Learner & Instructor Outcomes',
      testimonialsSub: 'Measurable clarity across curriculum authoring and course completion (fictional portfolio showcase data).',
      previewCourse: 'View Curriculum',
      continueLearning: 'Continue Learning',
      hours: 'hrs',
      lessons: 'lessons',
      students: 'learners',
      freePreview: 'Free preview available',
    },
    footer: {
      disclaimer:
        'Independent technical portfolio concept developed by AereoStack. All courses, instructors, learners, certificates, and sales figures shown are entirely fictional for demonstration purposes.',
      platform: 'Platform',
      resources: 'Resources',
      legal: 'Legal',
      changelog: 'Changelog',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      refund: 'Refund Policy',
      rights: '© 2026 LuminaLearn LMS — Independent Portfolio Concept by AereoStack.',
    },
  },
} as const;
