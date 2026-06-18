'use client';

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, GraduationCap, BookOpen, FileText, Megaphone } from 'lucide-react';

const actions = [
  { label: 'Add Student', icon: PlusCircle, href: '/students' },
  { label: 'Add Teacher', icon: GraduationCap, href: '/teachers' },
  { label: 'Create Class', icon: BookOpen, href: '/classes' },
  { label: 'Generate Report', icon: FileText, href: '/reports' },
  { label: 'Send Announcement', icon: Megaphone, href: '/communication' },
];

export function QuickActions() {
  return (
    <Card className="transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Common administrative tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <motion.div 
          className="grid gap-2"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.05,
                delayChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          animate="visible"
        >
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.href}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Button
                  variant="outline"
                  className="w-full justify-start transition-all duration-200 hover:translate-x-1"
                  onClick={() => window.location.href = action.href}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {action.label}
                </Button>
              </motion.div>
            );
          })}
        </motion.div>
      </CardContent>
    </Card>
  );
}