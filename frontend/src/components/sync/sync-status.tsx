'use client';

import { Badge } from '@/components/ui/badge';
import { Wifi, WifiOff } from 'lucide-react';
import { useSyncStore } from '@/lib/store/sync-store';

export function SyncStatus() {
  const { isOnline, pendingSync } = useSyncStore();

  if (!isOnline) {
    return (
      <Badge variant="outline" className="gap-1">
        <WifiOff className="h-3 w-3" />
        Offline Mode
      </Badge>
    );
  }

  if (pendingSync > 0) {
    return (
      <Badge variant="secondary" className="gap-1">
        <Wifi className="h-3 w-3" />
        {pendingSync} pending sync
      </Badge>
    );
  }

  return (
    <Badge variant="default" className="gap-1">
      <Wifi className="h-3 w-3" />
      Online
    </Badge>
  );
}