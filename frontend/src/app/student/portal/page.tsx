'use client';

import { StudentStats } from '@/components/student/student-stats';
import { LearningTimeline } from '@/components/student/learning-timeline';
import { AchievementsGrid } from '@/components/student/achievements-grid';

export default function StudentPortal() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Learning Portal</h1>
      </div>

      <StudentStats />

      <div className="grid gap-6 md:grid-cols-2">
        <LearningTimeline />
        <AchievementsGrid />
      </div>
    </div>
  );
}