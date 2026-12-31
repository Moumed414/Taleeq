export function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector('#theme-toggle');
  function update() {
    const light = root.dataset.theme === 'light';
    button.setAttribute('aria-label', light ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f5efff' : '#120923';
  }
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('taleeq-theme', root.dataset.theme); } catch { /* Storage is optional. */ }
    update();
  });
  update();
}
