/**
 * Next.js API Route — Proxy สำหรับ Google Apps Script
 *
 * ใช้เมื่อ: CORS บน browser block การเรียก GAS โดยตรง
 * Route: /api/products?action=...
 *
 * ทุก request ถูก proxy ไปที่ NEXT_PUBLIC_GAS_URL
 * แล้ว return JSON กลับมา
 */

import { type NextRequest, NextResponse } from 'next/server';

const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL;

// ---- GET /api/products?action=...&param=... ---------------
export async function GET(request: NextRequest) {
  if (!GAS_URL) {
    return NextResponse.json({ success: false, error: 'GAS_URL not configured' }, { status: 500 });
  }

  // Forward all query params to GAS
  const { searchParams } = request.nextUrl;
  const gasUrl = new URL(GAS_URL);
  searchParams.forEach((value, key) => gasUrl.searchParams.set(key, value));

  try {
    const res  = await fetch(gasUrl.toString(), { cache: 'no-store' });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { success: false, error: 'GAS request failed: ' + (err as Error).message },
      { status: 502 },
    );
  }
}

// ---- POST /api/products?action=... ------------------------
export async function POST(request: NextRequest) {
  if (!GAS_URL) {
    return NextResponse.json({ success: false, error: 'GAS_URL not configured' }, { status: 500 });
  }

  const { searchParams } = request.nextUrl;
  const gasUrl = new URL(GAS_URL);
  searchParams.forEach((value, key) => gasUrl.searchParams.set(key, value));

  try {
    const body = await request.json();
    const res  = await fetch(gasUrl.toString(), {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { success: false, error: 'GAS request failed: ' + (err as Error).message },
      { status: 502 },
    );
  }
}

// ---- OPTIONS (preflight CORS) -----------------------------
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
