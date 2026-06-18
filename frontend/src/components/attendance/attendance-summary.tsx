'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function AttendanceSummary() {
  const summary = {
    present: 35,
    absent: 3,
    late: 2,
    excused: 0,
    total: 40,
  };

  const rate = ((summary.present + summary.late) / summary.total) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendance Summary</CardTitle>
        <CardDescription>Today</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm">
              <span>Present</span>
              <span>{summary.present} ({Math.round((summary.present / summary.total) * 100)}%)</span>
            </div>
            <div className="h-2 rounded-full bg-success/20">
              <div 
                className="h-full rounded-full bg-success transition-all" 
                style={{ width: `${(summary.present / summary.total) * 100}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm">
              <span>Absent</span>
              <span>{summary.absent} ({Math.round((summary.absent / summary.total) * 100)}%)</span>
            </div>
            <div className="h-2 rounded-full bg-danger/20">
              <div 
                className="h-full rounded-full bg-danger transition-all" 
                style={{ width: `${(summary.absent / summary.total) * 100}%` }}
              />
            </div>
          </div>

          <div className="pt-3 border-t">
            <div className="flex justify-between font-medium">
              <span>Overall Rate</span>
              <span>{Math.round(rate)}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}