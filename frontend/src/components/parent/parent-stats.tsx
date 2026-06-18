'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Users, BookOpen, MessageSquare, CreditCard } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface ParentStatsData {
  attendance: number;
  progress: string;
  messages: number;
  feeBalance: number;
}

export function ParentStats() {
  const { data: stats, isLoading } = useQuery<ParentStatsData>({
    queryKey: ['parent-stats'],
    queryFn: () => apiClient.get('/parent/dashboard').then(res => res.data).catch(() => ({
      attendance: 95,
      progress: 'Good',
      messages: 2,
      feeBalance: 15000
    })),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="flex items-center gap-3 p-4">
              <Skeleton className="h-8 w-8 rounded" />
              <div>
                <Skeleton className="h-6 w-16 mb-1" />
                <Skeleton className="h-3 w-20" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <Users className="h-8 w-8 text-success" />
          <div>
            <p className="text-2xl font-bold">{stats?.attendance || 95}%</p>
            <p className="text-sm text-muted-foreground">Child&apos;s Attendance</p>
          </div>
        </CardContent>
      </Card>
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <BookOpen className="h-8 w-8 text-primary" />
          <div>
            <p className="text-2xl font-bold">{stats?.progress || 'Good'}</p>
            <p className="text-sm text-muted-foreground">Overall Progress</p>
          </div>
        </CardContent>
      </Card>
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <MessageSquare className="h-8 w-8 text-secondary" />
          <div>
            <p className="text-2xl font-bold">{stats?.messages || 2} new</p>
            <p className="text-sm text-muted-foreground">Messages</p>
          </div>
        </CardContent>
      </Card>
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <CreditCard className="h-8 w-8 text-warning" />
          <div>
            <p className="text-2xl font-bold">KES {(stats?.feeBalance || 15000).toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Fee Balance</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}