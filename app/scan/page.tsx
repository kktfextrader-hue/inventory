'use client';

import { useState } from 'react';
import { ScanLine, ImageIcon, Search, ArrowLeft, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/shared/utils/cn';
import { useBarcode } from '@/features/barcode/hooks/useBarcode';
import { BarcodeScanner } from '@/features/barcode/components/BarcodeScanner';
import { OCRUploader } from '@/features/ocr/components/OCRUploader';
import { ProductCard } from '@/components/product/ProductCard';
import { formatCurrency } from '@/shared/utils/format';
import type { Product } from '@/shared/types';

type Tab = 'barcode' | 'ocr';

export default function ScanPage() {
  const [tab, setTab] = useState<Tab>('barcode');
  const [ocrProducts, setOcrProducts] = useState<Product[]>([]);

  const {
    isScanning, isSearching, lastScan, error,
    onScanSuccess, onScanError,
    startScanning, stopScanning, clearLastScan,
  } = useBarcode();

  const handleStart = () => {
    clearLastScan();
    startScanning();
  };

  return (
    <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/" className="p-2 rounded-xl hover:bg-muted transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="text-2xl font-bold">สแกนสินค้า</h1>
      </div>

      {/* Tabs */}
      <div className="flex rounded-xl bg-muted p-1 gap-1">
        {([
          { id: 'barcode', label: 'Barcode / QR', icon: ScanLine },
          { id: 'ocr',     label: 'OCR จากรูป',  icon: ImageIcon },
        ] as const).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setTab(id); clearLastScan(); }}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all',
              tab === id
                ? 'bg-background shadow-sm text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>

      {/* ── BARCODE TAB ── */}
      {tab === 'barcode' && (
        <div className="space-y-4">
          {!isScanning && !lastScan && (
            <button
              onClick={handleStart}
              className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-semibold text-lg flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
            >
              <ScanLine className="h-6 w-6" /> เริ่มสแกน
            </button>
          )}

          {isScanning && (
            <>
              <BarcodeScanner onSuccess={onScanSuccess} onError={onScanError} />
              <button
                onClick={stopScanning}
                className="w-full py-2.5 rounded-xl border border-input text-sm text-muted-foreground hover:bg-muted transition-colors"
              >
                หยุดสแกน
              </button>
            </>
          )}

          {isSearching && (
            <div className="flex items-center justify-center gap-2 py-6 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>กำลังค้นหาสินค้า...</span>
            </div>
          )}

          {/* Scan result */}
          {lastScan && !isSearching && (
            <div className="space-y-4 animate-slide-up">
              {lastScan.product ? (
                <>
                  <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                    <CheckCircle2 className="h-5 w-5" />
                    <span className="font-semibold">พบสินค้า!</span>
                    <span className="text-xs text-muted-foreground ml-auto font-mono">{lastScan.code}</span>
                  </div>
                  <ProductCard product={lastScan.product} />
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { label: 'ราคาทุน',  value: formatCurrency(lastScan.product.cost) },
                      { label: 'ราคาปลีก', value: formatCurrency(lastScan.product.retail_price) },
                      { label: 'ราคาส่ง',  value: formatCurrency(lastScan.product.wholesale_price) },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-muted rounded-xl p-3">
                        <p className="text-xs text-muted-foreground">{label}</p>
                        <p className="font-bold text-sm mt-1">{value}</p>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 py-8 text-center">
                  <XCircle className="h-12 w-12 text-muted-foreground/30" />
                  <p className="font-semibold">ไม่พบสินค้า</p>
                  <p className="text-sm text-muted-foreground font-mono">{lastScan.code}</p>
                  <Link
                    href={`/products/add?barcode=${lastScan.code}`}
                    className="mt-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    + เพิ่มสินค้านี้
                  </Link>
                </div>
              )}

              <button
                onClick={handleStart}
                className="w-full py-2.5 rounded-xl border border-input text-sm hover:bg-muted transition-colors"
              >
                สแกนอีกครั้ง
              </button>
            </div>
          )}

          {error && (
            <p className="text-sm text-destructive text-center">{error}</p>
          )}
        </div>
      )}

      {/* ── OCR TAB ── */}
      {tab === 'ocr' && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            อัพโหลดรูปสินค้า ระบบจะอ่านข้อความและค้นหาสินค้าให้อัตโนมัติ
          </p>
          <OCRUploader onResults={setOcrProducts} />

          {ocrProducts.length > 0 && (
            <div className="space-y-3 animate-slide-up">
              <p className="text-sm font-medium flex items-center gap-2">
                <Search className="h-4 w-4" />
                สินค้าที่น่าจะตรงกัน ({ocrProducts.length} รายการ)
              </p>
              <div className="grid grid-cols-2 gap-3">
                {ocrProducts.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
