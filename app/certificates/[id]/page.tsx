import React from 'react';
import { notFound } from 'next/navigation';
import { getCertificateById } from '@/lib/db';
import { CertificateView } from '@/components/certificate-view';

export const dynamic = 'force-dynamic';

export default async function CertificatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certificate = await getCertificateById(id);
  if (!certificate) notFound();
  return <CertificateView certificate={certificate} />;
}
