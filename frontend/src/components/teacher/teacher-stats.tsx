'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Calendar, ClipboardList, MessageSquare, Users } from 'lucide-react';

export function TeacherStats() {
  const stats = [
    { label: "Today's Classes", value: '4', icon: Calendar, color: 'text-primary' },
    { label: 'Pending Attendance', value: '2', icon: Users, color: 'text-warning' },
    { label: 'Pending Assessments', value: '12', icon: ClipboardList, color: 'text-secondary' },
    { label: 'Recent Messages', value: '5', icon: MessageSquare, color: 'text-success' },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <Icon className={`h-8 w-8 ${stat.color}`} />
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}