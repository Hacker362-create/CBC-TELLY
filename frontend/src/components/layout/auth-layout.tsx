'use client';

import { useAuthStore } from '@/lib/store/auth-store';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { SyncStatus } from '@/components/sync/sync-status';
import { ThemeSelector } from '@/components/theme-selector';
import { Menu } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  showMobileHeader?: boolean;
}

export function AuthLayout({ children, showMobileHeader = false }: AuthLayoutProps) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {showMobileHeader && (
          <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:hidden">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="rounded-lg p-2 hover:bg-muted"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-2">
              <ThemeSelector />
              <SyncStatus />
            </div>
          </header>
        )}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
