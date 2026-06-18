'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Award,
  BarChart3,
  CreditCard,
  MessageCircle,
  Brain,
  Settings,
  School,
  GraduationCap,
  ClipboardList,
} from 'lucide-react';
import { ThemeSelector } from '@/components/theme-selector';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/students', icon: Users, label: 'Students' },
  { href: '/teachers', icon: GraduationCap, label: 'Teachers' },
  { href: '/classes', icon: School, label: 'Classes' },
  { href: '/attendance', icon: Calendar, label: 'Attendance' },
  { href: '/competencies', icon: Award, label: 'Competencies' },
  { href: '/reports', icon: ClipboardList, label: 'Reports' },
  { href: '/finance', icon: CreditCard, label: 'Finance' },
  { href: '/communication', icon: MessageCircle, label: 'Communication' },
  { href: '/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/ai-assistant', icon: Brain, label: 'AI Assistant' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col gap-4 border-r bg-card p-4 md:flex">
      <div className="flex h-16 items-center gap-2 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
          CT
        </div>
        <span className="font-bold text-lg text-foreground">CBC-TELLY</span>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                pathname === item.href
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground hover:translate-x-1'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 border-t">
        <ThemeSelector />
      </div>
    </aside>
  );
}