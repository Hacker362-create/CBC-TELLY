'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ClipboardList, Upload, MessageSquare } from 'lucide-react';
import { TeacherStats } from '@/components/teacher/teacher-stats';
import { UpcomingClasses } from '@/components/teacher/upcoming-classes';
import { AIAssistantPanel } from '@/components/teacher/ai-assistant-panel';

export default function TeacherWorkspace() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Teacher Workspace</h1>
      </div>

      <TeacherStats />

      <div className="grid gap-6 md:grid-cols-2">
        <UpcomingClasses />
        
        <Card>
          <CardHeader>
            <CardTitle>Pending Actions</CardTitle>
            <CardDescription>Your tasks for today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-warning/10">
              <div className="flex items-center gap-3">
                <ClipboardList className="h-5 w-5 text-warning" />
                <span>Take attendance for Grade 8A</span>
              </div>
              <Button size="sm" variant="outline">Go</Button>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-3">
                <Upload className="h-5 w-5 text-primary" />
                <span>Upload assessment evidence</span>
              </div>
              <Badge variant="secondary">Pending</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-secondary" />
                <span>Message parents about upcoming meeting</span>
              </div>
              <Badge variant="secondary">Draft</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <AIAssistantPanel />
    </div>
  );
}