'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { CompetencyGrid } from '@/components/competencies/competency-grid';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function CompetenciesPage() {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  const { data: classes } = useQuery({
    queryKey: ['classes'],
    queryFn: () => apiClient.get('/classes').then(res => res.data),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Competency Assessment</h1>
      </div>

      <div className="flex gap-4">
        <select 
          className="rounded-lg border border-input bg-background px-3 py-2"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
        >
          <option value="">Select Class</option>
          {classes?.map((cls: { id: string; name: string }) => (
            <option key={cls.id} value={cls.id}>{cls.name}</option>
          ))}
        </select>
        
        <select 
          className="rounded-lg border border-input bg-background px-3 py-2"
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
        >
          <option value="">Mathematics</option>
          <option value="english">English</option>
          <option value="kiswahili">Kiswahili</option>
          <option value="science">Science</option>
          <option value="social">Social Studies</option>
        </select>
      </div>

      {selectedClass && (
        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="rounded-lg border bg-card p-4">
              <h3 className="font-medium mb-3">Assessment Status</h3>
              <RadioGroup defaultValue="meeting" className="space-y-2">
                {['emerging', 'approaching', 'meeting', 'exceeding'].map((status) => (
                  <div key={status} className="flex items-center space-x-2">
                    <RadioGroupItem value={status} id={status} />
                    <Label htmlFor={status} className="capitalize">{status}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>

<div className="lg:col-span-3">
            <CompetencyGrid />
          </div>
        </div>
      )}
    </div>
  );
}