'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Copy, Download, Save } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';

export function AIAssistantPanel() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');

  const { mutate: generateLessonPlan, isPending } = useMutation({
    mutationFn: (topic: string) => 
      apiClient.post('/ai-assistant/lesson', { topic }).then(res => res.data),
    onSuccess: (data) => setResponse(data.content),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-secondary" />
          AI Assistant
        </CardTitle>
        <CardDescription>Generate lesson plans, rubrics, and assessments</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Textarea
            placeholder="Ask for lesson plan, rubric, or assessment..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
          />
          <Button 
            onClick={() => generateLessonPlan(prompt)} 
            disabled={!prompt || isPending}
            className="w-full"
          >
            {isPending ? 'Generating...' : 'Generate'}
          </Button>
        </div>

        {response && (
          <div className="rounded-lg border bg-muted/50 p-4 space-y-3">
            <p className="text-sm whitespace-pre-wrap">{response}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Copy className="h-3 w-3 mr-1" /> Copy
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-3 w-3 mr-1" /> Download
              </Button>
              <Button variant="outline" size="sm">
                <Save className="h-3 w-3 mr-1" /> Save
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}