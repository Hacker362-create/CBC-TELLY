'use client';

import { useEffect } from 'react';
import { useSyncStore } from '@/lib/store/sync-store';

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const setOnline = useSyncStore((s) => s.setOnline);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOnline]);

  return <>{children}</>;
}
