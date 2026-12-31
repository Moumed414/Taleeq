const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID';
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'unsure'];
const SLOTS = { morning: 'صباحاً', late: 'مساءً' };
const FORMATS = { online: 'عن بُعد', in_person: 'حضوري', unsure: 'لم يقرر' };

function jsonResult(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

// Read both the Apps Script parameters and URL-encoded form body.
function readFields(e) {
  const fields = Object.assign({}, (e && e.parameter) || {});
  const body = e && e.postData && e.postData.contents;
  if (body) {
    body.split('&').forEach(pair => {
      const separator = pair.indexOf('=');
      if (separator < 0) return;
      const decode = value => decodeURIComponent(value.replace(/\+/g, ' '));
      fields[decode(pair.slice(0, separator))] = decode(pair.slice(separator + 1));
    });
  }
  return fields;
}

function doPost(e) {
  let fields;
  try {
    fields = readFields(e);
  } catch (error) {
    return jsonResult({ ok: false, message: 'تعذر قراءة بيانات التسجيل.' });
  }
  const name = String(fields.name || '').trim();
  const phone = String(fields.phone || '').trim();
  const email = String(fields.email || '').trim();
  const level = String(fields.level || '');
  const slot = String(fields.slot || '');
  const format = String(fields.format || '');
  const digits = phone.split('').filter(char => char >= '0' && char <= '9').length;
  if (name.length < 2 || name.length > 100)
    return jsonResult({ ok: false, message: 'يرجى التحقق من الاسم.' });
  if (digits < 7 || digits > 15 || phone.length > 30)
    return jsonResult({ ok: false, message: 'يرجى التحقق من رقم الهاتف.' });
  if (email.length > 150 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
    return jsonResult({ ok: false, message: 'يرجى التحقق من البريد الإلكتروني.' });
  if (!LEVELS.includes(level) || !Object.prototype.hasOwnProperty.call(SLOTS, slot) ||
      !Object.prototype.hasOwnProperty.call(FORMATS, format) || fields.consent !== 'yes')
    return jsonResult({ ok: false, message: 'يرجى اختيار المستوى والوقت والموافقة على التواصل.' });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('التسجيلات');
    if (!sheet) throw new Error('Sheet not found');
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
    return jsonResult({ ok: false, message: 'تعذر حفظ التسجيل في الجدول. يرجى التواصل معنا.' });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}
