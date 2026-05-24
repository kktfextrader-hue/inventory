'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { addProduct, uploadImage } from '@/shared/api/gasClient';
import { ProductForm, type ProductFormValues } from '@/components/product/ProductForm';

export default function AddProductPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values: ProductFormValues, imageFile: File | null) => {
    setIsSubmitting(true);
    try {
      let image_url = '';

      // 1. Upload image to Google Drive first
      if (imageFile) {
        const upload = await uploadImage(imageFile);
        image_url    = upload.url;
      }

      // 2. Save product to Google Sheet
      await addProduct({ ...values, image_url });

      toast.success('เพิ่มสินค้าสำเร็จ! 🎉');
      router.push('/products');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'เพิ่มสินค้าไม่สำเร็จ กรุณาลองใหม่');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/products"
          className="p-2 rounded-xl hover:bg-muted transition-colors"
          aria-label="กลับ"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">เพิ่มสินค้าใหม่</h1>
          <p className="text-sm text-muted-foreground mt-0.5">กรอกข้อมูลสินค้าและรูปภาพ</p>
        </div>
      </div>

      {/* Shared ProductForm — same as Edit page */}
      <ProductForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="เพิ่มสินค้า"
      />
    </div>
  );
}
