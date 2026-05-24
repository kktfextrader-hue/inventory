# 🚀 Deployment Guide — Vercel

## Prerequisites
- GitHub account
- Vercel account (free tier)
- Google Apps Script deployed (see SETUP.md)

---

## Deploy to Vercel

### Option A — Vercel CLI (Fastest)
```bash
npm i -g vercel
cd inventoryshop
vercel login
vercel --prod
```
เมื่อถามให้ตั้งค่า:
- Framework: **Next.js**
- Build command: `npm run build`
- Output directory: `.next`

### Option B — Vercel Dashboard (GUI)
1. Push code ไป GitHub
2. ไปที่ [vercel.com](https://vercel.com) → **Import Project**
3. เลือก GitHub repo → **Deploy**

---

## ตั้งค่า Environment Variables ใน Vercel

ไปที่ Vercel Dashboard → Project → **Settings → Environment Variables**:

| Key                           | Value               |
|-------------------------------|---------------------|
| NEXT_PUBLIC_GAS_URL           | [GAS Web App URL]   |
| NEXT_PUBLIC_SPREADSHEET_ID    | [Sheet ID]          |
| NEXT_PUBLIC_DRIVE_FOLDER_ID   | [Drive Folder ID]   |
| NEXT_PUBLIC_APP_NAME          | InventoryAI         |
| NEXT_PUBLIC_LOW_STOCK_THRESHOLD | 10               |

→ **Save** → **Redeploy**

---

## ตรวจสอบหลัง Deploy

- [ ] เปิด URL จาก Vercel ได้
- [ ] Dashboard โหลดข้อมูลได้
- [ ] เพิ่มสินค้าได้
- [ ] สแกน Barcode ได้
- [ ] OCR อัพโหลดรูปได้

---

## Troubleshooting

### หน้าเว็บไม่โหลดข้อมูล
→ ตรวจสอบ `NEXT_PUBLIC_GAS_URL` ใน Vercel env vars

### สแกนกล้องไม่ได้บน iOS Safari
→ ต้องเปิดเว็บผ่าน HTTPS (Vercel ทำให้อัตโนมัติ)

### OCR ช้า
→ ปกติสำหรับ Tesseract.js ครั้งแรก — ครั้งถัดไปจะโหลด model จาก cache

### CORS Error จาก GAS
→ ตรวจสอบว่า Deploy as Web App → Access = **Anyone**

### รูปไม่แสดง
→ ตรวจสอบ `next.config.js` remotePatterns + ตรวจ Drive Folder sharing
