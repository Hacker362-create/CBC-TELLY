'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, School, Users, Calendar } from 'lucide-react';

interface ClassRecord {
  id: number;
  name: string;
  year: number;
  school?: { id: number; name: string };
  students?: { id: number }[];
}

export default function ClassesPage() {
  const { data: classes, isLoading } = useQuery<ClassRecord[]>({
    queryKey: ['classes'],
    queryFn: () =>
      apiClient.get('/classes').then((res) => res.data).catch(() => []),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Classes</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Class
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-5 w-28 animate-pulse rounded bg-muted" />
                <div className="h-4 w-20 animate-pulse rounded bg-muted" />
              </CardHeader>
              <CardContent>
                <div className="h-4 w-16 animate-pulse rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : classes && classes.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {classes.map((cls) => (
            <Card key={cls.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <School className="h-5 w-5 text-primary" />
                  {cls.name}
                </CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    Year {cls.year}
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{cls.students?.length || 0} students</span>
                  </div>
                  {cls.school && (
                    <Badge variant="secondary">{cls.school.name}</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <School className="mb-2 h-8 w-8" />
            <p>No classes found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
