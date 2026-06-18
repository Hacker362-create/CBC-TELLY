'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartCard } from '@/components/dashboard/chart-card';
import { ResponsiveContainer, Treemap, Tooltip } from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';

const fallbackHeatmapData: Record<string, unknown>[] = [
  { name: 'Mathematics', value: 85, status: 'good' },
  { name: 'English', value: 78, status: 'average' },
  { name: 'Kiswahili', value: 92, status: 'excellent' },
  { name: 'Science', value: 75, status: 'average' },
  { name: 'Social Studies', value: 88, status: 'good' },
];

export default function AnalyticsPage() {
  const { data: heatmapData, isLoading: heatmapLoading } = useQuery({
    queryKey: ['cbc-heatmap'],
    queryFn: () => apiClient.get('/analytics-hq/heatmap').then(res => res.data).catch(() => fallbackHeatmapData),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Analytics HQ</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <ChartCard
          title="Attendance Analysis"
          description="School-wide attendance trends"
          type="area"
        />
        <ChartCard
          title="Finance Overview"
          description="Revenue and collections"
          type="bar"
        />
      </div>

      <Card className="transition-all duration-200 hover:shadow-lg">
        <CardHeader>
          <CardTitle>CBC Readiness Heatmap</CardTitle>
          <CardDescription>Competency mastery across subjects</CardDescription>
        </CardHeader>
        <CardContent>
          {heatmapLoading ? (
            <div className="h-[300px] flex items-center justify-center">
              <Skeleton className="h-full w-full rounded-lg" />
            </div>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <Treemap
                  data={heatmapData || fallbackHeatmapData}
                  dataKey="value"
                  aspectRatio={4 / 3}
                  stroke="#fff"
                  fill="#0F766E"
                >
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--popover))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                </Treemap>
              </ResponsiveContainer>
            </div>
          )}
          <div className="mt-4 grid grid-cols-5 gap-2 text-xs">
            {(heatmapData || fallbackHeatmapData).map((item: Record<string, unknown>) => (
              <div key={item.name as string} className="text-center">
                <div className={`h-3 w-full rounded bg-primary/20`} />
                <p className="mt-1 truncate">{item.name as string}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}