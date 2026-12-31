import { config } from './config.js';
import { initForm } from './form.js';
import { initFaq } from './faq.js';
import { initTheme } from './theme.js';
import { initPlacement } from './placement.js';
import { initCody } from './cody.js';

const find = selector => document.querySelector(selector);

function initMenu() {
  const toggle = find('.menu-toggle');
  const nav = find('#navigation');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setOpen(false); });
}

function renderLevels() {
  const list = find('#level-list');
  const select = find('#level');
  for (const level of config.levels) {
    const card = document.createElement('article');
    card.className = 'level-card';
    card.innerHTML = `<div class="level-mascot" aria-hidden="true"><img src="assets/images/cody.svg" alt=""><div class="mini-mascot"></div></div><div class="level-header">
        <h3 class="level-badge" lang="de" dir="ltr">${level.id}</h3>
        <div><strong>${level.title}</strong><p class="level-german" lang="de" dir="ltr">${level.german}</p></div>
      </div>
      <p class="learning-copy">ستتمكن من ${level.outcome.replace(/^تستطيع /, '')}</p>
      <div class="level-facts"><span>المدة التقديرية <b>${level.duration}</b></span>
        <span>الحصص <b>${config.sessionsPerWeek} أسبوعياً</b></span>
        <span>مدة الحصة <b>${config.hoursPerSession} ساعات</b></span>
        <span>الرسوم <b>${level.price == null ? 'عند الاستفسار' : level.price + ' د.ج'}</b></span></div>
      <details class="course-details"><summary>تفاصيل المستوى</summary>
        <h4>الموضوعات</h4><ul>${level.topics.map(topic => `<li>${topic}</li>`).join('')}</ul>
        <h4>المهارات</h4><p>${config.skills.map(skill => skill.title).join('، ')}</p>
        <h4>ما ستتمكن منه</h4><p>${level.outcome}</p>
        <h4>المتطلبات المقترحة</h4><p>${level.prerequisite}</p>
        <h4>المواعيد والسعر</h4>
        <p><a href="#schedule">عرض الفترات</a> · ${level.price == null ? 'للاستفسار عن السعر، تواصل معنا.' : `${level.price} د.ج`}</p>
      </details>
      <a class="button" href="#registration">سجّل الآن</a>`;
    card.querySelector('a[href="#registration"]').addEventListener('click', () => selectLevel(level.id));
    list.append(card);
    select.add(new Option(level.id, level.id));
  }
  select.add(new Option('لا أعرف مستواي', 'unsure'));
  const cards = [...list.querySelectorAll('.level-card')];
  function selectCard(card) {
    cards.forEach(item => item.toggleAttribute('data-selected', item === card));
    list.dispatchEvent(new CustomEvent('levels:select'));
  }
  if (cards.length) selectCard(cards[0]);
  cards.forEach(card => {
    card.addEventListener('pointerenter', () => selectCard(card));
    card.addEventListener('focusin', () => selectCard(card));
    card.addEventListener('click', () => selectCard(card));
  });
}

function selectLevel(id) {
  find('#level').value = id;
  find('#name').focus({ preventScroll: true });
}

function renderLearning() {
  for (const [index, step] of config.methodology.entries()) {
    const item = document.createElement('li');
    item.innerHTML = `<button type="button" class="method-select" data-method-index="${index}" aria-pressed="${index === 0}"><span lang="de" dir="ltr">${step.german}</span><strong>${step.title}</strong></button><p>${step.text}</p>`;
    find('#method-list').append(item);
  }
}

function renderPricing() {
  if (!config.levels.some(level => level.price != null)) {
    find('#pricing').hidden = true;
    find('a[href="#pricing"]').hidden = true;
    return;
  }
  for (const level of config.levels) {
    const card = document.createElement('article');
    card.className = 'price-card';
    const price = level.price == null ? 'للاستفسار عن السعر، تواصل معنا.' : `${level.price} د.ج`;
    card.innerHTML = `<h3 dir="ltr">${level.id}</h3><p class="price-value">${price}</p>
      <p>المدة التقديرية ${level.duration}</p><p>${config.sessionsPerWeek} حصص أسبوعياً</p>
      <a class="button secondary" href="#registration">سجّل في ${level.id}</a>`;
    card.querySelector('a').addEventListener('click', () => selectLevel(level.id));
    find('#pricing-list').append(card);
  }
}

function renderSlots() {
  const list = find('#slot-list');
  const filter = find('#schedule-filter');
  for (const level of config.levels) filter.add(new Option(level.id, level.id));
  for (const slot of config.slots) {
    find('#slot').add(new Option(`${slot.label} (${slot.time})`, slot.id));
  }
  function showSlots() {
    list.replaceChildren();
    const slots = config.slots.filter(slot => !filter.value || !slot.levelIds?.length || slot.levelIds.includes(filter.value));
    if (!slots.length) {
      const empty = document.createElement('p');
      empty.textContent = 'لا توجد فترات معلنة لهذا المستوى حالياً.';
      list.append(empty);
    }
    for (const slot of slots) {
      const card = document.createElement('article');
      card.className = 'slot-card';
      card.innerHTML = `<h3>${slot.label}</h3><p>${slot.time}</p>`;
      card.querySelector('p').dir = 'ltr';
      const info = document.createElement('small');
      info.textContent = [
        slot.levelIds?.length ? `المستويات: ${slot.levelIds.join('، ')}` : 'المستوى يُؤكّد عند التسجيل',
        slot.days && `الأيام: ${slot.days}`,
        slot.startDate && `البداية: ${slot.startDate}`,
        slot.availability && `التوفر: ${slot.availability}`
      ].filter(Boolean).join(' · ');
      card.append(info);
      list.append(card);
    }
  }
  filter.addEventListener('change', showSlots);
  showSlots();
}

function renderTeachers() {
  if (!config.teachers.length) { find('#teachers').hidden = true; return; }
  for (const teacher of config.teachers) {
    const card = document.createElement('article');
    card.className = 'teacher-card';
    const photo = document.createElement('img');
    photo.src = teacher.image;
    photo.alt = teacher.name;
    photo.loading = 'lazy';
    const details = document.createElement('div');
    const name = document.createElement('h3');
    name.dir = 'ltr';
    name.textContent = teacher.name;
    const role = document.createElement('p');
    role.textContent = teacher.role;
    details.append(name, role);
    if (teacher.qualifications) {
      const qualifications = document.createElement('p');
      qualifications.textContent = teacher.qualifications;
      details.append(qualifications);
    }
    if (teacher.experience) {
      const experience = document.createElement('p');
      experience.textContent = teacher.experience;
      details.append(experience);
    }
    if (teacher.introVideo) {
      const video = document.createElement('video');
      video.controls = true;
      video.preload = 'none';
      video.src = teacher.introVideo;
      details.append(video);
    }
    card.append(photo, details);
    find('#teacher-list').append(card);
  }
}

function renderExams() {
  for (const exam of config.exams) {
    const link = document.createElement('a');
    link.className = 'exam-card';
    link.href = exam.url;
    const mark = document.createElement('span');
    mark.className = `exam-mark exam-mark-${exam.name.toLowerCase()}`;
    const logo = document.createElement('img');
    logo.src = exam.logo;
    logo.alt = exam.name;
    mark.append(logo);
    const caption = document.createElement('span');
    caption.textContent = `${exam.name} · A1–B1`;
    link.append(mark, caption);
    find('#exam-list').append(link);
  }
}

function renderContacts() {
  const target = find('#contact-links');
  const contacts = config.contacts;
  const whatsappUrl = contacts.whatsapp && `https://wa.me/${contacts.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(contacts.whatsappMessage || '')}`;
  const entries = [
    ['الهاتف', contacts.phone, contacts.phone && `tel:${contacts.phone}`],
    ['WhatsApp', contacts.whatsapp, whatsappUrl],
    ['Instagram', contacts.instagram, contacts.instagram],
    ['Facebook', contacts.facebook, contacts.facebook]
  ];
  if (whatsappUrl) {
    document.querySelectorAll('.whatsapp-link, .whatsapp-float').forEach(link => {
      link.href = whatsappUrl;
      link.hidden = false;
    });
  }
  for (const [label, value, url] of entries) {
    if (!value) continue;
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label === 'الهاتف' ? `${label} ${value}` : label;
    target.append(link);
  }
  const address = document.createElement('span');
  address.textContent = contacts.address;
  target.append(address);
  find('#year').textContent = new Date().getFullYear();
}

initMenu();
initTheme();
renderLevels();
renderLearning();
renderPricing();
renderSlots();
renderTeachers();
renderExams();
renderContacts();
initForm(config);
initFaq(config);
initPlacement(config);
initCody(config.words);
import('./experience.js').then(({ initExperience }) => initExperience())
  .catch(() => { /* The illustrated hero remains available. */ });
