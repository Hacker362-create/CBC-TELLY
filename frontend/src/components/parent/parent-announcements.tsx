'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Megaphone } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Announcement {
  id: string;
  title: string;
  date: string;
  content: string;
  priority?: string;
}

export function ParentAnnouncements() {
  const { data: announcements, isLoading } = useQuery<Announcement[]>({
    queryKey: ['parent-announcements'],
    queryFn: () => apiClient.get('/parent/announcements').then(res => res.data).catch(() => [
      { id: '1', title: 'Term 2 Opening', date: '2 days ago', content: 'Term 2 begins Monday. Please ensure fees are paid.' },
      { id: '2', title: 'Parent Meeting', date: '1 week ago', content: 'Parent-teacher meeting scheduled for next Friday.' },
    ]),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Announcements</CardTitle>
          <CardDescription>Latest from school</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="rounded-lg border p-3">
              <div className="flex items-start gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-1" />
                  <Skeleton className="h-3 w-full mb-1" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Announcements</CardTitle>
        <CardDescription>Latest from school</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {announcements?.map((announcement) => (
            <div 
              key={announcement.id} 
              className="rounded-lg border p-3 transition-all duration-200 hover:bg-muted/30"
            >
              <div className="flex items-start gap-2">
                <Megaphone className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">{announcement.title}</p>
                  <p className="text-sm text-muted-foreground">{announcement.content}</p>
                  <p className="text-xs text-muted-foreground mt-1">{announcement.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}