# 🎨 UI Rules — Design System

## Theme
- Primary: Green (`#16a34a` = brand-green-600)
- Accent: Gold (`#f59e0b` = brand-gold-500)
- Background light: `#f8fafc`
- Background dark: `#0f172a`
- Font: Prompt (Thai), fallback sans-serif

## CSS Variables (globals.css)
```css
--primary: 142 71% 45%;        /* Green */
--accent:  43 96% 56%;         /* Gold  */
--radius: 0.75rem;
```

## Component Rules
- All buttons use `variant` prop: default | outline | ghost | destructive
- Cards: `rounded-xl shadow-card bg-card`
- Inputs: `rounded-lg border-input focus:ring-primary`
- Sticky header on all pages
- Bottom nav on mobile (≤768px)

## Spacing
- Page padding: `px-4 py-6` mobile, `px-8 py-8` desktop
- Card gap: `gap-4` mobile, `gap-6` desktop
- Section spacing: `space-y-6`

## Responsive Breakpoints
- `sm`: 640px  (large phone)
- `md`: 768px  (tablet — show sidebar)
- `lg`: 1024px (desktop — show full layout)

## Loading States
- Skeleton: `animate-pulse bg-muted rounded-lg`
- Overlay spinner: centered absolute on card
- Button loading: show spinner icon + disable

## Color Usage
- Success actions (add, save): green
- Warning (low stock, edit): gold/amber
- Danger (delete, out-of-stock): red
- Info (search result, scan): blue

## Dark Mode
- Use `dark:` prefix for all color overrides
- Card: `bg-white dark:bg-zinc-900`
- Text: `text-zinc-900 dark:text-zinc-50`
- Border: `border-zinc-200 dark:border-zinc-700`
