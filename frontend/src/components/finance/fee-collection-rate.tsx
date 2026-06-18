'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const collectionData = [
  { class: 'Grade 8A', rate: 85, paid: 28, total: 33 },
  { class: 'Grade 8B', rate: 72, paid: 22, total: 31 },
  { class: 'Grade 7A', rate: 95, paid: 31, total: 33 },
  { class: 'Grade 7B', rate: 68, paid: 20, total: 30 },
];

export function FeeCollectionRate() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Collection Rate by Class</CardTitle>
        <CardDescription>Fee payment progress</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {collectionData.map((item) => (
            <div key={item.class}>
              <div className="flex justify-between text-sm mb-1">
                <span>{item.class}</span>
                <span>{item.rate}%</span>
              </div>
              <Progress value={item.rate} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {item.paid} of {item.total} students paid
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}