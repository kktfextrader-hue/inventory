'use client';

import { useState, useCallback, useRef } from 'react';
import { cachedSearch } from '@/shared/search/searchService';
import type { Product } from '@/shared/types';

const DEBOUNCE_MS = 300;
const MIN_CHARS   = 2;

export function useSearch() {
  const [query,     setQuery]     = useState('');
  const [results,   setResults]   = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error,     setError]     = useState<string | null>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const search = useCallback((value: string) => {
    setQuery(value);

    if (timerRef.current) clearTimeout(timerRef.current);

    if (value.trim().length < MIN_CHARS) {
      setResults([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    timerRef.current = setTimeout(async () => {
      try {
        const data = await cachedSearch(value);
        setResults(data);
        setError(null);
      } catch (err) {
        setError('ค้นหาไม่สำเร็จ กรุณาลองใหม่');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, DEBOUNCE_MS);
  }, []);

  const clear = useCallback(() => {
    setQuery('');
    setResults([]);
    setError(null);
    setIsLoading(false);
  }, []);

  return { query, results, isLoading, error, search, clear };
}
