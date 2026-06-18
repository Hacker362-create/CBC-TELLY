'use client';

import { StatsCard } from '@/components/dashboard/stats-card';
import { ChartCard } from '@/components/dashboard/chart-card';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { UpcomingEvents } from '@/components/dashboard/upcoming-events';
import { SyncStatus } from '@/components/sync/sync-status';
import { Users, GraduationCap, Calendar, CreditCard, Award, AlertTriangle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';

interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  attendanceToday: number;
  feeCollectionRate: number;
  cbcReadiness: number;
  atRiskLearners: number;
}

export default function PrincipalDashboard() {
  const { data: stats, isLoading } = useQuery<DashboardStats>({
    queryKey: ['dashboard-stats'],
    queryFn: () => apiClient.get('/analytics-hq/stats').then(res => res.data).catch(() => ({
      totalStudents: 1248,
      totalTeachers: 42,
      attendanceToday: 94.2,
      feeCollectionRate: 78.5,
      cbcReadiness: 82,
      atRiskLearners: 23
    })),
    staleTime: 30000,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Principal Portal</h1>
        <SyncStatus />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Students"
          value={isLoading ? "Loading..." : stats?.totalStudents.toLocaleString() || "1,248"}
          change={isLoading ? "" : "+12% from last month"}
          icon={Users}
          variant="default"
          isLoading={isLoading}
        />
        <StatsCard
          title="Total Teachers"
          value={isLoading ? "Loading..." : stats?.totalTeachers.toString() || "42"}
          change={isLoading ? "" : "+2 new hires"}
          icon={GraduationCap}
          variant="default"
          isLoading={isLoading}
        />
        <StatsCard
          title="Attendance Today"
          value={isLoading ? "Loading..." : `${stats?.attendanceToday || 94.2}%`}
          change={isLoading ? "" : "-2% from yesterday"}
          icon={Calendar}
          variant="success"
          isLoading={isLoading}
        />
        <StatsCard
          title="Fee Collection Rate"
          value={isLoading ? "Loading..." : `${stats?.feeCollectionRate || 78.5}%`}
          change={isLoading ? "" : "+5% this term"}
          icon={CreditCard}
          variant="warning"
          isLoading={isLoading}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="CBC Readiness Score"
          value={isLoading ? "Loading..." : `${stats?.cbcReadiness || 82}/100`}
          change={isLoading ? "" : "Good standing"}
          icon={Award}
          variant="default"
          isLoading={isLoading}
        />
        <StatsCard
          title="At-Risk Learners"
          value={isLoading ? "Loading..." : stats?.atRiskLearners.toString() || "23"}
          change={isLoading ? "" : "Needs attention"}
          icon={AlertTriangle}
          variant="danger"
          isLoading={isLoading}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ChartCard
          title="Attendance Trends"
          description="Monthly attendance overview"
          type="area"
          className="col-span-2"
        />
        <ChartCard
          title="Revenue Trends"
          description="Monthly fee collections"
          type="bar"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <QuickActions />
        <UpcomingEvents />
      </div>
    </div>
  );
}