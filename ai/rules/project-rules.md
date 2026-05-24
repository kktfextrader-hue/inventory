# 📌 Project Rules — Inventory AI System

## Architecture Rules
- Clean Architecture: UI → Features → Shared → Backend
- No business logic inside React components — use hooks/services
- All API calls go through `shared/api/gasClient.ts`
- TypeScript strict mode — no `any` types
- Mobile-first always — test on 375px viewport first

## Token Optimization Rules
1. Never regenerate the whole app — only the requested module
2. Generate only what is asked — nothing extra
3. Reuse shared services: `gasClient`, `useProducts`, `useSearch`
4. Reuse UI components: `ProductCard`, `SearchBar`, `Button`, `Modal`
5. No duplicated logic — extract to `shared/utils/`
6. Prompts must be modular — one task per prompt
7. Isolate debug scope — debug one file at a time
8. Separate UI from business logic always
9. Use SWR for data fetching + caching (no manual fetch loops)
10. Compress context: reference filenames not full file contents

## Code Style Rules
- Async/await everywhere — no `.then()` chains
- Named exports for components
- Default exports for pages only
- `cn()` utility for conditional classNames
- Zod schemas for form validation
- Error boundaries on page level
- Loading skeletons — not spinners alone

## File Naming
- Components: PascalCase.tsx
- Hooks: useCamelCase.ts
- Services: camelCase.ts
- Types: camelCase.types.ts or index.ts in types/
- Pages: page.tsx (Next.js App Router convention)

## Forbidden
- No `useEffect` for data fetching — use SWR
- No inline styles — TailwindCSS only
- No `console.log` in production code
- No hardcoded URLs — use env vars
- No monolithic files over 300 lines — split into modules
