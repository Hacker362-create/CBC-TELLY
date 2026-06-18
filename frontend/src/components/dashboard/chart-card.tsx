'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const attendanceData = [
  { month: 'Jan', value: 92 },
  { month: 'Feb', value: 88 },
  { month: 'Mar', value: 94 },
  { month: 'Apr', value: 91 },
  { month: 'May', value: 95 },
  { month: 'Jun', value: 94 },
];

const revenueData = [
  { month: 'Jan', value: 120000 },
  { month: 'Feb', value: 90000 },
  { month: 'Mar', value: 150000 },
  { month: 'Apr', value: 110000 },
  { month: 'May', value: 180000 },
  { month: 'Jun', value: 160000 },
];

export function ChartCard({ title, description, type, className }: {
  title: string;
  description: string;
  type: 'area' | 'bar';
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {type === 'area' ? (
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(175 70% 40%)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(175 70% 40%)" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="month" stroke="currentColor" fontSize={12} />
                <YAxis stroke="currentColor" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(175 70% 40%)" 
                  fill="url(#areaGradient)" 
                  animationDuration={1500}
                />
              </AreaChart>
            ) : (
              <BarChart data={revenueData}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(200 80% 50%)" stopOpacity={1}/>
                    <stop offset="100%" stopColor="hsl(200 80% 50%)" stopOpacity={0.7}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="month" stroke="currentColor" fontSize={12} />
                <YAxis stroke="currentColor" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--popover))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="value" fill="url(#barGradient)" animationDuration={1500} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}