'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, GraduationCap, Mail, Briefcase } from 'lucide-react';

interface TeacherRecord {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  school?: { id: number; name: string };
  workloadHours?: number;
  maxWorkloadHours?: number;
  performanceRating?: number;
  classes?: { id: number; name: string }[];
}

export default function TeachersPage() {
  const { data: teachers, isLoading } = useQuery<TeacherRecord[]>({
    queryKey: ['teachers'],
    queryFn: () =>
      apiClient.get('/teachers').then((res) => res.data).catch(() => []),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Teachers</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Teacher
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-5 w-32 animate-pulse rounded bg-muted" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 w-40 animate-pulse rounded bg-muted" />
                  <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : teachers && teachers.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <Card key={teacher.id}>
              <CardHeader>
                <CardTitle>
                  {teacher.firstName} {teacher.lastName}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" />
                  <span>{teacher.email}</span>
                </div>
                {teacher.school && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{teacher.school.name}</span>
                  </div>
                )}
                {teacher.workloadHours !== undefined && (
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      Workload:
                    </span>
                    <Badge
                      variant={
                        teacher.maxWorkloadHours &&
                        teacher.workloadHours > teacher.maxWorkloadHours
                          ? 'destructive'
                          : 'secondary'
                      }
                    >
                      {teacher.workloadHours}h
                      {teacher.maxWorkloadHours
                        ? ` / ${teacher.maxWorkloadHours}h`
                        : ''}
                    </Badge>
                  </div>
                )}
                {teacher.performanceRating !== undefined && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span>Rating:</span>
                    <span className="font-medium">
                      {teacher.performanceRating.toFixed(1)} / 5.0
                    </span>
                  </div>
                )}
                {teacher.classes && teacher.classes.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {teacher.classes.map((cls) => (
                      <Badge key={cls.id} variant="outline">
                        {cls.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <GraduationCap className="mb-2 h-8 w-8" />
            <p>No teachers found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
