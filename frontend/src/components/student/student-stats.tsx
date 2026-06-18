'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Target, BookOpen, Calendar } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface StudentStatsData {
  points: number;
  level: string;
  skillsCompleted: number;
  skillsTotal: number
  goal: string;
  goalProgress: number;
}

export function StudentStats() {
  const { data: stats, isLoading } = useQuery<StudentStatsData>({
    queryKey: ['student-stats'],
    queryFn: () => apiClient.get('/students/me/stats').then(res => res.data).catch(() => ({
      points: 1250,
      level: 'Silver',
      skillsCompleted: 12,
      skillsTotal: 20,
      goal: 'Read 20 books',
      goalProgress: 60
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
                <Skeleton className="h-6 w-12 mb-1" />
                <Skeleton className="h-3 w-16" />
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
          <Award className="h-8 w-8 text-warning" />
          <div>
            <p className="text-2xl font-bold">{stats?.points?.toLocaleString() || '1,250'}</p>
            <p className="text-sm text-muted-foreground">Points</p>
          </div>
        </CardContent>
      </Card>
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <Target className="h-8 w-8 text-secondary" />
          <div>
            <p className="text-2xl font-bold">{stats?.level || 'Silver'}</p>
            <p className="text-sm text-muted-foreground">Level</p>
          </div>
        </CardContent>
      </Card>
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <BookOpen className="h-8 w-8 text-success" />
          <div>
            <p className="text-2xl font-bold">
              {stats ? `${stats.skillsCompleted}/${stats.skillsTotal}` : '12/20'}
            </p>
            <p className="text-sm text-muted-foreground">Skills</p>
          </div>
        </CardContent>
      </Card>
      <Card className="transition-all duration-200 hover:shadow-md">
        <CardContent className="flex items-center gap-3 p-4">
          <Calendar className="h-8 w-8 text-primary" />
          <div>
            <p className="text-2xl font-bold">{stats?.goalProgress || 60}%</p>
            <p className="text-sm text-muted-foreground">{stats?.goal || 'Read 20 books'}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}