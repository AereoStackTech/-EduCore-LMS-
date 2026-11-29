import React from 'react';
import { LegalPageView } from '@/components/legal-page-view';

export default function PrivacyPage() {
  return (
    <LegalPageView
      titleAr="سياسة الخصوصية"
      titleEn="Privacy Policy"
      updatedAt="2026-11-01"
      introAr="توضح هذه السياسة كيفية التعامل مع بيانات المتدربين والمدربين ضمن نموذج LuminaLearn LMS (مشروع عرض مستقل من تطوير AereoStack)."
      introEn="This policy explains how learner and instructor data is handled inside LuminaLearn LMS (an independent portfolio showcase built by AereoStack)."
      sections={[
        {
          headingAr: '1. طبيعة البيانات في الوضع التجريبي',
          headingEn: '1. Data Handling in Zero-Config Demo Mode',
          bodyAr:
            'عند التشغيل بدون متغير DATABASE_URL، تُحفظ جميع الإجراءات التجريبية مثل إكمال الدروس وإعادة ترتيب الوحدات مؤقتاً في ذاكرة الخادم دون إرسال أي بيانات شخصية إلى أطراف خارجية.',
          bodyEn:
            'When running without DATABASE_URL, demo interactions such as lesson completion and curriculum reordering remain strictly in ephemeral server memory with zero third-party data transmission.',
        },
        {
          headingAr: '2. التخزين عند ربط Supabase PostgreSQL',
          headingEn: '2. Storage When Connected to Supabase PostgreSQL',
          bodyAr:
            'عند تفعيل قاعدة بيانات Supabase، تُشفّر كلمات المرور على الخادم باستخدام scrypt وتُحفظ سجلات التقدم والمشتريات والشهادات وفق قيود الصلاحيات (RBAC) المعتمدة في NextAuth.js.',
          bodyEn:
            'When a Supabase PostgreSQL instance is configured, credentials are hashed server-side via scrypt and learning progress, purchases, and certificates are governed by NextAuth.js role permissions.',
        },
        {
          headingAr: '3. ملفات الارتباط والتفضيلات',
          headingEn: '3. Cookies & Interface Preferences',
          bodyAr:
            'نستخدم ملفات ارتباط الجلسة المشفرة لإبقاء المستخدم مسجلاً، وتخزيناً محلياً بسيطاً لحفظ اختيار اللغة (العربية/الإنجليزية) والسمة (فاتح/داكن).',
          bodyEn:
            'Encrypted session cookies maintain sign-in state, while minimal local preferences store language (Arabic/English) and theme (Light/Dark) settings.',
        },
      ]}
    />
  );
}
