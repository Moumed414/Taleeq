import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { Script } from 'node:vm';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';

test('dashboard script parses', async () => {
  const html = await readFile(new URL('./admin.html', import.meta.url), 'utf8');
  const start = html.indexOf('<script type="module">') + '<script type="module">'.length;
  const end = html.indexOf('</script>', start);
  assert.ok(start > 0 && end > start);
  assert.doesNotThrow(() => new Script(html.slice(start, end)));
});

test('registration is stored and status changes appear in admin', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'taleeq-test-'));
  const portFinder = createServer().listen(0, '127.0.0.1');
  await once(portFinder, 'listening');
  const port = portFinder.address().port;
  await new Promise(resolve => portFinder.close(resolve));
  const child = spawn(process.execPath, ['server/start.js'], {
    env: { ...process.env, DATABASE_URL: '', PORT: String(port), TALEEQ_DATA_DIR: directory },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  child.stderr.pipe(process.stderr);
  const base = 'http://127.0.0.1:' + port;
  try {
    await Promise.race([
      once(child.stdout, 'data'),
      once(child, 'exit').then(() => { throw new Error('Server exited'); })
    ]);
    const body = new URLSearchParams({ name: 'Test Student', phone: '+213555123456',
      email: 'test@example.com', level: 'A1', slot: 'morning', consent: 'yes' });
    const post = await fetch(base + '/api/registrations', { method: 'POST', body });
    assert.equal(post.status, 201);
    const { records } = await (await fetch(base + '/api/registrations')).json();
    assert.equal(records[0].name, 'Test Student');
    const patch = await fetch(base + '/api/registrations', { method: 'PATCH',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: records[0].id, status: 'مؤكد' }) });
    assert.equal(patch.status, 200);
    assert.equal((await (await fetch(base + '/api/registrations')).json()).records[0].status, 'مؤكد');
    assert.equal((await fetch(base + '/admin')).status, 200);
    assert.equal((await fetch(base + '/admin.css')).status, 200);
    assert.equal((await fetch(base + '/assets/logo/owl-mark.png')).status, 200);
    body.set('consent', '');
    assert.equal((await fetch(base + '/api/registrations', { method: 'POST', body })).status, 400);
  } finally {
    child.kill();
    await once(child, 'exit').catch(() => {});
    if (basename(directory).startsWith('taleeq-test-')) await rm(directory, { recursive: true, force: true });
  }
});
