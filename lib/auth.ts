import crypto from 'crypto';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import GitHubProvider from 'next-auth/providers/github';
import { findDemoUserByRole, findUserByEmail } from './db';
import { verifyPassword } from './password';
import type { Role } from './types';

// Generate an ephemeral cryptographically strong secret in memory when NEXTAUTH_SECRET is unset
const globalForAuth = globalThis as unknown as { __luminaAuthSecret?: string };
if (!globalForAuth.__luminaAuthSecret) {
  globalForAuth.__luminaAuthSecret = crypto.randomBytes(32).toString('hex');
}

const resolvedSecret =
  process.env.NEXTAUTH_SECRET && process.env.NEXTAUTH_SECRET.trim().length > 0
    ? process.env.NEXTAUTH_SECRET
    : globalForAuth.__luminaAuthSecret;

const isHttpsContext =
  process.env.NODE_ENV === 'production' ||
  Boolean(process.env.APP_URL?.startsWith('https://')) ||
  Boolean(process.env.NEXTAUTH_URL?.startsWith('https://'));

const providers: NextAuthOptions['providers'] = [
  CredentialsProvider({
    id: 'credentials',
    name: 'Email & Demo Mode',
    credentials: {
      email: { label: 'Email', type: 'email' },
      password: { label: 'Password', type: 'password' },
      demoRole: { label: 'Demo Role', type: 'text' },
    },
    async authorize(credentials) {
      // 1-Click Demo Mode Switcher path (Student / Instructor / Admin)
      const demoRole = credentials?.demoRole as Role | undefined;
      if (demoRole === 'STUDENT' || demoRole === 'INSTRUCTOR' || demoRole === 'ADMIN') {
        const demoUser = await findDemoUserByRole(demoRole);
        return {
          id: demoUser.id,
          name: demoUser.name,
          email: demoUser.email,
          role: demoUser.role,
          onboarded: demoUser.onboarded,
        };
      }

      // Standard Email + Password path (scrypt verified on server)
      if (!credentials?.email || !credentials?.password) {
        return null;
      }

      const user = await findUserByEmail(credentials.email);
      if (!user || !user.passwordHash) {
        return null;
      }

      const valid = verifyPassword(credentials.password, user.passwordHash);
      if (!valid) {
        return null;
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        onboarded: user.onboarded,
      };
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

if (process.env.GITHUB_ID && process.env.GITHUB_SECRET) {
  providers.push(
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  secret: resolvedSecret,
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 24 * 7,
  },
  pages: {
    signIn: '/login',
  },
  providers,
  cookies: isHttpsContext
    ? {
        sessionToken: {
          name: 'next-auth.session-token',
          options: {
            httpOnly: true,
            sameSite: 'none',
            path: '/',
            secure: true,
          },
        },
        callbackUrl: {
          name: 'next-auth.callback-url',
          options: {
            sameSite: 'none',
            path: '/',
            secure: true,
          },
        },
        csrfToken: {
          name: 'next-auth.csrf-token',
          options: {
            httpOnly: true,
            sameSite: 'none',
            path: '/',
            secure: true,
          },
        },
      }
    : undefined,
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: Role }).role ?? 'STUDENT';
        token.onboarded = (user as { onboarded?: boolean }).onboarded ?? false;
      }
      if (trigger === 'update' && session) {
        if (session.role) token.role = session.role;
        if (typeof session.onboarded === 'boolean') token.onboarded = session.onboarded;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string) ?? 'student-demo';
        session.user.role = (token.role as Role) ?? 'STUDENT';
        session.user.onboarded = Boolean(token.onboarded);
      }
      return session;
    },
  },
};
