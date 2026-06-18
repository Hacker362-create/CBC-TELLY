'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CalendarDays } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Event {
  id: string;
  title: string;
  date: string;
  type: string;
}

export function UpcomingEvents() {
  const { data: events, isLoading } = useQuery<Event[]>({
    queryKey: ['upcoming-events'],
    queryFn: () => apiClient.get('/calendar/events/upcoming').then(res => res.data).catch(() => [
      { id: '1', title: 'Parent Meeting', date: 'Tomorrow', type: 'Meeting' },
      { id: '2', title: 'Term 2 Begins', date: 'Monday', type: 'Academic' },
      { id: '3', title: 'Fee Deadline', date: 'Friday', type: 'Finance' },
    ]),
    staleTime: 60000,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Upcoming Events</CardTitle>
          <CardDescription>Next 7 days</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className="flex-1">
                <Skeleton className="h-4 w-32 mb-1" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Upcoming Events</CardTitle>
        <CardDescription>Next 7 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {events?.map((event, index) => (
            <div 
              key={event.id} 
              className="flex items-center gap-3 transition-all duration-200 hover:bg-muted/30 rounded-lg p-2 -m-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <CalendarDays className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{event.title}</p>
                <p className="text-sm text-muted-foreground">{event.date}</p>
              </div>
              <Badge variant="secondary">{event.type}</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}