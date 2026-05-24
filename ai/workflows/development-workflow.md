# 🔄 Development Workflow

## Phase 1 — Foundation (Do First)
```
Step 1: Architecture review       → Architect Agent
Step 2: Google Sheet schema       → Database Agent
Step 3: Apps Script backend       → Apps Script Agent
Step 4: Shared types + gasClient  → (use prompts/reusable-prompts.md #1)
Step 5: Test API with curl/Postman
```

## Phase 2 — Core Features
```
Step 6:  Product CRUD (add/edit/delete)  → Apps Script Agent + UI Agent
Step 7:  Product List + Search           → Search Agent + UI Agent
Step 8:  Barcode Scanner                 → Barcode Agent
Step 9:  OCR Upload                      → OCR Agent
Step 10: Dashboard                       → UI Agent
```

## Phase 3 — Polish + Deploy
```
Step 11: Dark mode fixes           → UI Agent
Step 12: Performance optimization  → Search Agent
Step 13: Deploy to Vercel          → follow docs/DEPLOYMENT.md
Step 14: Set GAS URL in .env       → follow docs/SETUP.md
Step 15: End-to-end test           → Debug Agent
```

## Module-by-Module Debug Workflow
```
Bug found → Debug Agent (file + broken function only)
  ↓
Fix returned → apply to file
  ↓
Still broken → paste error to Debug Agent with fix attempt
  ↓
Architectural issue → escalate to Architect Agent
```

## Adding New Feature (Token-Efficient)
```
1. Check if feature already exists in features/ or shared/
2. If yes → extend existing hook/service
3. If no → use prompt #1 from reusable-prompts.md
4. Generate types first → then service → then hook → then UI
5. Test one layer at a time
```

## Token Budget Guide
| Task                      | Agent          | Expected Tokens |
|--------------------------|----------------|-----------------|
| New endpoint             | Apps Script    | ~800            |
| New component            | UI             | ~600            |
| Debug function           | Debug          | ~400            |
| New page                 | UI             | ~1000           |
| Schema change            | Database       | ~500            |
| Search optimization      | Search         | ~600            |
| OCR improvement          | OCR            | ~700            |
