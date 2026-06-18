'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>Settings and configurations</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Settings page is under development.</p>
        </CardContent>
      </Card>
    </div>
  );
}