'use client';

import { AuthLayout } from '@/components/layout/auth-layout';

export default function FinanceLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
