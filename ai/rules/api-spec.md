# ⚡ API Specification — Google Apps Script REST

## Base URL
```
NEXT_PUBLIC_GAS_URL (set in .env.local)
```

## Standard Response Format
```json
{ "success": true, "data": {...} }
{ "success": false, "error": "Error message" }
```

## Endpoints

### GET /products
Returns all products.
Query: `?action=getProducts`
Response: `{ success: true, data: Product[] }`

### GET /product
Returns single product by id.
Query: `?action=getProduct&id=UUID`
Response: `{ success: true, data: Product }`

### GET /search
Search products by query string.
Query: `?action=search&q=colgate`
Response: `{ success: true, data: Product[], count: number }`

### GET /searchByBarcode
Search by barcode or QR.
Query: `?action=searchByBarcode&code=8850006100040`
Response: `{ success: true, data: Product | null }`

### GET /dashboard
Returns dashboard stats.
Query: `?action=getDashboard`
Response: `{ success: true, data: DashboardStats }`

### POST /add-product
Body: `ProductInput` (JSON)
Response: `{ success: true, data: Product }`

### POST /update-product
Body: `{ id: string, ...fields }`
Response: `{ success: true, data: Product }`

### POST /delete-product
Body: `{ id: string }`
Response: `{ success: true }`

### POST /upload-image
Body: `{ imageBase64: string, filename: string, mimeType: string }`
Response: `{ success: true, data: { url: string, fileId: string } }`

## Error Codes
- `PRODUCT_NOT_FOUND` — product id doesn't exist
- `BARCODE_EXISTS` — barcode already in use
- `INVALID_PAYLOAD` — missing required fields
- `UPLOAD_FAILED` — Google Drive upload error
- `SHEET_ERROR` — Google Sheet read/write error
