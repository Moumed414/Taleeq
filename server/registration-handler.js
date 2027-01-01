import { validateRegistration } from './registration-validation.js';

export function createRegistrationHandler(store) {
  return async request => {
    const reply = (status, body) => Response.json(body, { status });
    if (request.method !== 'POST') return reply(405, { ok: false });
    if (!store) return reply(503, { ok: false, message: 'خدمة التسجيل غير متاحة حالياً.' });
    try {
      const body = await request.text();
      if (body.length > 16384) return reply(400, { ok: false });
      const record = validateRegistration(new URLSearchParams(body));
      if (!record) return reply(400, { ok: false, message: 'يرجى التحقق من بيانات التسجيل.' });
      await store.add(record);
      return reply(201, { ok: true });
    } catch (error) {
      // Log only the error code, without registration details or connection strings.
      console.error('Registration storage failed:', error?.code || 'unknown');
      return reply(503, { ok: false, message: 'تعذر حفظ التسجيل. يرجى المحاولة لاحقاً.' });
    }
  };
}
