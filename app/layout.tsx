import type { Metadata } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ibm-arabic',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LuminaLearn LMS — Cloud Academy & Interactive Learning Platform',
  description:
    'Independent Full-Stack EdTech SaaS & Interactive Learning Platform Concept by AereoStack — Bilingual (AR/EN) Course Marketplace, Distraction-Free Lesson Player, PDF Certificates, and Drag-and-Drop Instructor Studio.',
  openGraph: {
    title: 'LuminaLearn LMS — Cloud Academy & Interactive Learning Platform',
    description:
      'Bilingual Arabic/English EdTech LMS & Course Marketplace featuring distraction-free lesson playback, real-time progress tracking, PDF certificates, and a drag-and-drop Instructor Studio.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LuminaLearn LMS — Cloud Academy & Interactive Learning Platform',
    description:
      'Bilingual Arabic/English EdTech LMS & Course Marketplace concept by AereoStack.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${ibmPlexArabic.variable} ${plusJakarta.variable} ${ibmMono.variable}`}
    >
      <body className="font-sans min-h-screen flex flex-col" suppressHydrationWarning>
        <AppProviders>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
