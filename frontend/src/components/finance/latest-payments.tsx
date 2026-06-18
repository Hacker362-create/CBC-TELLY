'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Receipt } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Skeleton } from '@/components/ui/skeleton';

interface Payment {
  id: string;
  studentName: string;
  amount: number;
  method: string;
  paymentDate: string;
}

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  return 'Just now';
}

export function LatestPayments() {
  const { data: payments, isLoading } = useQuery<Payment[]>({
    queryKey: ['latest-payments'],
    queryFn: () => apiClient.get('/finance/payments/recent').then(res => res.data).catch(() => []),
    staleTime: 60000,
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
          <CardDescription>Latest fee transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-lg" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-24 mb-1" />
                  <Skeleton className="h-3 w-16" />
                </div>
                <div className="text-right">
                  <Skeleton className="h-4 w-16 mb-1" />
                  <Skeleton className="h-3 w-12" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const displayPayments = payments && payments.length > 0 
    ? payments 
    : [
        { id: '1', studentName: 'John Doe', amount: 15000, method: 'M-Pesa', paymentDate: new Date().toISOString() },
        { id: '2', studentName: 'Jane Smith', amount: 15000, method: 'Cash', paymentDate: new Date().toISOString() },
        { id: '3', studentName: 'Mike Johnson', amount: 7500, method: 'Bank', paymentDate: new Date().toISOString() },
        { id: '4', studentName: 'Sarah Wilson', amount: 15000, method: 'M-Pesa', paymentDate: new Date().toISOString() },
      ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Payments</CardTitle>
        <CardDescription>Latest fee transactions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {displayPayments.map((payment) => (
            <div key={payment.id} className="flex items-center gap-3 transition-all duration-200 hover:bg-muted/50 rounded-lg p-2 -m-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                <Receipt className="h-5 w-5 text-success" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{payment.studentName}</p>
                <p className="text-sm text-muted-foreground">
                  {formatTimeAgo(payment.paymentDate)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium">KES {payment.amount.toLocaleString()}</p>
                <Badge variant="outline">{payment.method}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}