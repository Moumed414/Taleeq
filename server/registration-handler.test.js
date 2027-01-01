import test from 'node:test';
import assert from 'node:assert/strict';
import { createRegistrationHandler } from './registration-handler.js';

const fields = { name: 'Test Student', phone: '+213555123456', email: 'test@example.com',
  level: 'A1', slot: 'morning', format: 'online', consent: 'yes' };
const request = values => new Request('https://example.com/.netlify/functions/registrations', {
  method: 'POST', body: new URLSearchParams(values)
});

test('saves a valid registration before reporting success', async () => {
  let saved;
  const handle = createRegistrationHandler({ add: async record => { saved = record; } });
  const response = await handle(request(fields));
  assert.equal(response.status, 201);
  assert.equal((await response.json()).ok, true);
  assert.equal(saved.level, 'A1');
  assert.equal(saved.phone, fields.phone);
});

test('reports missing data and unavailable storage', async () => {
  const handle = createRegistrationHandler({ add: async () => { throw new Error('Unavailable'); } });
  assert.equal((await handle(request({ ...fields, consent: '' }))).status, 400);
  assert.equal((await handle(request(fields))).status, 503);
  assert.equal((await createRegistrationHandler(null)(request(fields))).status, 503);
});
