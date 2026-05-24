# ⚙️ Setup Guide — InventoryAI System

## ขั้นตอนทั้งหมด (ทำตามลำดับ)

---

## Step 1 — สร้าง Google Sheet

1. ไปที่ [Google Sheets](https://sheets.google.com) → สร้าง Spreadsheet ใหม่
2. ตั้งชื่อ: `InventoryAI Database`
3. Copy **Spreadsheet ID** จาก URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```
4. Sheets จะถูกสร้างอัตโนมัติเมื่อ run `initializeSheets()` ใน Apps Script

---

## Step 2 — สร้าง Google Drive Folder

1. ไปที่ [Google Drive](https://drive.google.com)
2. สร้าง Folder ใหม่ชื่อ: `product-images`
3. คลิกขวา Folder → **Get link** → Copy
4. Copy **Folder ID** จาก URL:
   ```
   https://drive.google.com/drive/folders/[FOLDER_ID]
   ```
5. ตรวจสอบว่า Folder sharing = **Anyone with the link**

---

## Step 3 — Deploy Google Apps Script

1. ไปที่ [Google Apps Script](https://script.google.com) → **New Project**
2. ตั้งชื่อ: `InventoryAI API`
3. Copy code จาก `backend/google-apps-script/Code.gs`
4. แก้ค่า constants:
   ```javascript
   const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';  // จาก Step 1
   const FOLDER_ID      = 'YOUR_DRIVE_FOLDER_ID';  // จาก Step 2
   ```
5. **Run `initializeSheets`** ครั้งแรก (สร้าง headers ใน Sheet):
   - เลือก function `initializeSheets` → กดปุ่ม Run
   - อนุญาต permissions ที่ขอ
6. **Deploy as Web App**:
   - Deploy → **New deployment**
   - Type: **Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - → **Deploy** → Copy **Web App URL**

---

## Step 4 — ตั้งค่า .env.local

เปิดไฟล์ `.env.local` แล้วแก้ค่า:

```env
NEXT_PUBLIC_GAS_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
NEXT_PUBLIC_SPREADSHEET_ID=YOUR_SPREADSHEET_ID
NEXT_PUBLIC_DRIVE_FOLDER_ID=YOUR_FOLDER_ID
```

---

## Step 5 — Install & Run

```bash
cd inventoryshop
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000)

---

## Step 6 — ทดสอบ API

ทดสอบด้วย browser URL:
```
[GAS_URL]?action=getProducts
[GAS_URL]?action=getDashboard
[GAS_URL]?action=search&q=colgate
[GAS_URL]?action=searchByBarcode&code=8850006100040
```
