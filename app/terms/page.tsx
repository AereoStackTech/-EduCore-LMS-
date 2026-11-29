import React from 'react';
import { LegalPageView } from '@/components/legal-page-view';

export default function TermsPage() {
  return (
    <LegalPageView
      titleAr="شروط الاستخدام"
      titleEn="Terms of Use"
      updatedAt="2026-11-01"
      introAr="تحكم هذه الشروط استخدام منصة LuminaLearn LMS، مع التأكيد على أنها نموذج عرض تقني مستقل لأغراض المحفظة المهنية ولا تمثل جهة تعليمية معتمدة."
      introEn="These terms govern usage of LuminaLearn LMS, an independent technical portfolio concept by AereoStack that does not represent an accredited academic institution."
      sections={[
        {
          headingAr: '1. نطاق العرض التقني والشهادات',
          headingEn: '1. Technical Showcase Scope & Certificates',
          bodyAr:
            'جميع الدورات والمدربين والشهادات الرقمية الصادرة بصيغة PDF برمز تحقق هي نماذج تقنية توضيحية لإبراز قدرات النظام، ولا تمنح اعتماداً أكاديمياً حكومياً أو ضماناً للتوظيف.',
          bodyEn:
            'All courses, instructors, and generated PDF certificates with verification IDs are fictional technical demonstrations and do not confer formal academic accreditation or employment guarantees.',
        },
        {
          headingAr: '2. الأدوار والصلاحيات (ADMIN, INSTRUCTOR, STUDENT)',
          headingEn: '2. Role Governance (ADMIN, INSTRUCTOR, STUDENT)',
          bodyAr:
            'يقتصر الوصول إلى استوديو المدرب وإعادة ترتيب المناهج وتصدير تقارير الطلاب على حسابات المدربين والمديرين المصرح لهم عبر الخادم.',
          bodyEn:
            'Access to Instructor Studio, curriculum reordering mutations, and learner CSV exports is strictly enforced server-side for Instructor and Admin roles.',
        },
        {
          headingAr: '3. حقوق الملكية الفكرية',
          headingEn: '3. Intellectual Property',
          bodyAr:
            'جميع التصاميم والبيانات الافتراضية والنصوص المعروضة أُنشئت خصيصاً لمشروع العرض المستقل LuminaLearn LMS من قبل AereoStack.',
          bodyEn:
            'All mock curricula, copy, visual assets, and source architecture are authored specifically for the independent LuminaLearn LMS concept by AereoStack.',
        },
      ]}
    />
  );
}
