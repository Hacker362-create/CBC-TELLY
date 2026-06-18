import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient } from '@/lib/api';

interface SyncItem {
  id: string;
  type: 'attendance' | 'assessment';
  data: Record<string, unknown>;
  timestamp: number;
}

interface SyncState {
  isOnline: boolean;
  pendingSync: number;
  lastSync?: Date;
  syncQueue: SyncItem[];
  setOnline: (online: boolean) => void;
  addToQueue: (item: SyncItem) => void;
  processQueue: () => Promise<void>;
  setLastSync: (date: Date) => void;
}

export const useSyncStore = create<SyncState>()(
  persist(
    (set, get) => ({
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      pendingSync: 0,
      syncQueue: [],

      setOnline: (online) => {
        set({ isOnline: online });
        if (online && get().syncQueue.length > 0) {
          get().processQueue();
        }
      },

      addToQueue: (item) => {
        const currentQueue = get().syncQueue;
        set({
          syncQueue: [...currentQueue, item],
          pendingSync: currentQueue.length + 1,
        });
      },

      processQueue: async () => {
        const queue = get().syncQueue;
        if (queue.length === 0) return;

        const attendanceItems = queue.filter((item) => item.type === 'attendance');
        const assessmentItems = queue.filter((item) => item.type === 'assessment');

        try {
          if (attendanceItems.length > 0) {
            await apiClient.post('/sync/attendance', attendanceItems.map((i) => i.data));
          }
          if (assessmentItems.length > 0) {
            await apiClient.post('/sync/assessments', assessmentItems.map((i) => i.data));
          }
          set({ syncQueue: [], pendingSync: 0, lastSync: new Date() });
        } catch {
          // Keep items in queue to retry later
        }
      },

      setLastSync: (date) => {
        set({ lastSync: date });
      },
    }),
    {
      name: 'sync-storage',
    }
  )
);
