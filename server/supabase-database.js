import pg from 'pg';

// The server reads the connection string from its environment.
export function createSupabaseStore(connectionString) {
  const pool = new pg.Pool({ connectionString, max: 1, connectionTimeoutMillis: 10000 });
  return {
    async add(record) {
      const result = await pool.query(
        `INSERT INTO registrations (name, phone, email, level, slot, format, consent, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
        [record.name, record.phone, record.email, record.level, record.slot, 'online', true, 'جديد']
      );
      return Number(result.rows[0].id);
    },
    async list() {
      const result = await pool.query(
        'SELECT id, created_at, name, phone, email, level, slot, status FROM registrations ORDER BY id DESC'
      );
      return result.rows.map(row => ({
        ...row, id: Number(row.id), email: row.email || '', status: row.status || 'جديد',
        created_at: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at)
      }));
    },
    async setStatus(id, status) {
      const result = await pool.query('UPDATE registrations SET status = $1 WHERE id = $2', [status, id]);
      return result.rowCount;
    },
    close() { return pool.end(); }
  };
}
