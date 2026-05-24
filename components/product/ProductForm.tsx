'use client';

/**
 * ProductForm — shared form for Add and Edit product pages.
 * Receives initialValues for edit mode; empty for add mode.
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, Loader2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { Product } from '@/shared/types';

// ---- Validation schema ------------------------------------
const schema = z.object({
  barcode:         z.string().optional().default(''),
  qrcode:          z.string().optional().default(''),
  name:            z.string().min(1, 'กรุณากรอกชื่อสินค้า'),
  category:        z.string().optional().default(''),
  cost:            z.coerce.number().min(0, 'ราคาต้องไม่ติดลบ'),
  retail_price:    z.coerce.number().min(0, 'ราคาต้องไม่ติดลบ'),
  wholesale_price: z.coerce.number().min(0, 'ราคาต้องไม่ติดลบ'),
  stock:           z.coerce.number().min(0, 'สต็อกต้องไม่ติดลบ').int('สต็อกต้องเป็นจำนวนเต็ม'),
});

export type ProductFormValues = z.infer<typeof schema>;

interface ProductFormProps {
  initialValues?: Partial<Product>;
  initialImageUrl?: string;
  onSubmit: (values: ProductFormValues, imageFile: File | null) => Promise<void>;
  isSubmitting: boolean;
  submitLabel?: string;
}

// Field definitions — keeps JSX DRY
const TEXT_FIELDS: { name: keyof ProductFormValues; label: string; placeholder: string }[] = [
  { name: 'name',     label: 'ชื่อสินค้า *',  placeholder: 'เช่น Colgate Total 160g' },
  { name: 'barcode',  label: 'บาร์โค้ด',      placeholder: 'EAN-13 หรือ UPC' },
  { name: 'qrcode',   label: 'QR Code',       placeholder: 'รหัส QR' },
  { name: 'category', label: 'หมวดหมู่',       placeholder: 'เช่น ยาสีฟัน, ขนม, เครื่องดื่ม' },
];

const NUMBER_FIELDS: { name: keyof ProductFormValues; label: string; placeholder: string }[] = [
  { name: 'cost',            label: 'ราคาทุน (บาท)',      placeholder: '0.00' },
  { name: 'retail_price',    label: 'ราคาขายปลีก (บาท)', placeholder: '0.00' },
  { name: 'wholesale_price', label: 'ราคาขายส่ง (บาท)',  placeholder: '0.00' },
  { name: 'stock',           label: 'จำนวนสต็อก (ชิ้น)', placeholder: '0' },
];

export function ProductForm({
  initialValues,
  initialImageUrl,
  onSubmit,
  isSubmitting,
  submitLabel = 'บันทึก',
}: ProductFormProps) {
  const [imageFile,    setImageFile]    = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(initialImageUrl ?? '');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      barcode:         initialValues?.barcode         ?? '',
      qrcode:          initialValues?.qrcode          ?? '',
      name:            initialValues?.name            ?? '',
      category:        initialValues?.category        ?? '',
      cost:            initialValues?.cost            ?? 0,
      retail_price:    initialValues?.retail_price    ?? 0,
      wholesale_price: initialValues?.wholesale_price ?? 0,
      stock:           initialValues?.stock           ?? 0,
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  const handleFormSubmit = (values: ProductFormValues) => {
    return onSubmit(values, imageFile);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
      {/* ---- Image upload --------------------------------- */}
      <div className="space-y-2">
        <Label>รูปสินค้า</Label>
        <div className="relative">
          <label
            className={cn(
              'flex flex-col items-center justify-center w-full h-52 rounded-2xl border-2 border-dashed cursor-pointer transition-colors overflow-hidden',
              imagePreview
                ? 'border-transparent'
                : 'border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/30',
            )}
          >
            {imagePreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imagePreview}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground p-4">
                <Upload className="h-8 w-8" />
                <p className="text-sm text-center">คลิกเพื่อเลือกรูป หรือลากวาง</p>
                <p className="text-xs opacity-60">PNG, JPG, WEBP — สูงสุด 2MB</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={handleImageChange}
            />
          </label>

          {/* Clear image button */}
          {imagePreview && (
            <button
              type="button"
              onClick={clearImage}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* ---- Text fields ---------------------------------- */}
      {TEXT_FIELDS.map(({ name, label, placeholder }) => (
        <div key={name} className="space-y-1.5">
          <Label htmlFor={name}>{label}</Label>
          <Input
            id={name}
            placeholder={placeholder}
            {...register(name)}
            className={errors[name] ? 'border-destructive focus-visible:ring-destructive' : ''}
          />
          {errors[name] && (
            <p className="text-xs text-destructive">{errors[name]?.message as string}</p>
          )}
        </div>
      ))}

      {/* ---- Number fields (2-col grid) ------------------- */}
      <div className="grid grid-cols-2 gap-4">
        {NUMBER_FIELDS.map(({ name, label, placeholder }) => (
          <div key={name} className="space-y-1.5">
            <Label htmlFor={name}>{label}</Label>
            <Input
              id={name}
              type="number"
              step="0.01"
              min="0"
              placeholder={placeholder}
              {...register(name)}
              className={errors[name] ? 'border-destructive focus-visible:ring-destructive' : ''}
            />
            {errors[name] && (
              <p className="text-xs text-destructive">{errors[name]?.message as string}</p>
            )}
          </div>
        ))}
      </div>

      {/* ---- Submit --------------------------------------- */}
      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? 'กำลังบันทึก...' : submitLabel}
      </Button>
    </form>
  );
}
