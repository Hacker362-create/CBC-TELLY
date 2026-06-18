'use client';

import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Smartphone } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { toast } from 'sonner';

interface MpesaFormData {
  phoneNumber: string;
  amount: string;
}

export function MpesaPayment() {
  const { register, handleSubmit, reset } = useForm<MpesaFormData>();

  const { mutate: payFees, isPending } = useMutation({
    mutationFn: (data: MpesaFormData) => 
      apiClient.post('/finance/mpesa/stk', {
        studentId: 'current',
        ...data,
        amount: parseFloat(data.amount),
      }),
    onSuccess: () => {
      toast.success('Payment initiated', {
        description: 'Check your phone for M-Pesa prompt',
      });
      reset();
    },
  });

  const onSubmit = (data: MpesaFormData) => {
    payFees(data);
  };

  return (
    <div className="rounded-lg border bg-card p-6">
      <h3 className="text-lg font-medium mb-4">Pay School Fees</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="07XX XXX XXX"
            {...register('phoneNumber')}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="amount">Amount (KES)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="15000"
            {...register('amount')}
          />
        </div>
        <Button 
          type="submit" 
          className="w-full" 
          disabled={isPending}
          variant="secondary"
        >
          <Smartphone className="mr-2 h-4 w-4" />
          {isPending ? 'Processing...' : 'Pay via M-Pesa'}
        </Button>
      </form>
    </div>
  );
}