/**
 * InventoryAI System — Google Apps Script REST API
 * Version: 2.0.0
 *
 * Deploy as: Web App → Execute as: Me → Access: Anyone
 *
 * SETUP:
 * 1. Replace SPREADSHEET_ID with your Google Sheet ID
 * 2. Replace FOLDER_ID with your Google Drive folder ID
 * 3. Deploy > New Deployment > Web App
 * 4. Copy URL → paste in .env.local as NEXT_PUBLIC_GAS_URL
 */

// ============================================================
// CONSTANTS — Change these before deploying
// ============================================================
const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
const FOLDER_ID      = 'YOUR_DRIVE_FOLDER_ID';

// Sheet names
const SHEETS = {
  PRODUCTS:         'products',
  STOCK_MOVEMENTS:  'stock_movements',
  SALES:            'sales',
  SUPPLIERS:        'suppliers',
  CUSTOMERS:        'customers',
};

// Product column indices (0-based)
const COL = {
  ID:              0,
  BARCODE:         1,
  QRCODE:          2,
  NAME:            3,
  CATEGORY:        4,
  COST:            5,
  RETAIL_PRICE:    6,
  WHOLESALE_PRICE: 7,
  STOCK:           8,
  IMAGE_URL:       9,
  CREATED_AT:      10,
};

// ============================================================
// CORS HEADERS — Required for web app access
// ============================================================
function setCorsHeaders(output) {
  return output
    .setHeader('Access-Control-Allow-Origin', '*')
    .setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    .setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ============================================================
// RESPONSE HELPERS
// ============================================================
function successResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, data: data }))
    .setMimeType(ContentService.MimeType.JSON);
}

function errorResponse(message, code) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: false, error: message, code: code || 'ERROR' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ============================================================
// SHEET HELPERS
// ============================================================
function getSheet(name) {
  return SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(name);
}

function generateId() {
  return Utilities.getUuid();
}

function now() {
  return new Date().toISOString();
}

/** Convert a product row array → product object */
function rowToProduct(row) {
  return {
    id:              row[COL.ID],
    barcode:         row[COL.BARCODE],
    qrcode:          row[COL.QRCODE],
    name:            row[COL.NAME],
    category:        row[COL.CATEGORY],
    cost:            Number(row[COL.COST]) || 0,
    retail_price:    Number(row[COL.RETAIL_PRICE]) || 0,
    wholesale_price: Number(row[COL.WHOLESALE_PRICE]) || 0,
    stock:           Number(row[COL.STOCK]) || 0,
    image_url:       row[COL.IMAGE_URL],
    created_at:      row[COL.CREATED_AT],
  };
}

/** Get all product data rows (skip header row 1) */
function getAllProductRows() {
  const sheet = getSheet(SHEETS.PRODUCTS);
  const data  = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  return data.slice(1).filter(row => row[COL.ID] !== '');
}

// ============================================================
// ROUTER — doGet
// ============================================================
function doGet(e) {
  try {
    const action = e.parameter.action || '';

    switch (action) {
      case 'getProducts':       return setCorsHeaders(handleGetProducts());
      case 'getProduct':        return setCorsHeaders(handleGetProduct(e.parameter));
      case 'search':            return setCorsHeaders(handleSearch(e.parameter));
      case 'searchByBarcode':   return setCorsHeaders(handleSearchByBarcode(e.parameter));
      case 'getDashboard':      return setCorsHeaders(handleGetDashboard());
      case 'getCategories':     return setCorsHeaders(handleGetCategories());
      default:
        return setCorsHeaders(errorResponse('Unknown action: ' + action, 'UNKNOWN_ACTION'));
    }
  } catch (err) {
    Logger.log('doGet error: ' + err.message);
    return errorResponse('Server error: ' + err.message, 'SERVER_ERROR');
  }
}

// ============================================================
// ROUTER — doPost
// ============================================================
function doPost(e) {
  try {
    const action  = e.parameter.action || '';
    const payload = e.postData ? JSON.parse(e.postData.contents) : {};

    switch (action) {
      case 'addProduct':     return setCorsHeaders(handleAddProduct(payload));
      case 'updateProduct':  return setCorsHeaders(handleUpdateProduct(payload));
      case 'deleteProduct':  return setCorsHeaders(handleDeleteProduct(payload));
      case 'uploadImage':    return setCorsHeaders(handleUploadImage(payload));
      default:
        return setCorsHeaders(errorResponse('Unknown action: ' + action, 'UNKNOWN_ACTION'));
    }
  } catch (err) {
    Logger.log('doPost error: ' + err.message);
    return errorResponse('Server error: ' + err.message, 'SERVER_ERROR');
  }
}

// ============================================================
// GET HANDLERS
// ============================================================

/** GET all products */
function handleGetProducts() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('all_products');
  if (cached) return successResponse(JSON.parse(cached));

  const rows     = getAllProductRows();
  const products = rows.map(rowToProduct);

  cache.put('all_products', JSON.stringify(products), 300); // 5 min cache
  return successResponse(products);
}

/** GET single product by id */
function handleGetProduct(params) {
  const id = params.id;
  if (!id) return errorResponse('Missing id', 'INVALID_PAYLOAD');

  const rows = getAllProductRows();
  const row  = rows.find(r => r[COL.ID] === id);
  if (!row)  return errorResponse('Product not found', 'PRODUCT_NOT_FOUND');

  return successResponse(rowToProduct(row));
}

/** GET search by name/barcode/qrcode/category */
function handleSearch(params) {
  const q = (params.q || '').toLowerCase().trim();
  if (!q) return successResponse([]);

  const rows    = getAllProductRows();
  const matched = rows.filter(row => {
    const name     = String(row[COL.NAME]).toLowerCase();
    const barcode  = String(row[COL.BARCODE]).toLowerCase();
    const qrcode   = String(row[COL.QRCODE]).toLowerCase();
    const category = String(row[COL.CATEGORY]).toLowerCase();
    return name.includes(q) || barcode.includes(q) || qrcode.includes(q) || category.includes(q);
  });

  const results = matched.slice(0, 20).map(rowToProduct);
  return successResponse(results);
}

/** GET search by exact barcode or QR code */
function handleSearchByBarcode(params) {
  const code = (params.code || '').trim();
  if (!code) return errorResponse('Missing code', 'INVALID_PAYLOAD');

  const rows = getAllProductRows();
  const row  = rows.find(r =>
    String(r[COL.BARCODE]) === code || String(r[COL.QRCODE]) === code
  );

  return successResponse(row ? rowToProduct(row) : null);
}

/** GET dashboard stats */
function handleGetDashboard() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('dashboard_stats');
  if (cached) return successResponse(JSON.parse(cached));

  const rows          = getAllProductRows();
  const products      = rows.map(rowToProduct);
  const totalProducts = products.length;
  const totalStock    = products.reduce((s, p) => s + p.stock, 0);
  const lowStock      = products.filter(p => p.stock > 0 && p.stock <= 10)
                                .sort((a, b) => a.stock - b.stock)
                                .slice(0, 10);
  const outOfStock    = products.filter(p => p.stock <= 0).length;
  const latest        = products
                          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
                          .slice(0, 8);
  const categories    = [...new Set(products.map(p => p.category).filter(Boolean))];

  const stats = {
    total_products: totalProducts,
    total_stock:    totalStock,
    low_stock_count: lowStock.length,
    out_of_stock:   outOfStock,
    categories:     categories.length,
    low_stock_items: lowStock,
    latest_products: latest,
  };

  cache.put('dashboard_stats', JSON.stringify(stats), 300);
  return successResponse(stats);
}

/** GET all unique categories */
function handleGetCategories() {
  const rows       = getAllProductRows();
  const categories = [...new Set(rows.map(r => r[COL.CATEGORY]).filter(Boolean))].sort();
  return successResponse(categories);
}

// ============================================================
// POST HANDLERS
// ============================================================

/** POST add new product */
function handleAddProduct(payload) {
  // Validate required fields
  if (!payload.name) return errorResponse('Missing name', 'INVALID_PAYLOAD');

  // Check barcode uniqueness
  if (payload.barcode) {
    const rows  = getAllProductRows();
    const exists = rows.find(r => String(r[COL.BARCODE]) === String(payload.barcode));
    if (exists) return errorResponse('Barcode already exists', 'BARCODE_EXISTS');
  }

  const sheet = getSheet(SHEETS.PRODUCTS);
  const id    = generateId();
  const createdAt = now();

  sheet.appendRow([
    id,
    payload.barcode         || '',
    payload.qrcode          || '',
    payload.name            || '',
    payload.category        || '',
    Number(payload.cost)           || 0,
    Number(payload.retail_price)   || 0,
    Number(payload.wholesale_price)|| 0,
    Number(payload.stock)          || 0,
    payload.image_url       || '',
    createdAt,
  ]);

  // Invalidate cache
  CacheService.getScriptCache().remove('all_products');
  CacheService.getScriptCache().remove('dashboard_stats');

  return successResponse({
    id, ...payload, created_at: createdAt,
  });
}

/** POST update product */
function handleUpdateProduct(payload) {
  if (!payload.id) return errorResponse('Missing id', 'INVALID_PAYLOAD');

  const sheet  = getSheet(SHEETS.PRODUCTS);
  const data   = sheet.getDataRange().getValues();

  // Find row index (1-based, skip header at index 0)
  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][COL.ID] === payload.id) { rowIndex = i + 1; break; }
  }
  if (rowIndex === -1) return errorResponse('Product not found', 'PRODUCT_NOT_FOUND');

  // Update only provided fields
  const row = data[rowIndex - 1];
  if (payload.barcode         !== undefined) sheet.getRange(rowIndex, COL.BARCODE         + 1).setValue(payload.barcode);
  if (payload.qrcode          !== undefined) sheet.getRange(rowIndex, COL.QRCODE          + 1).setValue(payload.qrcode);
  if (payload.name            !== undefined) sheet.getRange(rowIndex, COL.NAME            + 1).setValue(payload.name);
  if (payload.category        !== undefined) sheet.getRange(rowIndex, COL.CATEGORY        + 1).setValue(payload.category);
  if (payload.cost            !== undefined) sheet.getRange(rowIndex, COL.COST            + 1).setValue(Number(payload.cost));
  if (payload.retail_price    !== undefined) sheet.getRange(rowIndex, COL.RETAIL_PRICE    + 1).setValue(Number(payload.retail_price));
  if (payload.wholesale_price !== undefined) sheet.getRange(rowIndex, COL.WHOLESALE_PRICE + 1).setValue(Number(payload.wholesale_price));
  if (payload.stock           !== undefined) sheet.getRange(rowIndex, COL.STOCK           + 1).setValue(Number(payload.stock));
  if (payload.image_url       !== undefined) sheet.getRange(rowIndex, COL.IMAGE_URL       + 1).setValue(payload.image_url);

  // Invalidate caches
  CacheService.getScriptCache().remove('all_products');
  CacheService.getScriptCache().remove('dashboard_stats');

  return successResponse({ id: payload.id, updated: true });
}

/** POST delete product */
function handleDeleteProduct(payload) {
  if (!payload.id) return errorResponse('Missing id', 'INVALID_PAYLOAD');

  const sheet = getSheet(SHEETS.PRODUCTS);
  const data  = sheet.getDataRange().getValues();

  let rowIndex = -1;
  for (let i = 1; i < data.length; i++) {
    if (data[i][COL.ID] === payload.id) { rowIndex = i + 1; break; }
  }
  if (rowIndex === -1) return errorResponse('Product not found', 'PRODUCT_NOT_FOUND');

  sheet.deleteRow(rowIndex);

  CacheService.getScriptCache().remove('all_products');
  CacheService.getScriptCache().remove('dashboard_stats');

  return successResponse({ id: payload.id, deleted: true });
}

/** POST upload image to Google Drive → return public URL */
function handleUploadImage(payload) {
  if (!payload.imageBase64 || !payload.filename) {
    return errorResponse('Missing imageBase64 or filename', 'INVALID_PAYLOAD');
  }

  try {
    const folder   = DriveApp.getFolderById(FOLDER_ID);
    const mimeType = payload.mimeType || 'image/jpeg';

    // Decode base64 → Blob
    const blob = Utilities.newBlob(
      Utilities.base64Decode(payload.imageBase64),
      mimeType,
      payload.filename
    );

    // Upload to Drive
    const file = folder.createFile(blob);

    // Make publicly accessible
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    const fileId = file.getId();
    // Direct image URL (works for <img src>)
    const url    = 'https://lh3.googleusercontent.com/d/' + fileId;

    return successResponse({ url: url, fileId: fileId });
  } catch (err) {
    Logger.log('Upload error: ' + err.message);
    return errorResponse('Upload failed: ' + err.message, 'UPLOAD_FAILED');
  }
}

// ============================================================
// UTILITY — Initialize sheet headers (run once manually)
// ============================================================
function initializeSheets() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  // products
  let sheet = ss.getSheetByName(SHEETS.PRODUCTS) || ss.insertSheet(SHEETS.PRODUCTS);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id','barcode','qrcode','name','category','cost','retail_price','wholesale_price','stock','image_url','created_at']);
  }

  // stock_movements
  sheet = ss.getSheetByName(SHEETS.STOCK_MOVEMENTS) || ss.insertSheet(SHEETS.STOCK_MOVEMENTS);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id','product_id','type','qty','note','created_at']);
  }

  // sales
  sheet = ss.getSheetByName(SHEETS.SALES) || ss.insertSheet(SHEETS.SALES);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id','product_id','product_name','qty','price','total','created_at']);
  }

  // suppliers
  sheet = ss.getSheetByName(SHEETS.SUPPLIERS) || ss.insertSheet(SHEETS.SUPPLIERS);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id','name','phone','email','address']);
  }

  // customers
  sheet = ss.getSheetByName(SHEETS.CUSTOMERS) || ss.insertSheet(SHEETS.CUSTOMERS);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['id','name','phone','type']);
  }

  Logger.log('✅ All sheets initialized');
}
