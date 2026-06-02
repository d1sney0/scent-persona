import { INTRO, QUESTIONS, PERSONAS, LINE_OA_URL } from './data.js';
import { scoreToPersonas } from './quiz.js';
import { encodeAnswers, decodeAnswers } from './result.js';
import { ICONS } from './icons.js';
import { el, parseSVG, clear } from './dom.js';

const app = document.getElementById('app');

const state = {
  answers: [],
  currentIndex: 0,
};

function setAccent(color) {
  document.documentElement.style.setProperty('--accent', color || '#2a3a4a');
}

function mount(node) {
  clear(app);
  app.appendChild(node);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function navigate(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}

function render() {
  const hash = location.hash;
  if (!hash || hash === '#') {
    setAccent('#2a3a4a');
    renderLanding();
    return;
  }
  if (hash === '#quiz') {
    setAccent('#2a3a4a');
    state.answers = [];
    state.currentIndex = 0;
    renderQuiz();
    return;
  }
  if (hash.startsWith('#r=')) {
    const answers = decodeAnswers(hash);
    if (!answers) {
      location.hash = '';
      return;
    }
    renderResult(answers);
    return;
  }
  location.hash = '';
}

/* ---------- Landing ---------- */
function renderLanding() {
  const previewItems = Object.values(PERSONAS).map((p) =>
    el('div', { class: 'persona-grid__item', style: { '--accent': p.color } }, [
      parseSVG(ICONS[p.iconId]),
      el('div', { class: 'name', text: p.nameZh }),
      el('div', { class: 'name-en', text: p.nameEn }),
      el('div', { class: 'desc', text: shortDesc(p.description) }),
    ]),
  );

  const section = el('section', { class: 'landing' }, [
    el('div', { class: 'landing__hero' }, [
      el('span', { class: 'eyebrow', text: 'Scent Persona Quiz' }),
      el('h1', { text: '尋找你的命定香氣' }),
      el('div', { class: 'subtitle-en', text: 'Find Your Scent Persona' }),
      el('p', { class: 'landing__intro', text: INTRO }),
    ]),
    el('div', { class: 'landing__meta' }, [
      el('span', { text: '10 題' }),
      el('span', { text: '·' }),
      el('span', { text: '約 2 分鐘' }),
      el('span', { text: '·' }),
      el('span', { text: '憑直覺作答' }),
    ]),
    el('div', { class: 'landing__cta' }, [
      el('a', { class: 'btn-primary', href: '#quiz', text: '開始測驗' }),
    ]),
    el('details', { class: 'landing__preview' }, [
      el('summary', { text: '預覽六種氣味人格' }),
      el('div', { class: 'persona-grid' }, previewItems),
    ]),
  ]);

  mount(section);
}

function shortDesc(s) {
  return s.length > 28 ? s.slice(0, 26) + '…' : s;
}

/* ---------- Quiz ---------- */
function renderQuiz() {
  const idx = state.currentIndex;
  const q = QUESTIONS[idx];

  const progressBar = el(
    'div',
    { class: 'quiz__progress-bar', 'aria-hidden': 'true' },
    Array.from({ length: QUESTIONS.length }, (_, i) =>
      el('span', { class: i <= idx ? 'done' : '' }),
    ),
  );

  const optionButtons = q.options.map((o) =>
    el(
      'button',
      {
        class: 'option',
        type: 'button',
        dataset: { letter: o.letter },
        onclick: (e) => onChoose(e.currentTarget),
      },
      [
        el('span', { class: 'option__letter', 'aria-hidden': 'true', text: o.letter }),
        el('span', { class: 'option__text', text: o.text }),
      ],
    ),
  );

  const section = el('section', { class: 'quiz', 'aria-labelledby': 'q-prompt' }, [
    el('header', { class: 'quiz__header' }, [
      el(
        'button',
        {
          class: 'quiz__back',
          type: 'button',
          'aria-label': '上一題',
          disabled: idx === 0 ? true : null,
          onclick: onBack,
        },
        ['←'],
      ),
      el('div', { class: 'quiz__progress-wrap' }, [
        progressBar,
        el('div', {
          class: 'quiz__progress-text',
          'aria-live': 'polite',
          text: `Q${idx + 1} / ${QUESTIONS.length}`,
        }),
      ]),
    ]),
    el('div', { class: 'quiz__question', id: 'quiz-question' }, [
      el('h2', { class: 'quiz__prompt', id: 'q-prompt', text: q.prompt }),
      el(
        'div',
        { class: 'quiz__options', role: 'group', 'aria-labelledby': 'q-prompt' },
        optionButtons,
      ),
    ]),
  ]);

  mount(section);
}

function onChoose(btn) {
  if (btn.disabled) return;
  const letter = btn.dataset.letter;
  app.querySelectorAll('.option').forEach((b) => (b.disabled = true));
  btn.classList.add('chosen');

  state.answers[state.currentIndex] = letter;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = reduced ? 0 : 240;

  const qEl = document.getElementById('quiz-question');
  if (qEl && !reduced) qEl.classList.add('fading');

  setTimeout(() => {
    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex++;
      renderQuiz();
    } else {
      finishQuiz();
    }
  }, wait);
}

function onBack() {
  if (state.currentIndex === 0) return;
  state.currentIndex--;
  state.answers.pop();
  renderQuiz();
}

function finishQuiz() {
  const hash = encodeAnswers(state.answers);
  location.hash = hash;
}

/* ---------- Result ---------- */
function renderResult(answers) {
  const personaKeys = scoreToPersonas(answers);
  const personas = personaKeys.map((k) => PERSONAS[k]).filter(Boolean);

  if (personas.length === 0) {
    location.hash = '';
    return;
  }

  setAccent(personas[0].color);

  const cards = personas.map((p) =>
    el('article', { class: 'persona', style: { '--accent': p.color } }, [
      el('div', { class: 'persona__icon' }, [parseSVG(ICONS[p.iconId])]),
      el('h2', { class: 'persona__name', text: p.nameZh }),
      el('div', { class: 'persona__name-en', text: p.nameEn }),
      el('p', { class: 'persona__desc', text: p.description }),
      el('hr', { class: 'divider' }),
      el('div', {}, [
        el('div', { class: 'persona__section-label', text: '推薦香調' }),
        el(
          'div',
          { class: 'chip-row' },
          p.notes.map((n) => el('span', { class: 'chip', text: n })),
        ),
      ]),
      el('div', {}, [
        el('div', { class: 'persona__section-label', text: '適合場域' }),
        el(
          'div',
          { class: 'chip-row' },
          p.fields.map((f) => el('span', { class: 'chip', text: f })),
        ),
      ]),
    ]),
  );

  const tieNote =
    personas.length > 1
      ? el('div', {
          class: 'result__tie-note',
          text: `你同時具備 ${personas.length} 種氣味人格，想知道哪一種更貼近真實的你？`,
        })
      : null;

  const section = el('section', { class: 'result' }, [
    el('div', { class: 'result__hero' }, [
      el('span', { class: 'eyebrow', text: 'Your Scent Persona' }),
    ]),
    tieNote,
    ...cards,
    el('div', { class: 'cta' }, [
      el('div', { class: 'cta__hint', text: '想知道實際對應的香水？' }),
      el('a', {
        class: 'cta__button',
        href: LINE_OA_URL,
        target: '_blank',
        rel: 'noopener',
        'data-line-cta': '',
        text: '＋ 加 LINE 取得專屬調香建議',
      }),
    ]),
    el('div', { class: 'result__actions' }, [
      el('button', {
        type: 'button',
        dataset: { action: 'restart' },
        text: '↻ 重新測驗',
        onclick: () => navigate('#quiz'),
      }),
      el('button', {
        type: 'button',
        dataset: { action: 'all' },
        text: '看全部 6 種人格',
        onclick: () => {
          location.hash = '';
          setTimeout(() => {
            const details = document.querySelector('.landing__preview');
            if (details) {
              details.open = true;
              details.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 50);
        },
      }),
    ]),
    el('div', { class: 'footer', text: 'SCENT PERSONA · 命定之香' }),
  ]);

  mount(section);
}

window.addEventListener('hashchange', render);
render();
