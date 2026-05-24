'use client';

import { useState, useRef, useCallback } from 'react';
import { searchByBarcode } from '@/shared/api/gasClient';
import type { Product, ScanResult } from '@/shared/types';

const SCAN_COOLDOWN_MS = 3000; // ป้องกัน scan ซ้ำ

export function useBarcode() {
  const [isScanning,  setIsScanning]  = useState(false);
  const [lastScan,    setLastScan]    = useState<ScanResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error,       setError]       = useState<string | null>(null);

  const lastCodeRef     = useRef<string>('');
  const lastScanTimeRef = useRef<number>(0);

  /** Called by BarcodeScanner component when a code is detected */
  const onScanSuccess = useCallback(async (code: string, format: string) => {
    const now = Date.now();

    // Cooldown dedup: skip same code within 3 seconds
    if (code === lastCodeRef.current && now - lastScanTimeRef.current < SCAN_COOLDOWN_MS) return;

    lastCodeRef.current     = code;
    lastScanTimeRef.current = now;

    setIsSearching(true);
    setError(null);

    try {
      const product = await searchByBarcode(code);
      const result: ScanResult = { code, format, product, timestamp: now };
      setLastScan(result);
    } catch {
      setError('ค้นหาไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setIsSearching(false);
    }
  }, []);

  const onScanError = useCallback((err: string) => {
    // Suppress continuous camera frame errors (not user-facing)
    if (err.includes('No MultiFormat Readers')) return;
    setError(err);
  }, []);

  const startScanning  = useCallback(() => { setIsScanning(true); setError(null); }, []);
  const stopScanning   = useCallback(() => { setIsScanning(false); }, []);
  const clearLastScan  = useCallback(() => { setLastScan(null); setError(null); }, []);

  return {
    isScanning, isSearching, lastScan, error,
    onScanSuccess, onScanError,
    startScanning, stopScanning, clearLastScan,
  };
}
