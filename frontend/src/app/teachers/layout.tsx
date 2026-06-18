'use client';

import { AuthLayout } from '@/components/layout/auth-layout';

export default function TeachersLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
