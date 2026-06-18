'use client';

import { AuthLayout } from '@/components/layout/auth-layout';

export default function StudentsLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
