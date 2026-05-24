'use client';

import { useRef, useState } from 'react';
import { Upload, ImageIcon, X, Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import { useOcr } from '../hooks/useOcr';

interface OCRUploaderProps {
  onResults?: (products: import('@/shared/types').Product[]) => void;
  className?: string;
}

export function OCRUploader({ onResults, className }: OCRUploaderProps) {
  const [preview, setPreview]   = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isProcessing, progress, result, error, processImage, reset } = useOcr();

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    await processImage(file);
    if (result?.products) onResults?.(result.products);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleClear = () => {
    setPreview(null);
    reset();
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Drop zone */}
      {!preview && (
        <label
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          className={cn(
            'flex flex-col items-center justify-center gap-3 w-full h-48 rounded-2xl border-2 border-dashed cursor-pointer transition-colors',
            dragOver
              ? 'border-primary bg-primary/5'
              : 'border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/30',
          )}
        >
          <Upload className="h-10 w-10 text-muted-foreground" />
          <div className="text-center">
            <p className="font-medium text-sm">อัพโหลดรูปสินค้า</p>
            <p className="text-xs text-muted-foreground mt-1">ลากวางหรือคลิกเพื่อเลือกไฟล์</p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />
        </label>
      )}

      {/* Preview + progress */}
      {preview && (
        <div className="relative rounded-2xl overflow-hidden bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="OCR preview" className="w-full object-cover max-h-64" />

          {/* Processing overlay */}
          {isProcessing && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-3">
              <Loader2 className="h-8 w-8 text-white animate-spin" />
              <div className="w-48 bg-white/20 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-white text-sm">กำลังอ่านข้อความ {progress}%</p>
            </div>
          )}

          {/* Clear button */}
          <button
            onClick={handleClear}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* OCR keywords */}
      {result && result.keywords.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground">คำที่ค้นพบ:</span>
          {result.keywords.map(kw => (
            <span key={kw} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
              {kw}
            </span>
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-sm text-destructive flex items-center gap-1">
          <ImageIcon className="h-4 w-4" /> {error}
        </p>
      )}
    </div>
  );
}
