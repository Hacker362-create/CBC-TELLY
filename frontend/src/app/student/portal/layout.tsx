'use client';

import { AuthLayout } from '@/components/layout/auth-layout';

export default function StudentPortalLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
