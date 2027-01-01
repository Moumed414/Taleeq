import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRegistration } from './registration-validation.js';
const registrations = process.env.DATABASE_URL
  ? (await import('./supabase-database.js')).createSupabaseStore(process.env.DATABASE_URL)
  : (await import('./database.js')).registrations;

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const adminFile = fileURLToPath(new URL('./admin.html', import.meta.url));
const adminCss = fileURLToPath(new URL('./admin.css', import.meta.url));
const statuses = ['جديد', 'تم التواصل', 'مؤكد', 'ملغي'];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2' };
function json(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}
async function readBody(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16384) throw new Error('Request too large');
  }
  return body;
}
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/api/registrations' && req.method === 'POST') {
      const record = validateRegistration(new URLSearchParams(await readBody(req)));
      if (!record) return json(res, 400, { ok: false, message: 'يرجى التحقق من بيانات التسجيل.' });
      await registrations.add(record);
      return json(res, 201, { ok: true });
    }
    if (path === '/api/registrations' && req.method === 'GET')
      return json(res, 200, { records: await registrations.list() });
    if (path === '/api/registrations' && req.method === 'PATCH') {
      const { id, status } = JSON.parse(await readBody(req));
      if (!Number.isSafeInteger(id) || !statuses.includes(status)) return json(res, 400, { ok: false });
      return json(res, (await registrations.setStatus(id, status)) ? 200 : 404, { ok: true });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { ok: false });
    const file = path === '/admin.css' ? adminCss : path === '/admin' || path === '/admin/' ? adminFile :
      resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (file !== adminFile && file !== adminCss && !file.startsWith(resolve(root) + sep)) return json(res, 404, { ok: false });
    const content = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
    res.end(req.method === 'HEAD' ? undefined : content);
  } catch (error) {
    console.error('Request could not be completed:', error.message);
    if (!res.headersSent) json(res, 404, { ok: false });
  }
}).listen(Number(process.env.PORT || 3000), '127.0.0.1', () => {
  const address = 'http://127.0.0.1:' + (process.env.PORT || 3000);
  console.log('Website ' + address + ' · Admin ' + address + '/admin');
});
