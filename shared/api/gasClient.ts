/**
 * GAS Client — Single source of truth for all API calls to Google Apps Script.
 * All fetch logic lives here. Features import from this file only.
 */

import type {
  Product, ProductInput, ProductUpdate,
  DashboardStats, ApiResponse, UploadResult,
} from '@/shared/types';

const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL || '';

// ---- Low-level fetch helpers --------------------------------

async function gasGet<T>(action: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(GAS_URL);
  url.searchParams.set('action', action);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res  = await fetch(url.toString(), { cache: 'no-store' });
  const json: ApiResponse<T> = await res.json();

  if (!json.success) throw new Error(json.error || 'API error');
  return json.data as T;
}

async function gasPost<T>(action: string, body: unknown): Promise<T> {
  const url = new URL(GAS_URL);
  url.searchParams.set('action', action);

  const res  = await fetch(url.toString(), {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(body),
  });
  const json: ApiResponse<T> = await res.json();

  if (!json.success) throw new Error(json.error || 'API error');
  return json.data as T;
}

// ---- Public API --------------------------------------------

/** Fetch all products */
export async function fetchProducts(): Promise<Product[]> {
  return gasGet<Product[]>('getProducts');
}

/** Fetch single product by id */
export async function fetchProduct(id: string): Promise<Product> {
  return gasGet<Product>('getProduct', { id });
}

/** Search products by text query */
export async function searchProducts(q: string): Promise<Product[]> {
  return gasGet<Product[]>('search', { q });
}

/** Search product by barcode or QR code */
export async function searchByBarcode(code: string): Promise<Product | null> {
  return gasGet<Product | null>('searchByBarcode', { code });
}

/** Fetch dashboard stats */
export async function fetchDashboard(): Promise<DashboardStats> {
  return gasGet<DashboardStats>('getDashboard');
}

/** Fetch all unique categories */
export async function fetchCategories(): Promise<string[]> {
  return gasGet<string[]>('getCategories');
}

/** Add new product */
export async function addProduct(data: ProductInput): Promise<Product> {
  return gasPost<Product>('addProduct', data);
}

/** Update existing product */
export async function updateProduct(data: ProductUpdate): Promise<{ id: string; updated: boolean }> {
  return gasPost('updateProduct', data);
}

/** Delete product by id */
export async function deleteProduct(id: string): Promise<{ id: string; deleted: boolean }> {
  return gasPost('deleteProduct', { id });
}

/**
 * Upload image to Google Drive.
 * @param file — File object from input[type=file]
 */
export async function uploadImage(file: File): Promise<UploadResult> {
  // Compress + convert to base64
  const base64 = await fileToBase64(file);
  const imageBase64 = base64.split(',')[1]; // strip data:image/...;base64,

  return gasPost<UploadResult>('uploadImage', {
    imageBase64,
    filename: file.name,
    mimeType: file.type,
  });
}

// ---- Internal helpers --------------------------------------

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
