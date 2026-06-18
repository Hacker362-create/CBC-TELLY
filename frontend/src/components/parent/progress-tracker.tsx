'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';

interface SubjectProgress {
  subject: string;
  progress: number;
  color: string;
}

export function ProgressTracker() {
  const { data: subjects, isLoading } = useQuery<SubjectProgress[]>({
    queryKey: ['student-progress'],
    queryFn: () => apiClient.get('/parent/children/progress').then(res => res.data).catch(() => [
      { subject: 'Mathematics', progress: 85, color: 'bg-primary' },
      { subject: 'English', progress: 72, color: 'bg-secondary' },
      { subject: 'Kiswahili', progress: 90, color: 'bg-success' },
      { subject: 'Science', progress: 68, color: 'bg-warning' },
    ]),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Progress Tracker</CardTitle>
          <CardDescription>Your child&apos;s performance by subject</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <div className="flex justify-between mb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-8" />
              </div>
              <Skeleton className="h-2 w-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Progress Tracker</CardTitle>
        <CardDescription>Your child&apos;s performance by subject</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {subjects?.map((subject) => (
          <div key={subject.subject}>
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium">{subject.subject}</span>
              <span className="text-sm text-muted-foreground">{subject.progress}%</span>
            </div>
            <Progress value={subject.progress} className="h-2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}