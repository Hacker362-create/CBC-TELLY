'use client';

import { AuthLayout } from '@/components/layout/auth-layout';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout showMobileHeader>{children}</AuthLayout>;
}
