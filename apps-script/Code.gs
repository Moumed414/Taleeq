const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'unsure'];
const SLOTS = { morning: 'صباحاً', late: 'مساءً' };
const FORMATS = { online: 'عن بُعد', in_person: 'حضوري', unsure: 'لم يقرر' };

function jsonResult(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

// The existing sheet has its column headers on row 5.
function setupSheet() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('التسجيلات');
  if (!sheet) throw new Error('ورقة التسجيلات غير موجودة');
  if (!sheet.getRange('J5').getValue()) sheet.getRange('J5').setValue('الموافقة');
}

function doPost(e) {
  const fields = (e && e.parameter) || {};
  const name = String(fields.name || '').trim();
  const phone = String(fields.phone || '').trim();
  const email = String(fields.email || '').trim();
  const level = String(fields.level || '');
  const slot = String(fields.slot || '');
  const format = String(fields.format || '');
  if (name.length < 2 || name.length > 100 || !/^\+?[\d\s()-]{7,30}$/.test(phone) ||
      email.length > 150 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
      !LEVELS.includes(level) || !Object.prototype.hasOwnProperty.call(SLOTS, slot) ||
      !Object.prototype.hasOwnProperty.call(FORMATS, format) || fields.consent !== 'yes') {
    return jsonResult({ ok: false, message: 'بيانات التسجيل غير مكتملة.' });
  }
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('التسجيلات');
    if (!sheet) throw new Error('ورقة التسجيلات غير موجودة');
    const last = sheet.getLastRow();
    const ids = last >= 6 ? sheet.getRange(6, 1, last - 5, 1).getValues().flat() : [];
    const id = ids.reduce((max, value) => Math.max(max, Number(value) || 0), 0) + 1;
    const row = Math.max(6, last + 1);
    const asText = value => "'" + value;
    sheet.getRange(row, 1, 1, 10).setValues([[
      id, new Date(), asText(name), asText(phone), asText(email),
      level === 'unsure' ? 'لا أعرف مستواي' : level, SLOTS[slot], FORMATS[format], 'جديد', 'نعم'
    ]]);
    sheet.getRange(row, 2).setNumberFormat('dd/MM/yyyy HH:mm');
    sheet.getRange(row, 4).setNumberFormat('@');
    return jsonResult({ ok: true });
  } catch (error) {
    return jsonResult({ ok: false, message: 'تعذر حفظ التسجيل.' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}


