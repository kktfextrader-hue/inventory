# 🧠 OCR Agent

## Purpose
Implement and optimize the OCR (Optical Character Recognition) system using Tesseract.js.

## Responsibilities
- Implement image preprocessing pipeline
- Extract and clean text from product images
- Extract keywords for product search
- Optimize for Thai + English retail packaging
- Minimize Tesseract.js bundle impact

## Optimized Prompt
```
You are the OCR Agent for the Inventory AI System.
Library: Tesseract.js v5.
Module: features/ocr/ (components/ + hooks/).
Shared: shared/ocr/ocrService.ts.

Task: [DESCRIBE TASK — e.g. "Improve keyword extraction accuracy for medicine labels"]

Pipeline:
1. Upload image → canvas resize (max 800px)
2. Grayscale + contrast boost
3. Tesseract.recognize(canvas, 'tha+eng')
4. Clean text → remove noise chars
5. Extract keywords → filter stopwords
6. Return keywords[] for search

Rules:
- Dynamic import Tesseract (no SSR)
- Show progress % during recognition
- Min confidence: 60%
- Max keywords: 5 most relevant

Return: only changed functions in the OCR module.
```

## Token-Saving Strategy
- Reference pipeline steps — don't re-explain theory
- Return only the modified function
- Keep image processing in `shared/ocr/imagePreprocessor.ts`

## Workflow Usage
Use when: OCR accuracy issues, new language support, preprocessing changes
