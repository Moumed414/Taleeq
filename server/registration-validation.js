export function validateRegistration(fields) {
  const record = Object.fromEntries(
    ['name', 'phone', 'email', 'level', 'slot'].map(key => [key, (fields.get(key) || '').trim()])
  );
  if (record.name.length < 2 || record.name.length > 100 ||
      !/^\+?[\d\s()-]{7,30}$/.test(record.phone) ||
      record.email.length > 150 || (record.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) ||
      !['A1', 'A2', 'B1', 'B2', 'unsure'].includes(record.level) ||
      !['morning', 'late'].includes(record.slot) || fields.get('consent') !== 'yes') return null;
  return record;
}
