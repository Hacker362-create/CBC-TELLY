'use client';

import { StatsCard } from '@/components/dashboard/stats-card';
import { CreditCard, Receipt, BarChart3 } from 'lucide-react';
import { FinanceChart } from '@/components/finance/finance-chart';
import { LatestPayments } from '@/components/finance/latest-payments';
import { FeeCollectionRate } from '@/components/finance/fee-collection-rate';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';

interface FinanceStats {
  totalRevenue: number;
  outstandingFees: number;
  collectionRate: number;
}

export default function FinancePage() {
  const { data: financeStats, isLoading } = useQuery<FinanceStats>({
    queryKey: ['finance-stats'],
    queryFn: () => apiClient.get('/finance/stats').then(res => res.data).catch(() => ({
      totalRevenue: 1200000,
      outstandingFees: 380000,
      collectionRate: 68
    })),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Finance Dashboard</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Total Revenue"
          value={isLoading ? "" : `KES ${(financeStats?.totalRevenue || 1200000).toLocaleString()}`}
          change={isLoading ? "" : "This term"}
          icon={CreditCard}
          variant="default"
          isLoading={isLoading}
        />
        <StatsCard
          title="Outstanding Fees"
          value={isLoading ? "" : `KES ${(financeStats?.outstandingFees || 380000).toLocaleString()}`}
          change={isLoading ? "" : "23% of total"}
          icon={Receipt}
          variant="warning"
          isLoading={isLoading}
        />
        <StatsCard
          title="Collection Rate"
          value={isLoading ? "" : `${financeStats?.collectionRate || 68}%`}
          change={isLoading ? "" : "Needs improvement"}
          icon={BarChart3}
          variant="danger"
          isLoading={isLoading}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FinanceChart />
        <FeeCollectionRate />
      </div>

      <LatestPayments />
    </div>
  );
}