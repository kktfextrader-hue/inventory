'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, PlusCircle, ScanLine, Moon, Sun,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/shared/utils/cn';

const NAV_ITEMS = [
  { href: '/',          label: 'Dashboard',   icon: LayoutDashboard },
  { href: '/products',  label: 'สินค้าทั้งหมด', icon: Package },
  { href: '/products/add', label: 'เพิ่มสินค้า', icon: PlusCircle },
  { href: '/scan',      label: 'สแกนสินค้า',  icon: ScanLine },
];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 bg-card border-r border-border z-30">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
          <Package className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="font-bold text-base leading-tight">InventoryAI</p>
          <p className="text-xs text-muted-foreground">ระบบจัดการสินค้า</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors',
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Dark mode toggle */}
      <div className="px-3 py-4 border-t border-border">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          {theme === 'dark'
            ? <Sun className="h-5 w-5" />
            : <Moon className="h-5 w-5" />}
          {theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด'}
        </button>
      </div>
    </aside>
  );
}
