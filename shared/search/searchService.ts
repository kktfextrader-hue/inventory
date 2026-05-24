/**
 * Search Service — client-side search logic with caching + fuzzy match.
 * Used by features/search/hooks/useSearch.ts
 */

import { searchProducts } from '@/shared/api/gasClient';
import type { Product } from '@/shared/types';

// In-memory cache: query → { results, timestamp }
const cache = new Map<string, { results: Product[]; ts: number }>();
const CACHE_TTL = 60_000; // 60 seconds

/**
 * Search with cache. Falls back to API call on cache miss.
 */
export async function cachedSearch(query: string): Promise<Product[]> {
  const key = query.trim().toLowerCase();
  if (!key || key.length < 2) return [];

  const hit = cache.get(key);
  if (hit && Date.now() - hit.ts < CACHE_TTL) return hit.results;

  const results = await searchProducts(key);
  cache.set(key, { results, ts: Date.now() });
  return results;
}

/**
 * Simple fuzzy filter on a local product list.
 * Levenshtein distance ≤ 2 on first 6 chars.
 */
export function fuzzyFilter(products: Product[], query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;

  return products.filter(p => {
    const name = p.name.toLowerCase();
    if (name.includes(q)) return true;
    // Fuzzy: first 6 chars levenshtein
    return levenshtein(name.slice(0, 8), q.slice(0, 8)) <= 2;
  });
}

// Levenshtein distance (for short strings)
function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

export function clearSearchCache() {
  cache.clear();
}
