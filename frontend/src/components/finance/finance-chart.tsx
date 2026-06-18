'use client';

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const financeData = [
  { month: 'Jan', revenue: 200000, outstanding: 120000 },
  { month: 'Feb', revenue: 180000, outstanding: 140000 },
  { month: 'Mar', revenue: 220000, outstanding: 100000 },
  { month: 'Apr', revenue: 190000, outstanding: 110000 },
  { month: 'May', revenue: 250000, outstanding: 80000 },
  { month: 'Jun', revenue: 340000, outstanding: 60000 },
];

export function FinanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Trends</CardTitle>
        <CardDescription>Monthly fee collections</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={financeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#0F766E" strokeWidth={2} />
              <Line type="monotone" dataKey="outstanding" stroke="#F59E0B" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}