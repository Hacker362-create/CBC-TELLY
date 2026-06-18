'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, X, Clock, Heart } from 'lucide-react';

const students = Array.from({ length: 40 }, (_, i) => ({
  id: `s${i + 1}`,
  name: `Student ${i + 1}`,
  studentId: `STD${1000 + i}`,
}));

export function StudentAttendanceGrid() {
  const [attendance, setAttendance] = useState<Record<string, string>>({});

  const setStatus = (studentId: string, status: string) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  return (
    <div className="rounded-lg border">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="p-3 text-left font-medium">Student</th>
              <th className="p-3 text-center font-medium">Present</th>
              <th className="p-3 text-center font-medium">Absent</th>
              <th className="p-3 text-center font-medium">Late</th>
              <th className="p-3 text-center font-medium">Excused</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b">
                <td className="p-3">
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.studentId}</p>
                  </div>
                </td>
                {[
                  { status: 'present', icon: Check, color: 'text-success' },
                  { status: 'absent', icon: X, color: 'text-danger' },
                  { status: 'late', icon: Clock, color: 'text-warning' },
                  { status: 'excused', icon: Heart, color: 'text-secondary' },
                ].map(({ status, icon: Icon, color }) => (
                  <td key={status} className="p-3 text-center">
                    <button
                      onClick={() => setStatus(student.id, status)}
                      className={`rounded-full p-2 transition-colors ${
                        attendance[student.id] === status
                          ? `${color} bg-${color.split('-')[1]}/10`
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-end gap-2 p-4 border-t">
        <Button variant="outline">Save Draft</Button>
        <Button>Submit Attendance</Button>
      </div>
    </div>
  );
}