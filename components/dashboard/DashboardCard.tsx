import { cn } from '@/shared/utils/cn';
import type { LucideIcon } from 'lucide-react';

interface DashboardCardProps {
  title:     string;
  value:     string | number;
  subtitle?: string;
  icon:      LucideIcon;
  iconColor?: string;
  className?: string;
}

export function DashboardCard({
  title, value, subtitle, icon: Icon, iconColor = 'text-primary', className,
}: DashboardCardProps) {
  return (
    <div className={cn('bg-card rounded-2xl shadow-card p-5', className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className={cn('p-2.5 rounded-xl bg-muted', iconColor.replace('text-', 'bg-').replace('500', '100').replace('700', '100'))}>
          <Icon className={cn('h-5 w-5', iconColor)} />
        </div>
      </div>
    </div>
  );
}

export function DashboardCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl shadow-card p-5 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-8 bg-muted rounded w-16" />
          <div className="h-3 bg-muted rounded w-20" />
        </div>
        <div className="w-10 h-10 bg-muted rounded-xl" />
      </div>
    </div>
  );
}
