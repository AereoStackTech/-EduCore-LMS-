import 'next-auth';
import 'next-auth/jwt';
import type { Role } from '@/lib/types';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: Role;
      onboarded: boolean;
      image?: string | null;
    };
  }

  interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    onboarded: boolean;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: Role;
    onboarded?: boolean;
  }
}
