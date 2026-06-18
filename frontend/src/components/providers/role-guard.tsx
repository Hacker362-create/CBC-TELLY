'use client';

import { useAuthStore } from '@/lib/store/auth-store';

interface RoleGuardProps {
  allowedRoles: ('admin' | 'teacher' | 'parent' | 'student')[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RoleGuard({ allowedRoles, children, fallback }: RoleGuardProps) {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) {
    return fallback || null;
  }

  if (!allowedRoles.includes(user.role)) {
    return fallback || null;
  }

  return <>{children}</>;
}

export function useRole() {
  const { user } = useAuthStore();
  return user?.role;
}