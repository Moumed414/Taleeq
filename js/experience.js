// Progressive enhancement keeps navigation, forms and the quiz independent of WebGL.
export function initExperience() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.querySelector('.journey-progress span');
  const hero = document.querySelector('.cinema-hero');
  let scheduled = false;
  function update() {
    scheduled = false;
    const range = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + (range > 0 ? scrollY / range : 0) + ')';
    if (!reduced.matches) hero.style.setProperty('--hero-shift', Math.min(scrollY, hero.offsetHeight) * .08 + 'px');
  }
  function onScroll() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();

  if (!reduced.matches && 'IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.section-heading, .level-card, .method-list li, .exam-card, .teacher-card, .quiz-panel, .form-card')
      .forEach((element, index) => {
        element.style.setProperty('--reveal-delay', (index % 4) * 55 + 'ms');
        element.classList.add('will-reveal'); reveal.observe(element);
      });
  }

  if (reduced.matches || !('IntersectionObserver' in window) || navigator.deviceMemory && navigator.deviceMemory <= 2) return;
  const load = () => import('../src/three/viewer').then(({ createViewer }) => {
    const levels = document.querySelector('#level-list');
    const marker = document.createElement('div');
    marker.className = 'mini-mascot';
    let markerViewer, levelsVisible = false;
    function updateMarker() {
      const target = levels.querySelector('[data-selected] .level-mascot');
      if (document.documentElement.dataset.theme !== 'light' || !levelsVisible || !target) {
        markerViewer?.dispose(); markerViewer = null;
        return;
      }
      target.append(marker);
      if (!markerViewer) markerViewer = createViewer(marker, 'koodi', 'point');
    }
    new IntersectionObserver(entries => {
      levelsVisible = entries[0].isIntersecting; updateMarker();
    }).observe(levels);
    levels.addEventListener('levels:select', updateMarker);
    new MutationObserver(updateMarker).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-theme']
    });
    const props = ['book', 'pencil', 'microphone', 'speech-bubble', 'certificate'];
    const methodHost = document.querySelector('.method-model');
    const poster = document.querySelector('.method-poster');
    let propViewer, selected = -1, methodVisible = false;
    function selectMethod(index) {
      if (index === selected) return;
      selected = index;
      document.querySelectorAll('.method-select').forEach((button, i) =>
        button.setAttribute('aria-pressed', String(i === index)));
      poster.style.backgroundImage = 'url(/assets/posters/' + props[index] + '.svg)';
      propViewer?.dispose();
      if (methodVisible) propViewer = createViewer(methodHost, props[index]);
    }
    const methodObserver = new IntersectionObserver(entries => {
      methodVisible = entries[0].isIntersecting;
      if (methodVisible && !propViewer) {
        if (selected < 0) selectMethod(0);
        else propViewer = createViewer(methodHost, props[selected]);
      }
    });
    methodObserver.observe(methodHost);
    selectMethod(0);
    document.querySelectorAll('.method-select').forEach((button, index) => {
      button.addEventListener('click', () => selectMethod(index));
      button.addEventListener('focus', () => selectMethod(index));
    });

    let celebration;
    document.addEventListener('placement:result', event => {
      celebration?.dispose();
      const host = document.createElement('div');
      host.className = 'result-mascot';
      host.setAttribute('aria-hidden', 'true');
      event.target.prepend(host);
      celebration = createViewer(host, 'koodi', 'celebrate');
      const observer = new MutationObserver(() => {
        if (!host.isConnected) { celebration?.dispose(); observer.disconnect(); }
      });
      observer.observe(event.target, { childList: true });
    });
  }).catch(() => { /* Posters remain visible when the 3D module cannot load. */ });
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 1200 });
  else setTimeout(load, 100);
}

