'use client';

import { Search, X, Loader2 } from 'lucide-react';
import { cn } from '@/shared/utils/cn';

interface SearchBarProps {
  value:       string;
  onChange:    (value: string) => void;
  onClear?:    () => void;
  isLoading?:  boolean;
  placeholder?: string;
  className?:  string;
}

export function SearchBar({
  value, onChange, onClear, isLoading, placeholder = 'ค้นหาสินค้า, บาร์โค้ด...', className,
}: SearchBarProps) {
  return (
    <div className={cn('relative flex items-center', className)}>
      <div className="absolute left-3 text-muted-foreground">
        {isLoading
          ? <Loader2 className="h-4 w-4 animate-spin" />
          : <Search className="h-4 w-4" />
        }
      </div>

      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          'w-full pl-9 pr-9 py-2.5 rounded-xl border border-input bg-background text-sm',
          'focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent',
          'placeholder:text-muted-foreground transition-shadow',
        )}
      />

      {value && (
        <button
          onClick={() => { onChange(''); onClear?.(); }}
          className="absolute right-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
