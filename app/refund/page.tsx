import React from 'react';
import { LegalPageView } from '@/components/legal-page-view';

export default function RefundPage() {
  return (
    <LegalPageView
      titleAr="سياسة الاسترجاع"
      titleEn="Refund Policy"
      updatedAt="2026-11-01"
      introAr="توضح هذه الصفحة نموذج سياسة الاسترجاع المعتمدة في المنصات التعليمية السحابية المبنية على LuminaLearn LMS."
      introEn="This document outlines the standard refund policy template shipped with LuminaLearn LMS cloud academies."
      sections={[
        {
          headingAr: '1. عمليات الشراء في الوضع التجريبي',
          headingEn: '1. Simulated Purchases in Demo Mode',
          bodyAr:
            'لا تتم أي عمليات خصم مالي حقيقية في وضع العرض التجريبي؛ إذ يقوم زر الشراء الفوري بمحاكاة تدفق Stripe Checkout لفتح الدورة فوراً للمعاينة.',
          bodyEn:
            'No real financial charges occur in Demo Mode; the instant checkout button simulates the Stripe Checkout flow so evaluators can inspect enrolled course playback immediately.',
        },
        {
          headingAr: '2. ضمان الاسترجاع خلال 14 يوماً (عند الإنتاج)',
          headingEn: '2. 14-Day Refund Window (Production Template)',
          bodyAr:
            'عند ربط حساب Stripe حي، يحق للمتعلم طلب استرجاع كامل قيمة الدورة الفردية خلال 14 يوماً من الشراء شريطة ألا تتجاوز نسبة إنجاز الدروس 25% وعدم إصدار شهادة الإتمام.',
          bodyEn:
            'When configured with a live Stripe account, learners may request a full refund within 14 days of purchasing a single course provided lesson completion is under 25% and no certificate has been issued.',
        },
      ]}
    />
  );
}
