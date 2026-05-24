'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, PlusCircle, ScanLine } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

const NAV_ITEMS = [
  { href: '/',             label: 'หน้าหลัก', icon: LayoutDashboard },
  { href: '/products',     label: 'สินค้า',   icon: Package },
  { href: '/products/add', label: 'เพิ่ม',    icon: PlusCircle },
  { href: '/scan',         label: 'สแกน',     icon: ScanLine },
];

export function MobileNavbar() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border">
      <div className="flex items-center justify-around px-2 py-2 safe-area-inset-bottom">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-colors',
                active
                  ? 'text-primary'
                  : 'text-muted-foreground',
              )}
            >
              <Icon className={cn('h-5 w-5', active && 'scale-110 transition-transform')} />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
