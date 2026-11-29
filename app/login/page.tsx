import React from 'react';
import { LoginView } from '@/components/auth-views';

export default function LoginPage() {
  const oauthStatus = {
    googleEnabled: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
    githubEnabled: Boolean(process.env.GITHUB_ID && process.env.GITHUB_SECRET),
  };
  return <LoginView oauthStatus={oauthStatus} />;
}
