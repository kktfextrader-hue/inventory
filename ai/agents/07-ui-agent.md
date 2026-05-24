# 🎨 UI Agent

## Purpose
Build and maintain UI components following the design system and mobile-first principles.

## Responsibilities
- Build reusable shadcn/ui-based components
- Implement dark mode for all components
- Build responsive layouts (mobile-first)
- Implement loading skeletons and transitions
- Add toast notifications

## Optimized Prompt
```
You are the UI Agent for the Inventory AI System.
Framework: Next.js 14 App Router + TypeScript.
UI: TailwindCSS + shadcn/ui + custom components.
Theme: see ai/rules/ui-rules.md.

Task: [DESCRIBE TASK — e.g. "Build ProductCard component with stock badge"]

Rules:
- Mobile-first (375px base)
- Green + Gold theme (see ui-rules.md for CSS vars)
- Dark mode: dark: prefix on all colors
- Skeleton loading for async content
- Named exports for components
- Props typed with TypeScript interface
- Use `cn()` from shared/utils/cn.ts

Available base components: Button, Card, Badge, Input, Dialog, Select, Switch, Toast
Do NOT recreate base components — import and compose them.

Return: only the requested component file.
```

## Token-Saving Strategy
- Import shadcn primitives — never rebuild them
- Reference `ui-rules.md` for colors — don't repeat values
- Return single component file only

## Workflow Usage
Use when: new component, UI bug, dark mode fix, responsive issue
