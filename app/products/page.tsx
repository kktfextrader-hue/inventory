'use client';

import { useState } from 'react';
import { PlusCircle, Package } from 'lucide-react';
import Link from 'next/link';
import { useProducts } from '@/shared/hooks/useProducts';
import { useSearch } from '@/features/search/hooks/useSearch';
import { SearchBar } from '@/features/search/components/SearchBar';
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard';
import type { Product } from '@/shared/types';

export default function ProductsPage() {
  const { products, isLoading } = useProducts();
  const { query, results, isLoading: isSearching, search, clear } = useSearch();
  const [category, setCategory] = useState('');

  // Display: search results if query active, else full list filtered by category
  const displayed: Product[] = query
    ? results
    : category
      ? products.filter(p => p.category === category)
      : products;

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();

  return (
    <div className="px-4 py-6 md:px-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">สินค้าทั้งหมด</h1>
        <Link
          href="/products/add"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <PlusCircle className="h-4 w-4" /> เพิ่มสินค้า
        </Link>
      </div>

      {/* Sticky search + filter */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur pb-2 space-y-3 -mx-4 px-4 md:-mx-8 md:px-8">
        <SearchBar
          value={query}
          onChange={search}
          onClear={clear}
          isLoading={isSearching}
        />

        {/* Category filter chips */}
        {categories.length > 0 && (
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => setCategory('')}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                !category ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              ทั้งหมด
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat === category ? '' : cat)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  category === cat ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product count */}
      <p className="text-sm text-muted-foreground">
        {query ? `พบ ${displayed.length} รายการสำหรับ "${query}"` : `สินค้าทั้งหมด ${displayed.length} รายการ`}
      </p>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      ) : displayed.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-muted-foreground">
          <Package className="h-16 w-16 opacity-20" />
          <p className="font-medium">{query ? 'ไม่พบสินค้า' : 'ยังไม่มีสินค้า'}</p>
          {!query && (
            <Link href="/products/add" className="text-primary text-sm hover:underline">
              + เพิ่มสินค้าแรก
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {displayed.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
