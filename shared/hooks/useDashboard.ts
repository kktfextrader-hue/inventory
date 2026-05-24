'use client';

import useSWR from 'swr';
import { fetchDashboard } from '@/shared/api/gasClient';
import type { DashboardStats } from '@/shared/types';

export function useDashboard() {
  const { data, error, isLoading, mutate } = useSWR<DashboardStats>(
    'dashboard',
    fetchDashboard,
    { refreshInterval: 5 * 60 * 1000 },
  );

  return {
    stats:     data,
    isLoading,
    isError:   !!error,
    refresh:   mutate,
  };
}
