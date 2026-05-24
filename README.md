# 🏪 InventoryAI System v2.0

ระบบจัดการสินค้าอัจฉริยะแบบ Full Stack สำหรับร้านค้าปลีก

## ✨ Features

| Feature | Technology |
|---------|-----------|
| 📷 Barcode / QR Scan | html5-qrcode |
| 🧠 OCR จากรูปสินค้า | Tesseract.js |
| 🔍 Auto-Complete Search | Debounced + Fuzzy |
| 📦 Product CRUD | Google Apps Script |
| ☁️ Image Storage | Google Drive |
| 📊 Dashboard | Real-time stats |
| 🌙 Dark Mode | next-themes |
| 📱 Mobile-First | TailwindCSS |

## 🛠 Tech Stack

- **Frontend**: Next.js 14 App Router + TypeScript + TailwindCSS
- **Backend**: Google Apps Script REST API
- **Database**: Google Sheets
- **Storage**: Google Drive
- **Hosting**: Vercel (free tier)

## 🚀 Quick Start

```bash
npm install
cp .env.example .env.local
# แก้ .env.local ใส่ค่าจาก Google
npm run dev
```

## 📁 Project Structure

```
inventoryshop/
├── ai/                    # 🧠 AI Workspace
│   ├── agents/            # 8 Modular AI agents
│   ├── prompts/           # Reusable prompts
│   ├── rules/             # Architecture + business rules
│   └── workflows/         # Development workflows
├── app/                   # Next.js App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── products/          # Product list + detail
│   │   ├── add/           # Add product form
│   │   └── [id]/          # Product detail
│   └── scan/              # Barcode + OCR scan
├── components/            # Shared UI components
│   ├── layout/            # Sidebar, MobileNavbar, Providers
│   ├── product/           # ProductCard
│   └── dashboard/         # DashboardCard
├── features/              # Feature modules
│   ├── barcode/           # BarcodeScanner + useBarcode
│   ├── ocr/               # OCRUploader + useOcr
│   ├── search/            # SearchBar + useSearch
│   └── products/          # Product feature hooks
├── shared/                # Shared SDK
│   ├── api/               # gasClient.ts (all API calls)
│   ├── hooks/             # useProducts, useDashboard
│   ├── search/            # searchService.ts
│   ├── types/             # TypeScript types
│   └── utils/             # cn, format, debounce
├── backend/
│   └── google-apps-script/ # Code.gs (REST API)
└── docs/                  # SETUP.md, DEPLOYMENT.md
```

## 📖 Documentation

- [Setup Guide](docs/SETUP.md) — Google Sheet + Drive + GAS setup
- [Deployment Guide](docs/DEPLOYMENT.md) — Deploy to Vercel
- [Architecture](ai/rules/architecture.md)
- [API Spec](ai/rules/api-spec.md)
- [AI Agents](ai/agents/) — 8 modular AI agents
- [Reusable Prompts](ai/prompts/reusable-prompts.md)

## 🤖 AI Development Workflow

```
Phase 1: Architecture → Database → Backend → SDK
Phase 2: Search → Barcode → OCR → Dashboard
Phase 3: Optimization → Deploy
```

See `ai/workflows/development-workflow.md` for full guide.

## 📊 Google Sheet Schema

5 sheets: `products`, `stock_movements`, `sales`, `suppliers`, `customers`

See `ai/rules/database.md` for full schema.

## 🔑 Environment Variables

```env
NEXT_PUBLIC_GAS_URL=            # Google Apps Script Web App URL
NEXT_PUBLIC_SPREADSHEET_ID=     # Google Sheet ID
NEXT_PUBLIC_DRIVE_FOLDER_ID=    # Google Drive Folder ID
```

---

Built with ❤️ using Next.js + Google Workspace + AI
