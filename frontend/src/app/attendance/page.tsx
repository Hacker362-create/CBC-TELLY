'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { BulkActions } from '@/components/attendance/bulk-actions';
import { StudentAttendanceGrid } from '@/components/attendance/student-grid';
import { AttendanceSummary } from '@/components/attendance/attendance-summary';

interface Class {
  id: string;
  name: string;
  grade: string;
  stream?: string;
}

export default function AttendancePage() {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const { data: classes } = useQuery<Class[]>({
    queryKey: ['classes'],
    queryFn: () => apiClient.get('/classes').then((res) => res.data),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Attendance</h1>
      </div>

      <div className="flex gap-4">
        <select 
          className="rounded-lg border border-input bg-background px-3 py-2"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="">Select class</option>
          {classes?.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
        
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="rounded-lg border border-input bg-background px-3 py-2"
        />
      </div>

      {selectedClass && (
        <>
          <BulkActions />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2">
              <StudentAttendanceGrid />
            </div>
            <AttendanceSummary />
          </div>
        </>
      )}
    </div>
  );
}