'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Package, AlertTriangle, XCircle } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { formatCurrency } from '@/shared/utils/format';
import { getStockStatus } from '@/shared/types';
import type { Product } from '@/shared/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const STOCK_BADGE: Record<string, { label: string; className: string }> = {
  ok:       { label: 'มีสินค้า',   className: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  low:      { label: 'ใกล้หมด',   className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
  critical: { label: 'เหลือน้อย', className: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' },
  out:      { label: 'หมดแล้ว',   className: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
};

export function ProductCard({ product, className }: ProductCardProps) {
  const status = getStockStatus(product.stock);
  const badge  = STOCK_BADGE[status];

  return (
    <Link
      href={`/products/${product.id}`}
      className={cn(
        'group block bg-card rounded-2xl shadow-card hover:shadow-card-md transition-all duration-200 overflow-hidden',
        className,
      )}
    >
      {/* Product image */}
      <div className="relative aspect-square w-full bg-muted overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <Package className="h-12 w-12 text-muted-foreground/40" />
          </div>
        )}

        {/* Stock status badge */}
        <div className={cn('absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-semibold', badge.className)}>
          {badge.label}
        </div>

        {/* Low stock icon */}
        {status === 'low' && (
          <AlertTriangle className="absolute top-2 left-2 h-4 w-4 text-amber-500" />
        )}
        {status === 'out' && (
          <XCircle className="absolute top-2 left-2 h-4 w-4 text-red-500" />
        )}
      </div>

      {/* Info */}
      <div className="p-3 space-y-1.5">
        <p className="font-semibold text-sm line-clamp-2 leading-tight">{product.name}</p>
        {product.category && (
          <p className="text-xs text-muted-foreground">{product.category}</p>
        )}

        <div className="flex items-center justify-between mt-2">
          <span className="text-base font-bold text-primary">
            {formatCurrency(product.retail_price)}
          </span>
          <span className="text-xs text-muted-foreground">
            คงเหลือ <span className="font-semibold text-foreground">{product.stock}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Skeleton for loading state */
export function ProductCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden animate-pulse">
      <div className="aspect-square w-full bg-muted" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-muted rounded-md w-3/4" />
        <div className="h-3 bg-muted rounded-md w-1/2" />
        <div className="h-5 bg-muted rounded-md w-1/3 mt-2" />
      </div>
    </div>
  );
}
