'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import useSWR from 'swr';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { fetchProduct, updateProduct, uploadImage } from '@/shared/api/gasClient';
import { ProductForm, type ProductFormValues } from '@/components/product/ProductForm';
import { Skeleton } from '@/components/ui/skeleton';

export default function EditProductPage() {
  const { id }  = useParams<{ id: string }>();
  const router  = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: product, isLoading, error } = useSWR(
    id ? `product-${id}` : null,
    () => fetchProduct(id),
  );

  const handleSubmit = async (values: ProductFormValues, imageFile: File | null) => {
    setIsSubmitting(true);
    try {
      let image_url = product?.image_url ?? '';

      // Upload new image if selected
      if (imageFile) {
        const upload = await uploadImage(imageFile);
        image_url    = upload.url;
      }

      await updateProduct({ id, ...values, image_url });
      toast.success('แก้ไขสินค้าสำเร็จ!');
      router.push(`/products/${id}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'แก้ไขสินค้าไม่สำเร็จ');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---- Loading skeleton -----------------------------------
  if (isLoading) {
    return (
      <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto space-y-5">
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-xl" />
          <Skeleton className="h-7 w-40" />
        </div>
        <Skeleton className="h-52 w-full rounded-2xl" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-1.5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
        ))}
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto text-center py-20">
        <p className="text-muted-foreground">ไม่พบสินค้า</p>
        <Link href="/products" className="text-primary text-sm hover:underline mt-2 block">
          กลับไปหน้าสินค้า
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 md:px-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href={`/products/${id}`}
          className="p-2 rounded-xl hover:bg-muted transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold">แก้ไขสินค้า</h1>
          <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{product.name}</p>
        </div>
      </div>

      <ProductForm
        initialValues={product}
        initialImageUrl={product.image_url}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="บันทึกการแก้ไข"
      />
    </div>
  );
}
