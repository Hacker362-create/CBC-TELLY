'use client';

import { ParentStats } from '@/components/parent/parent-stats';
import { ProgressTracker } from '@/components/parent/progress-tracker';
import { ParentAnnouncements } from '@/components/parent/parent-announcements';
import { MpesaPayment } from '@/components/parent/mpesa-payment';

export default function ParentPortal() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Parent Portal</h1>
      </div>

      <ParentStats />

      <div className="grid gap-6 md:grid-cols-2">
        <ProgressTracker />
        <ParentAnnouncements />
      </div>

      <MpesaPayment />
    </div>
  );
}