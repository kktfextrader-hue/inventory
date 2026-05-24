'use client';

import { useState, useCallback } from 'react';
import { cachedSearch } from '@/shared/search/searchService';
import type { OcrResult, Product } from '@/shared/types';

export function useOcr() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress,     setProgress]     = useState(0);
  const [result,       setResult]       = useState<OcrResult | null>(null);
  const [error,        setError]        = useState<string | null>(null);

  const processImage = useCallback(async (file: File) => {
    setIsProcessing(true);
    setProgress(0);
    setError(null);
    setResult(null);

    try {
      // 1. Preprocess image via canvas
      const canvas = await preprocessImage(file);

      // 2. Dynamic import Tesseract (avoid SSR + reduce initial bundle)
      const { createWorker } = await import('tesseract.js');
      const worker = await createWorker('tha+eng', 1, {
        logger: (m: { status: string; progress: number }) => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        },
      });

      // 3. Recognize
      const { data } = await worker.recognize(canvas);
      await worker.terminate();

      const rawText   = data.text;
      const confidence = data.confidence;

      // 4. Extract keywords
      const keywords = extractKeywords(rawText);

      // 5. Search products
      let products: Product[] = [];
      for (const kw of keywords.slice(0, 3)) {
        const found = await cachedSearch(kw);
        products.push(...found);
      }
      // Dedupe by id
      products = Array.from(new Map(products.map(p => [p.id, p])).values()).slice(0, 10);

      setResult({ rawText, keywords, confidence, products });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OCR ล้มเหลว กรุณาลองใหม่');
    } finally {
      setIsProcessing(false);
      setProgress(100);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setProgress(0);
  }, []);

  return { isProcessing, progress, result, error, processImage, reset };
}

// ---- Helpers ------------------------------------------------

/** Resize + grayscale image via canvas for better OCR accuracy */
async function preprocessImage(file: File): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      const MAX  = 800;
      const scale = Math.min(1, MAX / Math.max(img.width, img.height));
      const w    = Math.round(img.width  * scale);
      const h    = Math.round(img.height * scale);

      const canvas = document.createElement('canvas');
      canvas.width  = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d')!;

      // Draw scaled
      ctx.drawImage(img, 0, 0, w, h);

      // Grayscale + contrast boost
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      for (let i = 0; i < d.length; i += 4) {
        const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        const enhanced = Math.min(255, gray * 1.3); // contrast boost
        d[i] = d[i + 1] = d[i + 2] = enhanced;
      }
      ctx.putImageData(imageData, 0, 0);

      URL.revokeObjectURL(url);
      resolve(canvas);
    };
    img.onerror = reject;
    img.src = url;
  });
}

const STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'in', 'to', 'is', 'for',
  'ของ', 'และ', 'หรือ', 'กับ', 'ใน', 'ที่', 'เป็น', 'ด้วย',
]);

/** Extract meaningful keywords from OCR text */
function extractKeywords(text: string): string[] {
  return text
    .replace(/[^a-zA-Z0-9ก-๙\s]/g, ' ')
    .split(/\s+/)
    .map(w => w.trim().toLowerCase())
    .filter(w => w.length >= 3 && !STOPWORDS.has(w))
    .slice(0, 10);
}
