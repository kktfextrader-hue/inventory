import type { Metadata } from 'next';
import { Providers } from '@/components/layout/Providers';
import { MobileNavbar } from '@/components/layout/MobileNavbar';
import { Sidebar } from '@/components/layout/Sidebar';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title:       'InventoryAI — ระบบจัดการสินค้า',
  description: 'ระบบจัดการสินค้าอัจฉริยะด้วย AI, Barcode Scanner และ OCR',
  viewport:    'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor:  '#16a34a',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          <div className="flex min-h-screen bg-background">
            {/* Sidebar — desktop only */}
            <Sidebar />

            {/* Main content */}
            <main className="flex-1 flex flex-col min-h-screen md:ml-64">
              <div className="flex-1 pb-20 md:pb-0">
                {children}
              </div>
            </main>
          </div>

          {/* Bottom nav — mobile only */}
          <MobileNavbar />

          {/* Toast notifications */}
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: { borderRadius: '12px', fontSize: '14px' },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
