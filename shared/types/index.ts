// ============================================================
// Shared Types — Inventory AI System
// ============================================================

// ---- Product -----------------------------------------------
export interface Product {
  id: string;
  barcode: string;
  qrcode: string;
  name: string;
  category: string;
  cost: number;
  retail_price: number;
  wholesale_price: number;
  stock: number;
  image_url: string;
  created_at: string;
}

export type ProductInput = Omit<Product, 'id' | 'created_at'>;
export type ProductUpdate = Partial<ProductInput> & { id: string };

// ---- Dashboard ---------------------------------------------
export interface DashboardStats {
  total_products: number;
  total_stock: number;
  low_stock_count: number;
  out_of_stock: number;
  categories: number;
  low_stock_items: Product[];
  latest_products: Product[];
}

// ---- Stock -------------------------------------------------
export interface StockMovement {
  id: string;
  product_id: string;
  type: 'IN' | 'OUT' | 'ADJUST';
  qty: number;
  note: string;
  created_at: string;
}

// ---- Sales -------------------------------------------------
export interface Sale {
  id: string;
  product_id: string;
  product_name: string;
  qty: number;
  price: number;
  total: number;
  created_at: string;
}

// ---- API ---------------------------------------------------
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
  count?: number;
}

// ---- Search ------------------------------------------------
export interface SearchResult {
  products: Product[];
  query: string;
  count: number;
  source: 'barcode' | 'name' | 'ocr' | 'autocomplete';
}

// ---- Scanner -----------------------------------------------
export interface ScanResult {
  code: string;
  format: string;
  product: Product | null;
  timestamp: number;
}

// ---- OCR ---------------------------------------------------
export interface OcrResult {
  rawText: string;
  keywords: string[];
  confidence: number;
  products: Product[];
}

// ---- Image Upload ------------------------------------------
export interface UploadResult {
  url: string;
  fileId: string;
}

// ---- Form --------------------------------------------------
export interface ProductFormValues {
  barcode: string;
  qrcode: string;
  name: string;
  category: string;
  cost: string;
  retail_price: string;
  wholesale_price: string;
  stock: string;
  image_url: string;
}

// ---- UI Helpers --------------------------------------------
export type StockStatus = 'ok' | 'low' | 'critical' | 'out';

export function getStockStatus(stock: number): StockStatus {
  if (stock <= 0)  return 'out';
  if (stock <= 3)  return 'critical';
  if (stock <= 10) return 'low';
  return 'ok';
}
