# ⚡ Quick Start — InventoryAI System

> ติดตั้งและรันระบบภายใน 10 นาที

---

## ขั้นตอนที่ 1 — Google Sheet (2 นาที)

1. เปิด [Google Sheets](https://sheets.google.com) → สร้าง Spreadsheet ใหม่
2. ตั้งชื่อ: **InventoryAI Database**
3. Copy **Spreadsheet ID** จาก URL:
   ```
   https://docs.google.com/spreadsheets/d/ >>>SPREADSHEET_ID<<< /edit
   ```

---

## ขั้นตอนที่ 2 — Google Drive Folder (1 นาที)

1. เปิด [Google Drive](https://drive.google.com) → New Folder
2. ตั้งชื่อ: **product-images**
3. Copy **Folder ID** จาก URL:
   ```
   https://drive.google.com/drive/folders/ >>>FOLDER_ID<<<
   ```

---

## ขั้นตอนที่ 3 — Google Apps Script (4 นาที)

1. เปิด [Apps Script](https://script.google.com) → New Project
2. ตั้งชื่อ: **InventoryAI API**
3. Copy code จาก `backend/google-apps-script/Code.gs` ทั้งหมด → วางแทน `Code.gs` เดิม
4. แก้บรรทัดที่ 18–19:
   ```js
   const SPREADSHEET_ID = 'วางSpreadsheetIDที่นี่';
   const FOLDER_ID      = 'วางFolderIDที่นี่';
   ```
5. กด **Save** (Ctrl+S)
6. เลือก function `initializeSheets` → กด **Run** → อนุญาต permissions
7. **Deploy → New deployment**:
   - Type: **Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - → **Deploy** → Copy **Web App URL**

---

## ขั้นตอนที่ 4 — .env.local (1 นาที)

เปิดไฟล์ `.env.local` แก้ 3 บรรทัด:

```env
NEXT_PUBLIC_GAS_URL=https://script.google.com/macros/s/YOUR_ID/exec
NEXT_PUBLIC_SPREADSHEET_ID=YOUR_SPREADSHEET_ID
NEXT_PUBLIC_DRIVE_FOLDER_ID=YOUR_FOLDER_ID
```

---

## ขั้นตอนที่ 5 — Run (2 นาที)

```bash
# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev
```

เปิด **http://localhost:3000** → redirect ไป Dashboard อัตโนมัติ 🎉

---

## ขั้นตอนที่ 6 — Deploy to Vercel (optional)

```bash
npm i -g vercel
vercel login
vercel --prod
```

จากนั้นไปตั้งค่า Environment Variables ใน Vercel Dashboard (ดู `docs/DEPLOYMENT.md`)

---

## 🛠 คำสั่งที่ใช้บ่อย

```bash
npm run dev        # รัน development server (port 3000)
npm run build      # build production
npm run type-check # ตรวจ TypeScript errors
npm run lint       # ตรวจ ESLint
```

---

## ❓ ปัญหาที่พบบ่อย

| ปัญหา | วิธีแก้ |
|-------|---------|
| หน้าเว็บขึ้น "GAS_URL not configured" | แก้ `.env.local` ใส่ URL จาก Apps Script |
| ข้อมูลไม่โหลด | ตรวจ GAS Deploy → Access = **Anyone** |
| กล้องสแกนไม่ได้ | ต้องใช้ HTTPS (ใช้ Vercel) หรือ localhost |
| รูปสินค้าไม่แสดง | ตรวจ Drive Folder ตั้งเป็น **Anyone with link** |
| OCR ช้า | ปกติ — Tesseract.js โหลด model ครั้งแรก ~5 วิ |

---

## 📁 ไฟล์สำคัญ

| ไฟล์ | หน้าที่ |
|------|---------|
| `backend/google-apps-script/Code.gs` | Backend REST API |
| `shared/api/gasClient.ts` | API client รวมศูนย์ |
| `shared/types/index.ts` | TypeScript types ทั้งหมด |
| `.env.local` | ค่า environment variables |
| `ai/agents/` | AI development agents (8 ตัว) |
| `ai/prompts/reusable-prompts.md` | Prompt templates |
