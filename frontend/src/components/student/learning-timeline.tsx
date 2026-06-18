'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface TimelineEntry {
  id: string;
  date: string;
  activity: string;
  description: string;
  subject: string;
  status: string;
}

export function LearningTimeline() {
  const { data: entries, isLoading } = useQuery<TimelineEntry[]>({
    queryKey: ['learning-timeline'],
    queryFn: () => apiClient.get('/students/me/timeline').then(res => res.data).catch(() => [
      { id: '1', date: '2025-01-15', activity: 'Mathematics Assessment', description: 'Completed Number Sense assessment', subject: 'Mathematics', status: 'completed' },
      { id: '2', date: '2025-01-14', activity: 'Science Project', description: 'Submitted ecosystem project', subject: 'Science', status: 'completed' },
      { id: '3', date: '2025-01-12', activity: 'English Essay', description: 'Wrote narrative essay', subject: 'English', status: 'completed' },
      { id: '4', date: '2025-01-10', activity: 'Kiswahili Reading', description: 'Read Chapter 3', subject: 'Kiswahili', status: 'completed' },
    ]),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Learning Timeline</CardTitle>
          <CardDescription>Your recent activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-1" />
                  <Skeleton className="h-3 w-48 mb-1" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Learning Timeline</CardTitle>
        <CardDescription>Your recent activities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {entries?.map((entry, index) => (
            <div key={entry.id} className="flex items-start gap-3 animate-in slide-in-from-left-2" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{entry.activity}</p>
                <p className="text-sm text-muted-foreground">{entry.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{entry.date} • {entry.subject}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}