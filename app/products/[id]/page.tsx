'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import {
  ArrowLeft, Edit2, Trash2, Package,
  Tag, Barcode, QrCode, Layers, TrendingUp,
} from 'lucide-react';
import { fetchProduct, deleteProduct } from '@/shared/api/gasClient';
import { DeleteConfirmModal } from '@/components/product/DeleteConfirmModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatCurrency, formatDate } from '@/shared/utils/format';
import { getStockStatus } from '@/shared/types';

// ---- Stock badge config -----------------------------------
const STOCK_BADGE = {
  ok:       { label: 'มีสินค้า',   variant: 'success'  } as const,
  low:      { label: 'ใกล้หมด',   variant: 'warning'  } as const,
  critical: { label: 'เหลือน้อย', variant: 'warning'  } as const,
  out:      { label: 'หมดแล้ว',   variant: 'danger'   } as const,
};

export default function ProductDetailPage() {
  const { id }   = useParams<{ id: string }>();
  const router   = useRouter();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting,      setIsDeleting]      = useState(false);

  const { data: product, isLoading, error } = useSWR(
    id ? `product-${id}` : null,
    () => fetchProduct(id),
  );

  const handleDelete = async () => {
    if (!product) return;
    setIsDeleting(true);
    try {
      await deleteProduct(product.id);
      toast.success('ลบสินค้าสำเร็จ');
      router.push('/products');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'ลบสินค้าไม่สำเร็จ');
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  // ---- Loading skeleton -----------------------------------
  if (isLoading) {
    return (
      <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-xl" />
          <Skeleton className="h-7 w-48" />
        </div>
        <Skeleton className="w-full aspect-square rounded-2xl" />
        <div className="space-y-3">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-5 w-1/4" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0,1,2].map(i => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      </div>
    );
  }

  // ---- Error state ----------------------------------------
  if (error || !product) {
    return (
      <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto">
        <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-6 hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> กลับ
        </Link>
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-muted-foreground">
          <Package className="h-16 w-16 opacity-20" />
          <p className="font-medium">ไม่พบสินค้า</p>
          <Link href="/products" className="text-primary text-sm hover:underline">
            กลับไปหน้าสินค้า
          </Link>
        </div>
      </div>
    );
  }

  const status = getStockStatus(product.stock);
  const badge  = STOCK_BADGE[status];

  return (
    <>
      <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/products" className="p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/products/edit/${product.id}`}>
                <Edit2 className="h-4 w-4" /> แก้ไข
              </Link>
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 className="h-4 w-4" /> ลบ
            </Button>
          </div>
        </div>

        {/* Product image */}
        <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-muted shadow-card">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Package className="h-24 w-24 text-muted-foreground/20" />
            </div>
          )}
          {/* Stock badge overlay */}
          <div className="absolute top-3 left-3">
            <Badge variant={badge.variant} className="text-sm px-3 py-1">
              {badge.label}
            </Badge>
          </div>
        </div>

        {/* Name + category */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold leading-tight">{product.name}</h1>
          {product.category && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Tag className="h-4 w-4" />
              <span className="text-sm">{product.category}</span>
            </div>
          )}
        </div>

        {/* Price cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'ราคาทุน',   value: product.cost,            color: 'text-muted-foreground' },
            { label: 'ราคาปลีก', value: product.retail_price,    color: 'text-primary font-bold' },
            { label: 'ราคาส่ง',  value: product.wholesale_price, color: 'text-secondary-foreground' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-muted/60 rounded-2xl p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">{label}</p>
              <p className={`text-base font-semibold ${color}`}>{formatCurrency(value)}</p>
            </div>
          ))}
        </div>

        {/* Stock */}
        <div className="flex items-center gap-3 bg-muted/60 rounded-2xl p-4">
          <div className="p-2.5 rounded-xl bg-primary/10">
            <Layers className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">สต็อกคงเหลือ</p>
            <p className="text-xl font-bold">{product.stock} <span className="text-sm font-normal text-muted-foreground">ชิ้น</span></p>
          </div>
          <div className="ml-auto">
            <Badge variant={badge.variant}>{badge.label}</Badge>
          </div>
        </div>

        {/* Barcode + QR info */}
        {(product.barcode || product.qrcode) && (
          <div className="space-y-2">
            {product.barcode && (
              <div className="flex items-center gap-3 bg-muted/40 rounded-xl px-4 py-3">
                <Barcode className="h-5 w-5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">บาร์โค้ด</p>
                  <p className="font-mono text-sm font-medium">{product.barcode}</p>
                </div>
              </div>
            )}
            {product.qrcode && (
              <div className="flex items-center gap-3 bg-muted/40 rounded-xl px-4 py-3">
                <QrCode className="h-5 w-5 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">QR Code</p>
                  <p className="font-mono text-sm font-medium">{product.qrcode}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Margin info */}
        {product.cost > 0 && product.retail_price > 0 && (
          <div className="flex items-center gap-3 bg-green-50 dark:bg-green-900/20 rounded-2xl p-4">
            <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            <div>
              <p className="text-xs text-muted-foreground">กำไรปลีก/ชิ้น</p>
              <p className="font-bold text-green-700 dark:text-green-400">
                {formatCurrency(product.retail_price - product.cost)}
                <span className="text-xs font-normal ml-1 text-muted-foreground">
                  ({Math.round(((product.retail_price - product.cost) / product.cost) * 100)}%)
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Created at */}
        <p className="text-xs text-muted-foreground text-center pb-4">
          เพิ่มเมื่อ {formatDate(product.created_at)}
        </p>
      </div>

      {/* Delete confirmation modal */}
      <DeleteConfirmModal
        open={showDeleteModal}
        productName={product.name}
        isDeleting={isDeleting}
        onConfirm={handleDelete}
        onClose={() => setShowDeleteModal(false)}
      />
    </>
  );
}
