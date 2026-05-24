# 🏗 Architecture — Inventory AI System

## Layer Diagram
```
┌─────────────────────────────────────────────────────┐
│  📱 UI Layer (app/ + components/)                   │
│  Next.js App Router pages + shadcn/ui components    │
├─────────────────────────────────────────────────────┤
│  🧩 Feature Layer (features/)                       │
│  barcode/ | ocr/ | search/ | products/              │
│  Each feature: components + hooks + services        │
├─────────────────────────────────────────────────────┤
│  🔧 Shared SDK (shared/)                            │
│  api/ | types/ | hooks/ | utils/ | search/          │
│  Single source of truth for all reusable logic      │
├─────────────────────────────────────────────────────┤
│  ☁️ Backend (Google Apps Script)                    │
│  REST API → Google Sheets + Google Drive            │
└─────────────────────────────────────────────────────┘
```

## Data Flow
```
User Action
  → Feature Hook (useProducts, useSearch, useBarcode)
    → Shared Service (gasClient.ts)
      → Google Apps Script Web App
        → Google Sheets / Google Drive
          → JSON Response
            → SWR Cache
              → UI Update
```

## Key Design Decisions
1. **SWR** for all server data — auto caching + revalidation
2. **No Redux** — SWR + React Context is sufficient
3. **App Router** — server components for layout, client for interactivity
4. **Dynamic imports** for Tesseract.js and html5-qrcode (heavy libraries)
5. **Zod** for runtime validation of API responses
6. **GAS as BFF** — backend-for-frontend pattern

## Module Isolation
- `features/barcode/` — never imports from `features/ocr/`
- `features/ocr/` — never imports from `features/barcode/`
- Both import from `shared/` only
- Pages import from `features/` and `components/`

## Caching Strategy
- SWR: stale-while-revalidate for product list (5 min)
- localStorage: barcode scan history (last 10 scans)
- In-memory: autocomplete results (session only)
