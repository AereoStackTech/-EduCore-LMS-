import React from 'react';
import { listChangelog } from '@/lib/db';
import { ChangelogView } from '@/components/changelog-view';

export default async function ChangelogPage() {
  const entries = await listChangelog();
  return <ChangelogView entries={entries} />;
}
