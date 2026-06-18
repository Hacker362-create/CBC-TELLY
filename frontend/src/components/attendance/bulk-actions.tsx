'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, CheckCircle, SkipForward, Clock } from 'lucide-react';

export function BulkActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Actions</CardTitle>
        <CardDescription>Mark all students at once</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          <Button variant="default" size="sm">
            <CheckCircle className="mr-1 h-4 w-4" />
            All Present
          </Button>
          <Button variant="outline" size="sm">
            <SkipForward className="mr-1 h-4 w-4" />
            All Absent
          </Button>
          <Button variant="secondary" size="sm">
            <Clock className="mr-1 h-4 w-4" />
            All Late
          </Button>
          <Button variant="outline" size="sm">
            <Plus className="mr-1 h-4 w-4" />
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}