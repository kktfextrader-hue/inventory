'use client';

import useSWR from 'swr';
import { fetchProducts } from '@/shared/api/gasClient';
import type { Product } from '@/shared/types';

/**
 * SWR hook — fetches and caches the full product list.
 * Revalidates every 5 minutes automatically.
 */
export function useProducts() {
  const { data, error, isLoading, mutate } = useSWR<Product[]>(
    'products',
    fetchProducts,
    { refreshInterval: 5 * 60 * 1000 },
  );

  return {
    products:  data ?? [],
    isLoading,
    isError:   !!error,
    error,
    refresh:   mutate,
  };
}
