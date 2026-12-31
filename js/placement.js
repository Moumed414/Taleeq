// Short written practice questions, grouped by CEFR starting level.
const questions = [
  ['A1', 'Ich ___ aus Berlin.', ['komme', 'kommt', 'kommen'], 0],
  ['A1', 'Wie heißt du?', ['Mir geht es gut.', 'Ich heiße Lena.', 'Ich wohne hier.'], 1],
  ['A1', 'Das ist ___ Buch.', ['einen', 'eine', 'ein'], 2],
  ['A2', 'Gestern ___ ich zu Hause geblieben.', ['bin', 'habe', 'werde'], 0],
  ['A2', 'Ich bleibe zu Hause, weil ich krank ___.', ['bin ich', 'bin', 'sein'], 1],
  ['A2', 'Der Zug fährt ___ acht Uhr ab.', ['seit', 'bis', 'um'], 2],
  ['B1', 'Wenn ich mehr Zeit hätte, ___ ich öfter lesen.', ['werde', 'würde', 'bin'], 1],
  ['B1', 'Das ist die Frau, ___ mir geholfen hat.', ['die', 'der', 'den'], 1],
  ['B1', 'Obwohl es regnete, ___ wir spazieren.', ['gehen wir', 'wir gingen', 'gingen'], 2],
  ['B2', 'Er spricht, als ___ er alles gewusst.', ['hat', 'hätte', 'wäre'], 1],
  ['B2', 'Die Unterlagen sind bis morgen ___.', ['einzureichen', 'eingereicht worden sein', 'einreichen'], 0],
  ['B2', 'Trotz ___ schwierigen Umstände gelang das Vorhaben.', ['die', 'denen', 'der'], 2]
];

export function initPlacement(config) {
  const panel = document.querySelector('#placement-quiz');
  let index = 0;
  let answers = [];

  function showIntro() {
    panel.innerHTML = `<h3>اختبار تحديد المستوى</h3>
      <p>اختر الإجابة الصحيحة في كل سؤال. النتيجة تقديرية للقراءة والقواعد، ولا تُعدّ شهادة مستوى.</p>
      <button class="button" type="button">ابدأ الاختبار</button>`;
    panel.querySelector('button').addEventListener('click', () => {
      index = 0;
      answers = [];
      showQuestion(true);
    });
  }

  function showQuestion(focus = false) {
    const [level, prompt, options] = questions[index];
    panel.innerHTML = `<p class="quiz-count">السؤال ${index + 1} من ${questions.length} · <bdi>${level}</bdi></p>
      <progress value="${index + 1}" max="${questions.length}" aria-label="تقدم الاختبار"></progress>
      <form class="quiz-form">
        <fieldset><legend tabindex="-1" dir="ltr"></legend><div class="quiz-options"></div></fieldset>
        <div class="quiz-actions">
          <button class="button secondary quiz-back" type="button" ${index === 0 ? 'disabled' : ''}>السابق</button>
          <button class="button" type="submit">${index === questions.length - 1 ? 'عرض النتيجة' : 'التالي'}</button>
        </div>
      </form>`;
    const form = panel.querySelector('form');
    const legend = form.querySelector('legend');
    legend.textContent = prompt;
    const list = form.querySelector('.quiz-options');
    options.forEach((option, choice) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = String(choice);
      input.required = true;
      input.checked = answers[index] === choice;
      const text = document.createElement('span');
      text.dir = 'ltr';
      text.textContent = option;
      label.append(input, text);
      list.append(label);
    });
    form.querySelector('.quiz-back').addEventListener('click', () => {
      const selected = form.querySelector(':checked');
      if (selected) answers[index] = Number(selected.value);
      index--;
      showQuestion(true);
    });
    form.addEventListener('submit', event => {
      event.preventDefault();
      answers[index] = Number(new FormData(form).get('answer'));
      if (index < questions.length - 1) {
        index++;
        showQuestion(true);
      } else {
        showResult();
      }
    });
    if (focus) legend.focus();
  }

  function showResult() {
    const scores = Object.fromEntries(config.levels.map(level => [level.id, 0]));
    let correct = 0;
    questions.forEach(([level, , , answer], i) => {
      if (answers[i] === answer) {
        scores[level]++;
        correct++;
      }
    });
    // Recommend the next level after each consecutively passed group.
    let suggested = config.levels[0].id;
    for (let i = 0; i < config.levels.length - 1; i++) {
      if (scores[config.levels[i].id] < 2) break;
      suggested = config.levels[i + 1].id;
    }
    panel.innerHTML = `<h3 tabindex="-1">مستوى البداية المقترح <bdi>${suggested}</bdi></h3>
      <p>أجبت بشكل صحيح عن ${correct} من ${questions.length} سؤالاً. يمكن للمدرّس تأكيد المستوى بعد التحدث معك.</p>
      <div class="quiz-actions">
        <a class="button quiz-register" href="#registration">التسجيل بهذا المستوى</a>
        <button class="button secondary quiz-restart" type="button">إعادة الاختبار</button>
      </div>`;
    panel.querySelector('.quiz-register').addEventListener('click', () => {
      document.querySelector('#level').value = suggested;
      document.querySelector('#name').focus({ preventScroll: true });
    });
    panel.querySelector('.quiz-restart').addEventListener('click', () => {
      index = 0;
      answers = [];
      showQuestion(true);
    });
    panel.querySelector('h3').focus();
    panel.dispatchEvent(new CustomEvent('placement:result', { bubbles: true }));
  }

  showIntro();
}
