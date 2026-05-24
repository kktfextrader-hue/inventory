# 🗂 Database Rules — Google Sheets Schema

## Sheet: `products`
| Column       | Type    | Description              | Example              |
|-------------|---------|--------------------------|----------------------|
| id          | string  | UUID v4                  | abc123-...           |
| barcode     | string  | EAN/UPC barcode          | 8850006100040        |
| qrcode      | string  | QR code value            | INV-2024-001         |
| name        | string  | Product name (Thai/EN)   | Colgate Total        |
| category    | string  | Category name            | ยาสีฟัน              |
| cost        | number  | Cost price (THB)         | 25.00                |
| retail_price| number  | Selling price (THB)      | 45.00                |
| wholesale_price| number| Wholesale price (THB)   | 35.00                |
| stock       | number  | Current stock qty        | 48                   |
| image_url   | string  | Google Drive public URL  | https://drive...     |
| created_at  | string  | ISO datetime             | 2024-01-15T10:30:00Z |

## Sheet: `stock_movements`
| Column      | Type    | Description              |
|-------------|---------|--------------------------|
| id          | string  | UUID                     |
| product_id  | string  | Ref to products.id       |
| type        | string  | IN / OUT / ADJUST        |
| qty         | number  | Quantity changed         |
| note        | string  | Reason/note              |
| created_at  | string  | ISO datetime             |

## Sheet: `sales`
| Column      | Type    | Description              |
|-------------|---------|--------------------------|
| id          | string  | UUID                     |
| product_id  | string  | Ref to products.id       |
| product_name| string  | Snapshot name            |
| qty         | number  | Qty sold                 |
| price       | number  | Price at sale time       |
| total       | number  | qty × price              |
| created_at  | string  | ISO datetime             |

## Sheet: `suppliers`
| Column      | Type    | Description              |
|-------------|---------|--------------------------|
| id          | string  | UUID                     |
| name        | string  | Supplier name            |
| phone       | string  | Phone number             |
| email       | string  | Email                    |
| address     | string  | Address                  |

## Sheet: `customers`
| Column      | Type    | Description              |
|-------------|---------|--------------------------|
| id          | string  | UUID                     |
| name        | string  | Customer name            |
| phone       | string  | Phone number             |
| type        | string  | retail / wholesale       |

## Indexing Strategy
- Row 1 = Headers (never delete)
- Search by barcode: loop column B (fast for <10k rows)
- Search by name: use Apps Script `filter()` with toLowerCase()
- For scale >10k rows: consider Apps Script caching with CacheService
