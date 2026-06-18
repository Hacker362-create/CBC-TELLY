'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { BookOpen, Award, FileText } from 'lucide-react';
import { useState } from 'react';

const tools = [
  { id: 'lesson', label: 'Lesson Plan', icon: BookOpen },
  { id: 'rubric', label: 'Rubric', icon: Award },
  { id: 'assessment', label: 'Assessment', icon: FileText },
];

export default function AIAssistantPage() {
  const [prompt, setPrompt] = useState('');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">AI Assistant</h1>

      <Card>
        <CardHeader>
          <CardTitle>Generate Content</CardTitle>
          <CardDescription>Lesson plans, rubrics, and assessments</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Button key={tool.id} variant="outline" size="sm">
                  <Icon className="mr-1 h-4 w-4" />
                  {tool.label}
                </Button>
              );
            })}
          </div>
          
          <Textarea
            placeholder="What would you like to generate?"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
          />
          
          <Button className="w-full">Generate</Button>
        </CardContent>
      </Card>
    </div>
  );
}