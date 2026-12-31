export function initCody(words) {
  const toggle = document.querySelector('#cody-toggle');
  const panel = document.querySelector('#cody-panel');
  const close = document.querySelector('#cody-close');
  let wordIndex = Math.floor(Date.now() / 86400000) % words.length;

  function showWord() {
    const word = words[wordIndex];
    document.querySelector('#cody-word').textContent = word.german;
    document.querySelector('#cody-translation').textContent = word.arabic;
    document.querySelector('#cody-pronunciation').textContent = `/${word.pronunciation}/`;
    document.querySelector('#cody-example').textContent = word.example;
  }
  function setOpen(open, restoreFocus = true) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'أغلق مساعد TaleeQ' : 'افتح مساعد TaleeQ');
    if (open) close.focus();
    else if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false));
  document.querySelector('#cody-next-word').addEventListener('click', () => {
    wordIndex = (wordIndex + 1) % words.length;
    showWord();
  });
  document.querySelector('#cody-placement').addEventListener('click', () => setOpen(false, false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (!panel.hidden && !event.target.closest('.cody-widget')) setOpen(false, false);
  });
  showWord();
}
