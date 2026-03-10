/**
 * NEXUS ERP - REVISED GOOGLE APPS SCRIPT
 * Version: 3.0 - STRICT BILINGUAL (VIETNAMESE-CHINESE)
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Go to Extensions -> Apps Script.
 * 3. Delete any existing code and paste this entire file.
 * 4. Click 'Save' (disk icon).
 * 5. Click 'Deploy' -> 'New deployment'.
 * 6. Select 'Web app'.
 * 7. Set 'Execute as' to 'Me'.
 * 8. Set 'Who has access' to 'Anyone'.
 * 9. Click 'Deploy'.
 * 10. Copy the 'Web app URL' and paste it into SCRIPT_URL in your 'api.js' file.
 */

// Configuration with STRICT BILINGUAL names
const CONFIG = {
  SHEETS: {
    PRODUCTS: "Sản phẩm | 产品",
    ORDERS: "Đơn hàng | 订单",
    CUSTOMERS: "Khách hàng | 客户",
    SAMPLES: "Hàng mẫu | 样品",
    CASHFLOW: "Dòng tiền | 资金流"
  },
  HEADERS: {
    "Sản phẩm | 产品": ["Mã SKU | 编码", "Tên sản phẩm | 产品名称", "Danh mục | 分类", "Giá nhập | 进价", "Giá bán | 售价", "Tồn kho | 库存", "Tồn mẫu | 样品库存", "Đơn vị | 单位", "Trạng thái | 状态"],
    "Đơn hàng | 订单": ["Mã đơn | 订单号", "Ngày | 日期", "Khách hàng | 客户", "Mã SKU | 编码", "Tổng tiền | 总金额", "Thanh toán | 付款方式", "Trạng thái | 状态"],
    "Khách hàng | 客户": ["Mã KH | 客户编号", "Họ tên | 姓名", "SĐT | 手机号", "Địa chỉ | 地址", "Nhóm | 分组", "Tổng chi | 总消费", "Công nợ | 欠款", "Trạng thái | 状态"],
    "Hàng mẫu | 样品": ["Ngày | 日期", "Loại | 类型", "Đối tác | 合作伙伴", "Mã SKU | 编码", "Tên SP | 产品名称", "Số lượng | 数量", "Trạng thái | 状态", "Ghi chú | 备注"],
    "Dòng tiền | 资金流": ["Ngày | 日期", "Loại | 类型", "Hạng mục | 分类", "Số tiền | 金額", "Tài khoản | 账户", "Mô tả | 描述"]
  }
};

/**
 * Handle GET requests
 */
function doGet(e) {
  const action = e.parameter.action;
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let data;
    
    switch (action) {
      case 'getProducts':
        data = getSheetData(ss, CONFIG.SHEETS.PRODUCTS);
        return responseJson({ success: true, products: data });
      case 'getOrders':
        data = getSheetData(ss, CONFIG.SHEETS.ORDERS);
        return responseJson({ success: true, orders: data });
      case 'getCustomers':
        data = getSheetData(ss, CONFIG.SHEETS.CUSTOMERS);
        return responseJson({ success: true, customers: data });
      case 'getSamples':
        data = getSheetData(ss, CONFIG.SHEETS.SAMPLES);
        return responseJson({ success: true, samples: data });
      case 'getCashflow':
        data = getSheetData(ss, CONFIG.SHEETS.CASHFLOW);
        return responseJson({ success: true, cashflow: data });
      case 'setup':
        return setupProject();
      default:
        if (e.parameter.data) {
          const payload = JSON.parse(e.parameter.data);
          return handleSaveAction(ss, payload, action || payload.action);
        }
        return responseJson({ success: false, error: "Invalid action" });
    }
  } catch (err) {
    return responseJson({ success: false, error: "GET Error: " + err.toString() });
  }
}

/**
 * Handle POST requests
 */
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let payload;
    if (e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    } else {
      payload = e.parameter;
    }
    return handleSaveAction(ss, payload, payload.action);
  } catch (err) {
    return responseJson({ success: false, error: "POST Error: " + err.toString() });
  }
}

function handleSaveAction(ss, data, action) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    switch (action) {
      case 'addProduct': return addProduct(ss, data);
      case 'addCustomer': return addCustomer(ss, data);
      case 'addSample': return addSample(ss, data);
      case 'addOrder': return addOrder(ss, data);
      default: return responseJson({ success: false, error: "Unknown action: " + action });
    }
  } catch (err) {
    return responseJson({ success: false, error: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

// --- Specific Save Functions ---

function addProduct(ss, data) {
  const sheet = getOrCreateSheet(ss, CONFIG.SHEETS.PRODUCTS);
  sheet.appendRow([
    data.sku || "",
    data.name || "",
    data.category || "Phụ kiện | 饰品",
    Number(data.importPrice) || 0,
    Number(data.salePrice) || 0,
    Number(data.stock) || 0,
    Number(data.sampleStock) || 0,
    data.unit || "Cái | 个",
    data.status || "Đang bán | 在售"
  ]);
  return responseJson({ success: true });
}

function addCustomer(ss, data) {
  const sheet = getOrCreateSheet(ss, CONFIG.SHEETS.CUSTOMERS);
  const id = "KH" + (sheet.getLastRow() + 100);
  sheet.appendRow([
    id,
    data.name || "",
    String(data.phone || ""),
    data.address || "",
    data.group || "Khách lẻ | 零售",
    0, 0,
    data.status || "Chưa liên hệ | 未联系"
  ]);
  return responseJson({ success: true, id: id });
}

function addSample(ss, data) {
  const sheet = getOrCreateSheet(ss, CONFIG.SHEETS.SAMPLES);
  const pSheet = getOrCreateSheet(ss, CONFIG.SHEETS.PRODUCTS);
  
  let prodName = "Hàng mẫu | 样品";
  let sampleStockColIndex = -1;
  let prodRowIndex = -1;
  let currentSampleStock = 0;

  if (data.sku) {
    const pData = pSheet.getDataRange().getValues();
    const pHeaders = pData[0] || [];
    sampleStockColIndex = pHeaders.findIndex(h => transformHeaderToKey(h) === 'sampleStock');
    const skuColIndex = pHeaders.findIndex(h => transformHeaderToKey(h) === 'sku');
    const nameColIndex = pHeaders.findIndex(h => transformHeaderToKey(h) === 'name');

    if (skuColIndex !== -1) {
      for (let i = 1; i < pData.length; i++) {
        if (pData[i][skuColIndex] === data.sku) {
          if (nameColIndex !== -1) prodName = pData[i][nameColIndex];
          prodRowIndex = i + 1;
          if (sampleStockColIndex !== -1) {
            currentSampleStock = Number(pData[i][sampleStockColIndex]) || 0;
          }
          break;
        }
      }
    }
  }

  const isSent = data.type && (data.type.includes('Gửi đi') || data.type.includes('寄出'));
  const qty = Number(data.quantity) || 1;

  // Cập nhật tồn kho mẫu
  if (prodRowIndex !== -1 && sampleStockColIndex !== -1) {
    const newStock = isSent ? (currentSampleStock - qty) : (currentSampleStock + qty);
    pSheet.getRange(prodRowIndex, sampleStockColIndex + 1).setValue(newStock);
  }

  sheet.appendRow([
    new Date(), 
    data.type || "Gửi đi | 寄出",
    data.partner || "", 
    data.sku || "", 
    prodName, 
    qty, 
    data.status || "Đang giao | 配送中",
    data.note || ""
  ]);
  return responseJson({ success: true });
}

function addOrder(ss, data) {
  const sheet = getOrCreateSheet(ss, CONFIG.SHEETS.ORDERS);
  const id = "ORD" + (sheet.getLastRow() + 1000);
  sheet.appendRow([
    id,
    new Date(),
    data.customer || "",
    data.sku || "",
    Number(data.total) || 0,
    data.paymentMethod || "Tiền mặt | 现金",
    "Hoàn thành | 已完成"
  ]);
  return responseJson({ success: true, orderID: id });
}

// --- Utilities ---

function getOrCreateSheet(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    const headers = CONFIG.HEADERS[name];
    if (headers) {
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#EFEFEF");
      sheet.setFrozenRows(1);
    }
  }
  return sheet;
}

function getSheetData(ss, name) {
  const sheet = getOrCreateSheet(ss, name);
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  
  const headers = values[0];
  const data = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const obj = {};
    headers.forEach((h, idx) => {
      const key = transformHeaderToKey(h);
      obj[key] = row[idx];
    });
    data.push(obj);
  }
  return data;
}

function transformHeaderToKey(h) {
  const s = h.toString().trim();
  const map = {
    "Mã SKU | 编码": "sku", "Tên sản phẩm | 产品名称": "name", "Danh mục | 分类": "category",
    "Giá nhập | 进价": "importPrice", "Giá bán | 售价": "salePrice", "Tồn kho | 库存": "stock", "Tồn mẫu | 样品库存": "sampleStock",
    "Đơn vị | 单位": "unit", "Trạng thái | 状态": "status",
    "Mã đơn | 订单号": "orderID", "Ngày | 日期": "date", "Khách hàng | 客户": "customer",
    "Tổng tiền | 总金额": "total", "Thanh toán | 付款方式": "paymentMethod",
    "Mã KH | 客户编号": "id", "Họ tên | 姓名": "name", "SĐT | 手机号": "phone",
    "Địa chỉ | 地址": "address", "Nhóm | 分组": "group", "Tổng chi | 总消费": "totalSpent",
    "Công nợ | 欠款": "debt", "Tên SP | 产品名称": "productName", "Số lượng | 数量": "quantity", "Ghi chú | 备注": "note",
    "Loại | 类型": "type", "Hạng mục | 分类": "category", "Số tiền | 金額": "amount", "Tài khoản | 账户": "account", "Mô tả | 描述": "description",
    "Đối tác | 合作伙伴": "partner", "Trạng thái | 状态": "status",
    "SKU": "sku", "Price": "salePrice", "Total": "total", "Date": "date", "ID": "id", "Name": "name"
  };
  return map[s] || s.toLowerCase().replace(/ /g, "");
}

function responseJson(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function setupProject() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(CONFIG.SHEETS).forEach(k => getOrCreateSheet(ss, CONFIG.SHEETS[k]));
  return responseJson({ success: true, message: "OK" });
}
