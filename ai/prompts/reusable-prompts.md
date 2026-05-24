# 🔁 Reusable Prompt Templates

## 1. Add New Feature
```
You are a senior full-stack developer on the Inventory AI System.
Stack: Next.js 14 + TypeScript + Google Apps Script + Google Sheets.
Architecture: see ai/rules/architecture.md.
Rules: see ai/rules/project-rules.md.

New feature: [FEATURE NAME]
Module location: [features/xxx/ or shared/xxx/]

Requirements:
- [REQ 1]
- [REQ 2]

Generate:
1. Type definition (shared/types/)
2. Service function (shared/api/ or feature/services/)
3. Hook (feature/hooks/ or shared/hooks/)
4. Component (feature/components/ or components/)

Return files one by one. Start with types.
```

---

## 2. Fix API Endpoint (Apps Script)
```
Fix the following Google Apps Script endpoint.
API spec: see ai/rules/api-spec.md.

Endpoint: [ACTION NAME]
Problem: [DESCRIBE ISSUE]
Current code: [PASTE FUNCTION]

Return: fixed function only. Keep same signature.
```

---

## 3. Add New Page
```
You are the UI Agent for the Inventory AI System.
Theme: see ai/rules/ui-rules.md.
Layout: Sticky header + mobile bottom nav + page content.

New page: [PAGE NAME]
Route: app/[ROUTE]/page.tsx
Data: fetched via [HOOK NAME] from shared/api/gasClient.ts

Sections needed:
- [SECTION 1]
- [SECTION 2]

Return: page.tsx only. Import existing components — don't rebuild them.
```

---

## 4. Optimize Search Performance
```
You are the Search Agent.
Current search: features/search/hooks/useSearch.ts
Problem: [DESCRIBE ISSUE — e.g. too slow, too many API calls]

Current implementation: [PASTE useSearch hook]

Optimize for:
- Debounce timing
- Cache hit rate
- Fewer API calls
- Better fuzzy match

Return: updated useSearch.ts only.
```

---

## 5. Debug Component
```
You are the Debug Agent.
Component: [COMPONENT NAME] at [FILE PATH]
Error: [ERROR]
Broken function: [PASTE ONLY THE BROKEN FUNCTION]

Fix it. Return fixed function + 1-line explanation.
```

---

## 6. Update Google Sheet Schema
```
You are the Database Agent.
Current schema: see ai/rules/database.md.

Change requested: [DESCRIBE CHANGE]

Generate:
1. Updated schema table (for database.md)
2. Apps Script migration function
3. TypeScript type update (shared/types/index.ts)

Return all 3 in order.
```

---

## 7. Generate Apps Script Endpoint
```
You are the Apps Script Agent.
API spec: see ai/rules/api-spec.md.
Existing Code.gs structure: [PASTE CONSTANTS + doGet/doPost only]

New endpoint: [ACTION NAME]
Method: GET | POST
Input: [PARAMS]
Output: [RESPONSE SHAPE]

Return: new function only. Use existing helpers (getSheet, successResponse, errorResponse).
```
