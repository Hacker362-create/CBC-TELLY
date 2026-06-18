'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';

const classes = [
  { id: 1, name: 'Grade 8A - Mathematics', time: '8:00 AM', room: 'Lab 1', status: 'upcoming' },
  { id: 2, name: 'Grade 7B - English', time: '10:30 AM', room: 'Room 12', status: 'in-progress' },
  { id: 3, name: 'Grade 8B - Mathematics', time: '2:00 PM', room: 'Lab 1', status: 'upcoming' },
];

export function UpcomingClasses() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Today&apos;s Classes</CardTitle>
        <CardDescription>Your schedule for today</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {classes.map((cls) => (
            <div key={cls.id} className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div>
                <p className="font-medium">{cls.name}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {cls.time} &bull; {cls.room}
                </div>
              </div>
              <Badge 
                variant={cls.status === 'in-progress' ? 'default' : 'outline'}
              >
                {cls.status === 'in-progress' ? 'Now' : 'Soon'}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}