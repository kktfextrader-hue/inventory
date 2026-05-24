'use client';

import Link from 'next/link';
import {
  Package, AlertTriangle, Layers, TrendingUp, PlusCircle, ScanLine,
} from 'lucide-react';
import { useDashboard } from '@/shared/hooks/useDashboard';
import { DashboardCard, DashboardCardSkeleton } from '@/components/dashboard/DashboardCard';
import { ProductCard, ProductCardSkeleton } from '@/components/product/ProductCard';
import { formatNumber } from '@/shared/utils/format';

export default function DashboardPage() {
  const { stats, isLoading } = useDashboard();

  return (
    <div className="px-4 py-6 md:px-8 space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">ภาพรวมสินค้าคงคลัง</p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/products/add"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium shadow-sm hover:opacity-90 transition-opacity"
          >
            <PlusCircle className="h-4 w-4" /> เพิ่มสินค้า
          </Link>
          <Link
            href="/scan"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium shadow-sm hover:opacity-90 transition-opacity"
          >
            <ScanLine className="h-4 w-4" /> สแกน
          </Link>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <DashboardCardSkeleton key={i} />)
        ) : (
          <>
            <DashboardCard
              title="สินค้าทั้งหมด"
              value={formatNumber(stats?.total_products ?? 0)}
              subtitle="รายการสินค้า"
              icon={Package}
              iconColor="text-primary"
            />
            <DashboardCard
              title="สต็อกรวม"
              value={formatNumber(stats?.total_stock ?? 0)}
              subtitle="ชิ้น"
              icon={Layers}
              iconColor="text-blue-600"
            />
            <DashboardCard
              title="ใกล้หมด"
              value={stats?.low_stock_count ?? 0}
              subtitle="รายการ"
              icon={AlertTriangle}
              iconColor="text-amber-500"
            />
            <DashboardCard
              title="หมดสต็อก"
              value={stats?.out_of_stock ?? 0}
              subtitle="รายการ"
              icon={TrendingUp}
              iconColor="text-destructive"
            />
          </>
        )}
      </div>

      {/* Low stock section */}
      {(isLoading || (stats?.low_stock_items?.length ?? 0) > 0) && (
        <section>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-semibold">สินค้าใกล้หมด</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {isLoading
              ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : stats?.low_stock_items.map(p => <ProductCard key={p.id} product={p} />)
            }
          </div>
        </section>
      )}

      {/* Latest products */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">สินค้าล่าสุด</h2>
          <Link href="/products" className="text-sm text-primary hover:underline">
            ดูทั้งหมด →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : stats?.latest_products.map(p => <ProductCard key={p.id} product={p} />)
          }
        </div>
      </section>
    </div>
  );
}
