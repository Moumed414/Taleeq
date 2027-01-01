import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const dataDirectory = process.env.TALEEQ_DATA_DIR
  ? resolve(process.env.TALEEQ_DATA_DIR) : fileURLToPath(new URL('../data/', import.meta.url));
mkdirSync(dataDirectory, { recursive: true });
const db = new DatabaseSync(resolve(dataDirectory, 'registrations.sqlite'));
db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL DEFAULT '',
    level TEXT NOT NULL, slot TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'جديد'
  )
`);
const insert = db.prepare('INSERT INTO registrations (name, phone, email, level, slot) VALUES (?, ?, ?, ?, ?)');
const list = db.prepare('SELECT * FROM registrations ORDER BY id DESC');
const update = db.prepare('UPDATE registrations SET status = ? WHERE id = ?');
export const registrations = {
  add(record) { return insert.run(record.name, record.phone, record.email, record.level, record.slot).lastInsertRowid; },
  list() { return list.all(); },
  setStatus(id, status) { return update.run(status, id).changes; },
  close() { db.close(); }
};
