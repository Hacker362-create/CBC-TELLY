'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Star, Zap, Target } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Achievement {
  id: string;
  name: string;
  icon: string;
  earned: boolean;
  earnedDate?: string;
}

const iconMap: Record<string, React.ElementType> = {
  Trophy,
  Star,
  Zap,
  Target,
};

export function AchievementsGrid() {
  const { data: achievements, isLoading } = useQuery<Achievement[]>({
    queryKey: ['achievements'],
    queryFn: () => apiClient.get('/students/me/achievements').then(res => res.data).catch(() => [
      { id: '1', name: 'Perfect Attendance', icon: 'Trophy', earned: true },
      { id: '2', name: 'Math Master', icon: 'Star', earned: true },
      { id: '3', name: 'Reading Champion', icon: 'Zap', earned: false },
      { id: '4', name: 'Science Explorer', icon: 'Target', earned: false },
    ]),
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Your earned badges</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center">
                <Skeleton className="h-16 w-16 rounded-full mx-auto" />
                <Skeleton className="h-4 w-20 mx-auto mt-2 mb-1" />
                <Skeleton className="h-3 w-12 mx-auto" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Achievements</CardTitle>
        <CardDescription>Your earned badges</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-4">
          {achievements?.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;
            return (
              <div 
                key={achievement.id} 
                className="text-center transition-transform duration-200 hover:scale-105"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-full mx-auto transition-all duration-300 ${
                  achievement.earned 
                    ? 'bg-gradient-to-br from-warning/20 to-warning/40 shadow-lg' 
                    : 'bg-muted opacity-50'
                }`}>
                  <Icon className={`h-8 w-8 transition-colors ${
                    achievement.earned ? 'text-warning' : 'text-muted-foreground'
                  }`} />
                </div>
                <p className="mt-2 text-sm font-medium">{achievement.name}</p>
                {achievement.earned && (
                  <Badge variant="outline" className="mt-1 bg-warning/10">Earned</Badge>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}