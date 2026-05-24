# 🏪 Business Rules — Inventory AI System

## Product Pricing
- Every product has 3 prices: `cost`, `retail_price`, `wholesale_price`
- Margin = retail_price - cost
- Wholesale applies when buying qty >= wholesale_min_qty (default: 6)
- Never sell below cost price (validation rule)

## Stock Management
- Stock = current quantity in store
- Low stock threshold: configurable via env `NEXT_PUBLIC_LOW_STOCK_THRESHOLD` (default: 10)
- Out of stock: stock <= 0
- Critical: stock <= 3

## Product Identification
- Products can be found by: barcode, qrcode, name, category
- Barcode and QR code must be unique per product
- If barcode not found → show "Add Product" flow pre-filled with barcode

## Image Rules
- Max image size: 2MB before upload
- Compress to max 800×800px before uploading to Drive
- All images must be publicly accessible
- Fallback image if URL is broken: /icons/no-image.svg

## Search Rules
- Minimum 2 characters to trigger search
- Debounce: 300ms
- Max results: 20 per query
- Search priority: exact barcode match > exact name match > fuzzy name match

## Dashboard Rules
- Refresh every 5 minutes (SWR revalidation)
- Low stock list: top 10 products sorted by stock ASC
- Latest products: top 8 sorted by created_at DESC
- Stats: total products, total stock, low stock count, categories count
