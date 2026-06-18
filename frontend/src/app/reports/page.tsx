'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, Download, Search, Printer } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface StudentRecord {
  id: number;
  firstName: string;
  lastName: string;
  admissionNumber?: string;
  class?: { id: number; name: string };
}

export default function ReportsPage() {
  const [search, setSearch] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('1');
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());

  const { data: students, isLoading } = useQuery<StudentRecord[]>({
    queryKey: ['reports-students', search],
    queryFn: () =>
      apiClient
        .get('/students', { params: { search, limit: 50 } })
        .then((res) => res.data)
        .catch(() => []),
  });

  const downloadReport = (studentId: number) => {
    const url = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/reports/student/${studentId}?term=${selectedTerm}&year=${selectedYear}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Student Reports</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Generate Reports</CardTitle>
          <CardDescription>
            Select term and year, then click download on any student
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">Term</label>
              <select
                value={selectedTerm}
                onChange={(e) => setSelectedTerm(e.target.value)}
                className="rounded-lg border border-input bg-background px-3 py-2"
              >
                <option value="1">Term 1</option>
                <option value="2">Term 2</option>
                <option value="3">Term 3</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Year</label>
              <input
                type="number"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="rounded-lg border border-input bg-background px-3 py-2 w-24"
              />
            </div>
            <div className="space-y-1 flex-1">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="h-5 w-32 animate-pulse rounded bg-muted" />
              </CardHeader>
              <CardContent>
                <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : students && students.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <Card key={student.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    {student.firstName} {student.lastName}
                  </CardTitle>
                  <Badge variant="secondary">
                    Term {selectedTerm}, {selectedYear}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    {student.admissionNumber && (
                      <span>{student.admissionNumber}</span>
                    )}
                    {student.class && (
                      <span className="ml-2">| {student.class.name}</span>
                    )}
                  </div>
                  <Button size="sm" onClick={() => downloadReport(student.id)}>
                    <Download className="mr-1.5 h-3.5 w-3.5" />
                    PDF
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <Printer className="mb-2 h-8 w-8" />
            <p>No students found. Add students to generate reports.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
