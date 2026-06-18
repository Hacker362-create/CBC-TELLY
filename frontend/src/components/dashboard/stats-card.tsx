'use client';

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  isLoading?: boolean;
}

export function StatsCard({ title, value, change, icon: Icon, variant = 'default', isLoading = false }: StatsCardProps) {
  const variantClasses = {
    default: 'bg-card',
    success: 'bg-success/5 dark:bg-success/10',
    warning: 'bg-warning/5 dark:bg-warning/10',
    danger: 'bg-danger/5 dark:bg-danger/10',
  };

  const iconVariantClasses = {
    default: 'text-primary',
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <Card className={cn('transition-all duration-300 hover:shadow-md', variantClasses[variant])}>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          {isLoading ? (
            <Skeleton className="h-5 w-5 rounded" />
          ) : (
            <Icon className={cn('h-5 w-5', iconVariantClasses[variant])} />
          )}
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <>
              <Skeleton className="h-8 w-20 mb-1" />
              <Skeleton className="h-3 w-24" />
            </>
          ) : (
            <>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-xs text-muted-foreground mt-1">{change}</p>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}