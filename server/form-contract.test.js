import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { encodeRegistration } from '../js/form.js';

test('registration encoding matches the Apps Script receiver', async () => {
  const form = new FormData();
  const values = { name: 'Test Student', phone: '+213555123456', email: 'test@example.com',
    level: 'A1', slot: 'morning', format: 'online', consent: 'yes' };
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  const body = encodeRegistration(form);
  assert.deepEqual(Object.fromEntries(new URLSearchParams(body)), values);
  let saved;
  const range = { setValues(rows) { saved = rows; }, setNumberFormat() {} };
  const sheet = { getLastRow: () => 5, getRange: () => range };
  const context = {
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: text => ({ setMimeType() { return JSON.parse(text); } })
    },
    LockService: { getScriptLock: () => ({ waitLock() {}, hasLock: () => true, releaseLock() {} }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }) }
  };
  const source = await readFile(new URL('../apps-script/Code.gs', import.meta.url), 'utf8');
  runInNewContext(source, context);
  const result = context.doPost({ parameter: {}, postData: { contents: body } });
  assert.equal(result.ok, true);
  assert.equal(saved[0][2], "'Test Student");
  assert.equal(saved[0][3], "'+213555123456");
  assert.equal(saved[0][5], 'A1');
});
