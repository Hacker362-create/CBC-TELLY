'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import { apiClient } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

interface Student {
  id: string;
  name: string;
  studentId: string;
  currentLevel?: string;
}

interface CompetencyGridProps {
  classId?: string;
  subject?: string;
}

export function CompetencyGrid({ classId, subject = 'Mathematics' }: CompetencyGridProps) {
  const [assessments, setAssessments] = useState<Record<string, string>>({});
  const queryClient = useQueryClient();

  const { data: students, isLoading } = useQuery<Student[]>({
    queryKey: ['students', classId],
    queryFn: () => apiClient.get(`/students?classId=${classId}`).then(res => res.data).catch(() => []),
    enabled: !!classId,
  });

  const { data: learningOutcomes } = useQuery({
    queryKey: ['learning-outcomes', subject],
    queryFn: () => apiClient.get(`/competency/outcomes?subject=${subject}`).then(res => res.data).catch(() => [
      { id: '1', description: 'Number Sense and Operations', grade: '8' }
    ]),
    enabled: !!subject,
  });

  const saveMutation = useMutation({
    mutationFn: (data: { studentId: string; level: string; outcomeId: string }) =>
      apiClient.post('/competency/assessment', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      toast.success('Assessment saved successfully');
    },
  });

  const handleSubmit = () => {
    const outcomeId = learningOutcomes?.[0]?.id || '1';
    Object.entries(assessments).forEach(([studentId, level]) => {
      saveMutation.mutate({ studentId, level, outcomeId });
    });
  };

  if (isLoading) {
    return (
      <div className="rounded-lg border">
        <div className="p-4 border-b">
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="p-4 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-4 flex-1" />
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-12" />
              <Skeleton className="h-4 w-12" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const displayStudents = students?.length 
    ? students 
    : Array.from({ length: 40 }, (_, i) => ({
        id: `s${i}`,
        name: `Student ${i + 1}`,
        studentId: `STD${1000 + i}`,
        currentLevel: undefined,
      }));

  return (
    <div className="rounded-lg border bg-card transition-shadow duration-200 hover:shadow-lg">
      <div className="p-4 border-b bg-muted/30">
        <h3 className="font-semibold text-foreground">
          {learningOutcomes?.[0]?.description || 'Number Sense and Operations'}
        </h3>
        <p className="text-sm text-muted-foreground">Grade {learningOutcomes?.[0]?.grade || '8'} {subject}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="p-3 text-left font-medium w-48">Student</th>
              <th className="p-3 text-center font-medium">Emerging</th>
              <th className="p-3 text-center font-medium">Approaching</th>
              <th className="p-3 text-center font-medium">Meeting</th>
              <th className="p-3 text-center font-medium">Exceeding</th>
            </tr>
          </thead>
          <tbody>
            {displayStudents.map((student) => (
              <tr key={student.id} className="border-b transition-colors hover:bg-muted/20">
                <td className="p-3">
                  <p className="font-medium">{student.name}</p>
                  <p className="text-sm text-muted-foreground">{student.studentId}</p>
                </td>
                {['emerging', 'approaching', 'meeting', 'exceeding'].map((status) => (
                  <td key={status} className="p-3 text-center">
                    <RadioGroup
                      value={assessments[student.id] || student.currentLevel || ''}
                      onValueChange={(v) => setAssessments({ ...assessments, [student.id]: v })}
                      className="flex justify-center"
                    >
                      <RadioGroupItem
                        value={status}
                        id={`${student.id}-${status}`}
                        className="transition-transform duration-200 data-[state=checked]:scale-110"
                      />
                    </RadioGroup>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between p-4 border-t bg-muted/30">
        <p className="text-sm text-muted-foreground">
          {Object.keys(assessments).length} of {displayStudents.length} assessed
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Save Draft</Button>
          <Button size="sm" onClick={handleSubmit}>Submit All</Button>
        </div>
      </div>
    </div>
  );
}