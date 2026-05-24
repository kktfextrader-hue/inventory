'use client';

/**
 * BarcodeScanner — uses html5-qrcode (dynamic import, no SSR).
 * Renders a camera viewfinder with animated scan-line overlay.
 */

import { useEffect, useRef } from 'react';
import { cn } from '@/shared/utils/cn';

interface BarcodeScannerProps {
  onSuccess: (code: string, format: string) => void;
  onError?:  (error: string) => void;
  className?: string;
}

const SCANNER_ID = 'barcode-scanner-region';

const SCANNER_CONFIG = {
  fps: 10,
  qrbox:       { width: 250, height: 180 },
  aspectRatio: 1.0,
  supportedScanTypes: [], // auto-detect
};

export function BarcodeScanner({ onSuccess, onError, className }: BarcodeScannerProps) {
  const scannerRef = useRef<unknown>(null);

  useEffect(() => {
    let mounted = true;

    // Dynamic import — avoids SSR crash
    import('html5-qrcode').then(({ Html5Qrcode }) => {
      if (!mounted) return;

      const scanner = new Html5Qrcode(SCANNER_ID);
      scannerRef.current = scanner;

      scanner
        .start(
          { facingMode: 'environment' }, // rear camera
          SCANNER_CONFIG,
          (decodedText: string, result: { result: { format: { formatName: string } } }) => {
            onSuccess(decodedText, result?.result?.format?.formatName ?? 'UNKNOWN');
          },
          (errorMsg: string) => {
            onError?.(errorMsg);
          },
        )
        .catch((err: Error) => {
          onError?.(err.message || 'ไม่สามารถเปิดกล้องได้');
        });
    });

    return () => {
      mounted = false;
      if (scannerRef.current) {
        (scannerRef.current as { stop: () => Promise<void> })
          .stop()
          .catch(() => {/* ignore cleanup errors */});
        scannerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={cn('relative w-full max-w-sm mx-auto', className)}>
      {/* Camera viewfinder */}
      <div
        id={SCANNER_ID}
        className="w-full rounded-2xl overflow-hidden bg-black"
        style={{ minHeight: 280 }}
      />

      {/* Animated scan-line overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden">
        {/* Corner markers */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-brand-green-500 rounded-tl-lg" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-brand-green-500 rounded-tr-lg" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-brand-green-500 rounded-bl-lg" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-brand-green-500 rounded-br-lg" />

        {/* Scan line */}
        <div
          className="absolute left-4 right-4 h-0.5 bg-brand-green-400 opacity-80 animate-scan-line shadow-[0_0_8px_#22c55e]"
          style={{ top: '10%' }}
        />
      </div>

      <p className="text-center text-sm text-muted-foreground mt-3">
        จ่อบาร์โค้ดหรือ QR Code ให้อยู่ในกรอบ
      </p>
    </div>
  );
}
