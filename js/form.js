
export function initForm(config) {
  const form = document.querySelector('#registration-form');
  // A shared Baserow form can replace the Apps Script form.
  if (config.baserowFormUrl) {
    const url = new URL(config.baserowFormUrl);
    if (url.protocol !== 'https:') throw new Error('Invalid form URL.');
    const frame = document.createElement('iframe');
    frame.src = url.href;
    frame.title = 'نموذج التسجيل في TaleeQ';
    frame.className = 'baserow-form';
    frame.loading = 'lazy';
    const link = document.createElement('a');
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'افتح نموذج التسجيل في صفحة مستقلة';
    form.replaceWith(frame, link);
    return;
  }
  const status = document.querySelector('#form-status');
  const button = form.querySelector('button[type="submit"]');
  const labels = { name: 'أدخل اسمك الكامل.', phone: 'أدخل رقم هاتف صحيحاً.',
    level: 'اختر المستوى أو لا أعرف مستواي.', slot: 'اختر وقت الحصص.',
    email: 'أدخل بريداً إلكترونياً صحيحاً.',
    consent: 'يرجى الموافقة على التواصل بخصوص التسجيل.' };
  form.noValidate = true;
  form.addEventListener('invalid', event => {
    event.preventDefault();
    const field = event.target;
    const error = field.parentElement.querySelector('.field-error') || document.createElement('span');
    error.className = 'field-error';
    error.textContent = labels[field.name] || 'يرجى إكمال هذا الحقل.';
    field.setAttribute('aria-invalid', 'true');
    if (!error.parentElement) field.parentElement.append(error);
  }, true);
  form.addEventListener('input', event => {
    const field = event.target;
    field.removeAttribute('aria-invalid');
    field.parentElement.querySelector('.field-error')?.remove();
  });
  function message(text, state) {
    status.textContent = text;
    status.dataset.state = state;
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get('name').trim().length < 2 || !/^\+?[\d\s()-]{7,30}$/.test(data.get('phone').trim())) {
      message('يرجى إدخال اسم ورقم هاتف صحيحين.', 'error');
      return;
    }
    button.disabled = true;
    button.textContent = 'جارٍ الإرسال…';
    message('جارٍ إرسال بياناتك…', 'loading');
    try {
      if (!config.scriptUrl) throw new Error('Registration endpoint is not configured.');
      const response = await fetch(config.scriptUrl, {
        method: 'POST',
        body: new URLSearchParams(data)
      });
      if (!response.ok) throw new Error('Registration request failed.');
      const result = await response.json();
      if (!result.ok) {
        message(result.message || 'تعذر حفظ التسجيل. يرجى المحاولة مرة أخرى.', 'error');
        return;
      }
      form.reset();
      const timing = config.responseHours ? `خلال ${config.responseHours} ساعة` : 'قريباً';
      message(`وصلنا طلبك. سنتواصل معك ${timing} لتأكيد التفاصيل.`, 'success');
    } catch {
      message('تعذر إرسال التسجيل. يرجى المحاولة مرة أخرى أو التواصل معنا.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = 'سجّل الآن';
    }
  });
}
