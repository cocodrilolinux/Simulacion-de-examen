/* =========================================================
   Simulacro de Examen · lógica del frontend
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'simulacro-examen:v1';
  const POINTS = 20;
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const BANK_FILE = 'Banco_de_Preguntas.md';
  const PER_COURSE = 15;
  const COURSE_RE = /^#\s+(CURSO\s+\d+)\s*:\s*(.+?)\s*$/gm;
  const KEY_HEADING_RE = /^##\s+Clave de respuestas\s*$/im;
  const QUESTION_RE = /^(?:###\s+(\d+)\.\s+(.*?)|\*\*(\d+)\.\s+(.*?)\*\*)\s*$/gm;
  const OPTION_RE = /^\s*(?:[-*]\s+)?\*\*([A-E])[.)]\*\*\s*(.+?)\s*$|^\s*([A-E])[.)]\s*(.+?)\s*$/;
  const TABLE_ANSWER_RE = /(\d+)\s*\|\s*([A-E])(?=\s*\|)/g;
  const INLINE_ANSWER_RE = /(\d+)\.\s*([A-E])(?=\s*(?:[·•]|\n|$))/gm;
  const COURSE_SHORT = {
    'CURSO 01': 'Apps móviles',
    'CURSO 02': 'IoT',
    'CURSO 03': 'Fullstack',
    'CURSO 04': 'Machine Learning',
  };

  const ICONS = {
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 2.7L16.5 9"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>',
    flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4"/><path d="M5 5h11l-1.7 3.5L16 12H5"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3.5c4.5 0 6.5 10 11 10H21"/><path d="m18 14 3 3-3 3"/><path d="M3 17h3.5c1.6 0 3-1.3 4.3-3"/><path d="M13.2 9.5C14.4 8 15.5 7 17.5 7H21"/><path d="m18 4 3 3-3 3"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 21 20H3z"/><path d="M12 9v4.5"/><path d="M12 17h.01"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4 2c-.9.7-1.6 1.2-1.6 2.5"/><path d="M12 17h.01"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.6 6.4"/><path d="M3 4v7h7"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/><path d="M8 7h8"/><path d="M8 11h5"/></svg>',
  };

  const dom = {
    main: document.getElementById('main'),
    topbarMeta: document.getElementById('topbarMeta'),
    modalRoot: document.getElementById('modalRoot'),
    overlay: document.getElementById('drawerOverlay'),
    toast: document.getElementById('toast'),
    brand: document.getElementById('brandLink'),
  };

  let bank = null;
  let exam = null;
  let filter = 'all';
  let timerInterval = null;
  let toastTimer = null;
  let modalResolve = null;
  let lastFocus = null;
  let lastMapFocus = null;

  /* ---------- Utilidades ---------- */

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[character]));
  }

  function formatInline(value) {
    return String(value ?? '')
      .split(/(`[^`]*`)/g)
      .map((part) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
          return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
        }
        let html = escapeHtml(part);
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/(^|[\s(])\*([^*\n]+)\*(?=$|[\s).,;:!?])/g, '$1<em>$2</em>');
        return html;
      })
      .join('');
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  function formatScore(value) {
    const safe = Number.isFinite(value) ? value : 0;
    return safe.toFixed(2).replace('.', ',');
  }

  function formatClock(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (number) => String(number).padStart(2, '0');
    return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`;
  }

  function formatDuration(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) return `${hours} h ${minutes} min`;
    if (minutes > 0) return `${minutes} min ${seconds} s`;
    return `${seconds} s`;
  }

  function shortName(course) {
    return COURSE_SHORT[course.label] || course.title.split(' ').slice(0, 3).join(' ');
  }

  function plural(count, singular, pluralForm) {
    return count === 1 ? singular : pluralForm;
  }

  /* ---------- Persistencia ---------- */

  function persistExam() {
    if (!exam) return;
    try {
      const payload = {
        v: 1,
        ids: exam.questions.map((question) => question.id),
        answers: exam.answers,
        current: exam.current,
        startedAt: exam.startedAt,
        finished: exam.finished,
        finishedAt: exam.finishedAt,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Si localStorage no está disponible, el examen sigue funcionando en memoria.
    }
  }

  function clearSavedExam() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Sin persistencia disponible.
    }
  }

  function restoreExam() {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
      return null;
    }
    if (!saved || saved.v !== 1 || !Array.isArray(saved.ids)) return null;

    const byId = new Map();
    bank.courses.forEach((course, courseIndex) => {
      course.questions.forEach((question) => {
        byId.set(question.id, { question, course, courseIndex });
      });
    });

    const counts = {};
    const questions = [];

    for (const id of saved.ids) {
      const found = byId.get(id);
      if (!found) return null;
      counts[found.course.id] = (counts[found.course.id] || 0) + 1;
      const withinCourse = counts[found.course.id];
      questions.push({
        ...found.question,
        courseId: found.course.id,
        courseLabel: found.course.label,
        courseTitle: found.course.title,
        courseIndex: found.courseIndex,
        courseNumber: withinCourse,
        global: questions.length + 1,
      });
    }

    const expectedTotal = bank.courses.length * bank.perCourse;
    if (questions.length !== expectedTotal) return null;
    if (bank.courses.some((course) => counts[course.id] !== bank.perCourse)) return null;

    const validIds = new Set(questions.map((question) => question.id));
    const answers = {};
    for (const [id, letter] of Object.entries(saved.answers || {})) {
      if (validIds.has(id) && LETTERS.includes(letter)) answers[id] = letter;
    }

    return {
      questions,
      answers,
      current: Math.max(0, Math.min(Number(saved.current) || 0, questions.length - 1)),
      startedAt: Number(saved.startedAt) || Date.now(),
      finished: Boolean(saved.finished),
      finishedAt: Number(saved.finishedAt) || null,
    };
  }

  /* ---------- Banco de preguntas ---------- */

  function allMatches(text, regex) {
    // Se clona la expresión para no depender de su lastIndex entre llamadas.
    return [...text.matchAll(new RegExp(regex.source, regex.flags))];
  }

  function cleanText(value) {
    return String(value ?? '').replace(/\s+/g, ' ').trim();
  }

  function parseAnswers(keyText, courseLabel) {
    const answers = {};

    // Formato tabla: | 1 | B | 15 | B | ...
    for (const match of allMatches(keyText, TABLE_ANSWER_RE)) {
      answers[Number(match[1])] = match[2];
    }

    // Formato en línea: 1. B · 2. C · ...
    for (const match of allMatches(keyText, INLINE_ANSWER_RE)) {
      const number = Number(match[1]);
      if (!(number in answers)) answers[number] = match[2];
    }

    if (Object.keys(answers).length === 0) {
      throw new Error(`${courseLabel}: no se encontró ninguna clave de respuestas.`);
    }

    return answers;
  }

  function parseQuestionBlock(number, rawText, block, courseLabel) {
    const statementParts = [cleanText(rawText)];
    const options = {};
    let currentLetter = null;

    for (const line of block.split('\n')) {
      const stripped = line.trim();
      if (!stripped || stripped === '---') continue;
      // Encabezados de sección que aparecen entre bloques de preguntas.
      if (stripped.startsWith('#')) continue;

      const optionMatch = line.match(OPTION_RE);
      if (optionMatch) {
        const letter = optionMatch[1] || optionMatch[3];
        const text = cleanText(optionMatch[2] || optionMatch[4]);

        if (letter in options) {
          throw new Error(`${courseLabel}, pregunta ${number}: alternativa ${letter} duplicada.`);
        }

        options[letter] = text;
        currentLetter = letter;
        continue;
      }

      // Texto de continuación (enunciado o alternativa partida en varias líneas).
      if (currentLetter) {
        options[currentLetter] = cleanText(`${options[currentLetter]} ${stripped}`);
      } else {
        statementParts.push(stripped);
      }
    }

    const missing = LETTERS.filter((letter) => !(letter in options));
    if (missing.length > 0) {
      throw new Error(`${courseLabel}, pregunta ${number}: faltan las alternativas ${missing.join(', ')}.`);
    }

    return {
      number,
      text: cleanText(statementParts.join(' ')),
      options: Object.fromEntries(LETTERS.map((letter) => [letter, options[letter]])),
    };
  }

  function parseCourse(label, title, body) {
    const keyMatch = body.match(KEY_HEADING_RE);
    if (!keyMatch) {
      throw new Error(`${label}: falta la sección '## Clave de respuestas'.`);
    }

    const keyIndex = keyMatch.index;
    const questionsText = body.slice(0, keyIndex);
    const keyText = body.slice(keyIndex + keyMatch[0].length);
    const answers = parseAnswers(keyText, label);

    const questionMatches = allMatches(questionsText, QUESTION_RE);
    if (questionMatches.length === 0) {
      throw new Error(`${label}: no se encontraron preguntas.`);
    }

    const seenNumbers = new Set();
    const questions = questionMatches.map((match, index) => {
      const number = Number(match[1] || match[3]);
      const rawText = match[2] || match[4] || '';
      const blockStart = match.index + match[0].length;
      const blockEnd = index + 1 < questionMatches.length
        ? questionMatches[index + 1].index
        : questionsText.length;

      if (seenNumbers.has(number)) {
        throw new Error(`${label}: número de pregunta duplicado (${number}).`);
      }
      seenNumbers.add(number);

      const question = parseQuestionBlock(number, rawText, questionsText.slice(blockStart, blockEnd), label);
      const answer = answers[number];

      if (!answer) {
        throw new Error(`${label}, pregunta ${number}: no tiene respuesta en la clave.`);
      }
      if (!(answer in question.options)) {
        throw new Error(`${label}, pregunta ${number}: respuesta ${answer} inválida.`);
      }

      question.id = `${label.toLowerCase().replace(/\s+/g, '')}-q${String(number).padStart(2, '0')}`;
      question.answer = answer;
      return question;
    });

    questions.sort((a, b) => a.number - b.number);

    return {
      id: label.replace(/\s+/g, '').toLowerCase(),
      label,
      title: title.trim(),
      total: questions.length,
      questions,
    };
  }

  function parseBank(markdown) {
    const raw = String(markdown ?? '').replace(/\r\n?/g, '\n');
    const courseMatches = allMatches(raw, COURSE_RE);

    if (courseMatches.length === 0) {
      throw new Error("No se encontraron secciones '# CURSO NN: ...' en el banco.");
    }

    const courses = courseMatches.map((match, index) => {
      const blockStart = match.index + match[0].length;
      const blockEnd = index + 1 < courseMatches.length
        ? courseMatches[index + 1].index
        : raw.length;
      return parseCourse(match[1].trim(), match[2], raw.slice(blockStart, blockEnd));
    });

    if (courses.length !== 4) {
      throw new Error(`Se encontraron ${courses.length} cursos; el simulacro necesita exactamente 4.`);
    }

    return {
      source: BANK_FILE,
      perCourse: PER_COURSE,
      totalQuestions: courses.reduce((total, course) => total + course.total, 0),
      courses,
    };
  }

  function validateBank(data) {
    if (!data || !Array.isArray(data.courses) || data.courses.length === 0) {
      throw new Error('El banco no contiene cursos.');
    }
    if (data.courses.length !== 4) {
      throw new Error(`Se esperaban 4 cursos y se encontraron ${data.courses.length}.`);
    }
    if (!Number.isInteger(data.perCourse) || data.perCourse < 1) {
      throw new Error('El banco no indica cuántas preguntas usar por curso.');
    }
    for (const course of data.courses) {
      if (!Array.isArray(course.questions) || course.questions.length < data.perCourse) {
        throw new Error(`${course.label || 'Un curso'} no tiene preguntas suficientes.`);
      }
      for (const question of course.questions) {
        if (!question.text || !question.answer || !question.options) {
          throw new Error(`La pregunta ${question.number} de ${course.label} está incompleta.`);
        }
        if (!LETTERS.every((letter) => typeof question.options[letter] === 'string')) {
          throw new Error(`La pregunta ${question.number} de ${course.label} no tiene 5 alternativas.`);
        }
      }
    }
  }

  function createExam() {
    const questions = [];
    bank.courses.forEach((course, courseIndex) => {
      const selected = shuffle(course.questions).slice(0, bank.perCourse);
      selected.forEach((question, index) => {
        questions.push({
          ...question,
          courseId: course.id,
          courseLabel: course.label,
          courseTitle: course.title,
          courseIndex,
          courseNumber: index + 1,
          global: questions.length + 1,
        });
      });
    });

    return {
      questions,
      answers: {},
      current: 0,
      startedAt: Date.now(),
      finished: false,
      finishedAt: null,
    };
  }

  function currentQuestion() {
    return exam ? exam.questions[exam.current] : null;
  }

  /* ---------- Temporizador ---------- */

  function updateTimer() {
    if (!exam) return;
    const element = document.querySelector('[data-timer]');
    if (!element) return;
    const end = exam.finished && exam.finishedAt ? exam.finishedAt : Date.now();
    element.textContent = formatClock(end - exam.startedAt);
  }

  function startTimer() {
    if (timerInterval) return;
    updateTimer();
    timerInterval = window.setInterval(updateTimer, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  /* ---------- Vistas ---------- */

  function setTopbar(mode) {
    dom.topbarMeta.hidden = mode !== 'exam';
    if (mode !== 'exam') stopTimer();
  }

  function renderStart() {
    setTopbar('start');
    closeMap();
    document.title = 'Simulacro de Examen · 4 cursos';

    const totalQuestions = bank.courses.length * bank.perCourse;
    const previewScores = [13, 12, 14, 12];
    const previewWidths = [87, 80, 93, 80];

    const courseCards = bank.courses.map((course, index) => `
      <article class="course-card course-${index + 1}">
        <span class="course-index">${String(index + 1).padStart(2, '0')}</span>
        <div>
          <h3>${escapeHtml(course.title)}</h3>
          <p>${course.total} preguntas disponibles en el banco</p>
          <div class="course-meta">
            <span class="mini-chip"><strong>${bank.perCourse}</strong> en el simulacro</span>
            <span class="mini-chip">Selección aleatoria</span>
          </div>
        </div>
      </article>
    `).join('');

    const previewRows = bank.courses.map((course, index) => `
      <div class="preview-bar-row">
        <span>${escapeHtml(shortName(course))}</span>
        <div class="preview-track"><div class="preview-fill" style="width:${previewWidths[index] || 80}%"></div></div>
        <b>${previewScores[index] || 12}/15</b>
      </div>
    `).join('');

    dom.main.innerHTML = `
      <section class="view start-view">
        <div class="hero">
          <div class="hero-copy">
            <span class="eyebrow">Simulacro · 4 cursos</span>
            <h1>Mide lo que sabes.<br><em>Llega preparado.</em></h1>
            <p class="hero-lead">
              Un examen de <strong>${totalQuestions} preguntas</strong>: exactamente
              <strong>${bank.perCourse} al azar por cada curso</strong>, extraídas del banco real.
              Sin límite de tiempo, con calificación sobre 20 y revisión de tus errores.
            </p>
            <div class="hero-actions">
              <button class="btn btn-primary btn-lg" type="button" data-action="start">
                Comenzar simulacro ${ICONS.arrowRight}
              </button>
              <a class="btn btn-secondary btn-lg" href="#cursos">Ver los 4 cursos</a>
            </div>
            <div class="hero-facts">
              <div class="hero-fact"><strong>${totalQuestions}</strong><span>preguntas por intento</span></div>
              <div class="hero-fact"><strong>${bank.perCourse}</strong><span>aleatorias por curso</span></div>
              <div class="hero-fact"><strong>20</strong><span>puntos máximo</span></div>
              <div class="hero-fact"><strong>0,33</strong><span>puntos por acierto</span></div>
            </div>
          </div>

          <aside class="preview-card" aria-label="Ejemplo de resumen del examen">
            <div class="preview-head">
              <span>Resumen del intento</span>
              <span class="preview-tag">Ejemplo</span>
            </div>
            <div class="preview-score"><strong>17,00</strong><span>/ 20</span></div>
            <p class="preview-caption">51 de 60 respuestas correctas</p>
            <div class="preview-bars">${previewRows}</div>
            <div class="preview-foot">${ICONS.checkCircle} 15 preguntas nuevas por curso en cada intento</div>
          </aside>
        </div>

        <section class="home-section" id="cursos">
          <div class="section-head">
            <div>
              <span class="eyebrow">Contenido</span>
              <h2 style="margin-top:10px">Cuatro cursos, un solo examen</h2>
            </div>
            <p>De un banco de ${bank.totalQuestions} preguntas se seleccionan ${bank.perCourse} de cada curso al iniciar. Al reiniciar, la selección cambia por completo.</p>
          </div>
          <div class="course-grid">${courseCards}</div>
          <div class="rules-strip">
            <div class="rule">${ICONS.shuffle}<div><strong>Selección aleatoria</strong>Cada intento arma un examen distinto con 15 preguntas por curso.</div></div>
            <div class="rule">${ICONS.clock}<div><strong>Sin presión de tiempo</strong>Avanza a tu ritmo y vuelve a cualquier pregunta desde el mapa.</div></div>
            <div class="rule">${ICONS.target}<div><strong>Revisión enfocada</strong>Al terminar verás solo tus errores, con la respuesta correcta explicada.</div></div>
          </div>
        </section>
      </section>
    `;
  }

  function renderExam() {
    if (!exam || exam.finished) {
      if (!exam) renderStart();
      return;
    }

    setTopbar('exam');
    document.title = `Pregunta ${exam.current + 1} de ${exam.questions.length} · Simulacro`;

    const question = currentQuestion();
    const total = exam.questions.length;
    const answered = exam.questions.filter((item) => Boolean(exam.answers[item.id])).length;
    const remaining = total - answered;
    const progress = (answered / total) * 100;
    const isLast = exam.current === total - 1;

    if (filter !== 'all' && !bank.courses.some((course) => course.id === filter)) {
      filter = 'all';
    }

    const filterButtons = bank.courses.map((course, index) => `
      <button class="filter-btn" type="button" data-action="filter" data-course="${course.id}"
        aria-pressed="${filter === course.id}" title="${escapeHtml(course.title)}">
        C0${index + 1}
      </button>
    `).join('');

    const mapGroups = bank.courses.map((course, courseIndex) => {
      if (filter !== 'all' && filter !== course.id) return '';
      const items = exam.questions
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => item.courseId === course.id);
      const answeredInCourse = items.filter(({ item }) => Boolean(exam.answers[item.id])).length;

      const buttons = items.map(({ item, index }) => {
        const isAnswered = Boolean(exam.answers[item.id]);
        const isCurrent = index === exam.current;
        return `
          <button class="map-btn${isAnswered ? ' is-answered' : ''}${isCurrent ? ' is-current' : ''}"
            type="button" data-action="goto" data-index="${index}"
            aria-label="Ir a la pregunta ${index + 1}${isAnswered ? ', respondida' : ', pendiente'}"
            aria-current="${isCurrent ? 'step' : 'false'}"
            title="${escapeHtml(course.label)} · Pregunta ${index + 1}">${index + 1}</button>
        `;
      }).join('');

      return `
        <section class="map-group course-${courseIndex + 1}">
          <div class="map-group-head">
            <span class="map-group-label">${escapeHtml(course.label)} <em>${escapeHtml(shortName(course))}</em></span>
            <span class="map-group-count" data-group-count="${course.id}">${answeredInCourse}/${items.length}</span>
          </div>
          <div class="map-grid">${buttons}</div>
        </section>
      `;
    }).join('');

    const options = LETTERS.map((letter) => {
      const selected = exam.answers[question.id] === letter;
      return `
        <button class="option${selected ? ' is-selected' : ''}" type="button" role="radio"
          aria-checked="${selected}" data-action="select" data-letter="${letter}">
          <span class="option-letter">${letter}</span>
          <span class="option-text">${formatInline(question.options[letter])}</span>
          <span class="option-check" aria-hidden="true">${ICONS.check}</span>
        </button>
      `;
    }).join('');

    dom.main.innerHTML = `
      <div class="exam-view">
        <aside class="exam-sidebar" id="examSidebar" aria-label="Mapa y progreso del examen">
          <div class="sidebar-head">
            <div>
              <span class="eyebrow">Progreso</span>
              <div class="sidebar-count"><b data-answered-count>${answered}</b><span>/ ${total}</span></div>
            </div>
            <button class="icon-btn only-mobile" type="button" data-action="map-close" aria-label="Cerrar mapa">×</button>
          </div>
          <div class="progress-track" role="progressbar" aria-label="Preguntas respondidas"
            aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${answered}">
            <div class="progress-fill" data-progress-fill style="width:${progress}%"></div>
          </div>

          <div class="filter-row" role="group" aria-label="Filtrar mapa por curso">
            <button class="filter-btn" type="button" data-action="filter" data-course="all"
              aria-pressed="${filter === 'all'}">Todos</button>
            ${filterButtons}
          </div>

          <div class="map-scroll">${mapGroups}</div>

          <div class="sidebar-foot">
            <div class="legend" aria-hidden="true">
              <span><i class="answered"></i>Respondida</span>
              <span><i class="current"></i>Actual</span>
              <span><i></i>Pendiente</span>
            </div>
            <button class="btn btn-primary btn-block" type="button" data-action="finalize">
              ${ICONS.flag} Finalizar examen
            </button>
          </div>
        </aside>

        <section class="question-area" aria-label="Pregunta ${exam.current + 1} de ${total}">
          <article class="question-card" aria-labelledby="questionText">
            <div class="question-head">
              <span class="course-chip course-${question.courseIndex + 1}">
                <span class="chip-dot"></span>${escapeHtml(question.courseLabel)}
                <span class="chip-title">${escapeHtml(question.courseTitle)}</span>
                <span class="chip-short">${escapeHtml(shortName({ label: question.courseLabel, title: question.courseTitle }))}</span>
              </span>
              <span class="question-position">Pregunta <strong>${exam.current + 1}</strong> de ${total}</span>
            </div>

            <h2 class="question-text" id="questionText">${formatInline(question.text)}</h2>

            <div class="options" role="radiogroup" aria-labelledby="questionText">${options}</div>

            <div class="question-foot">
              <button class="btn btn-secondary" type="button" data-action="prev" ${exam.current === 0 ? 'disabled' : ''}>
                ${ICONS.arrowLeft} Anterior
              </button>
              <span class="keyboard-hint">
                Responde con <kbd>1</kbd>–<kbd>5</kbd> · Navega con <kbd>←</kbd><kbd>→</kbd><br>
                <span data-remaining>${remaining} sin responder</span>
              </span>
              <button class="btn btn-primary" type="button" data-action="${isLast ? 'finalize' : 'next'}">
                ${isLast ? 'Finalizar' : 'Siguiente'} ${isLast ? ICONS.flag : ICONS.arrowRight}
              </button>
            </div>
          </article>

          <div class="mobile-finalize">
            <button class="btn btn-secondary btn-block" type="button" data-action="finalize">
              ${ICONS.flag} Finalizar examen
            </button>
          </div>
        </section>
      </div>
    `;

    startTimer();
    updateTimer();
  }

  function renderResult() {
    if (!exam || !exam.finished) return;
    setTopbar('result');
    document.title = 'Resultado · Simulacro de Examen';
    closeMap();

    const results = getResults();
    const percentage = (results.score / POINTS) * 100;
    const ringColor = results.score >= 14 ? '#34d399' : results.score >= 10 ? '#fbbf24' : '#fb7185';
    const grade = gradeInfo(results.score);

    const stats = `
      <div class="stat-card stat-ok">
        <div class="stat-icon">${ICONS.checkCircle}</div>
        <div class="stat-copy"><strong>${results.correct}</strong><span>Aciertos</span></div>
      </div>
      <div class="stat-card stat-bad">
        <div class="stat-icon">${ICONS.x}</div>
        <div class="stat-copy"><strong>${results.wrong}</strong><span>Errores</span></div>
      </div>
      <div class="stat-card stat-warn">
        <div class="stat-icon">${ICONS.minus}</div>
        <div class="stat-copy"><strong>${results.blank}</strong><span>En blanco</span></div>
      </div>
      <div class="stat-card stat-neutral">
        <div class="stat-icon">${ICONS.clock}</div>
        <div class="stat-copy"><strong>${formatDuration(results.duration)}</strong><span>Tiempo empleado</span></div>
      </div>
    `;

    const courseResults = results.byCourse.map(({ course, correct, total, points }, index) => {
      const coursePercentage = total ? Math.round((correct / total) * 100) : 0;
      return `
        <article class="course-result course-${index + 1}">
          <div class="course-result-top">
            <div class="course-result-name"><span>${escapeHtml(shortName(course))}</span></div>
            <div class="course-result-score">${correct}/${total} · ${formatScore(points)} pts</div>
          </div>
          <div class="course-result-track"><div class="course-result-fill" style="width:${coursePercentage}%"></div></div>
          <div class="course-result-foot"><span>${coursePercentage}% de acierto</span><span>${formatScore(points)} / 5 pts</span></div>
        </article>
      `;
    }).join('');

    const mistakes = results.details.filter((detail) => !detail.correct);
    const reviewAction = mistakes.length
      ? `<a class="btn btn-secondary" href="#revision">Revisar errores ${ICONS.arrowDown}</a>`
      : '';

    const mistakesHtml = mistakes.length
      ? mistakes.map((detail) => {
          const { question, index, chosen } = detail;
          const chosenBox = chosen
            ? `
              <div class="answer-box wrong">
                <div class="answer-box-label">${ICONS.x} Tu respuesta</div>
                <div class="answer-box-value">
                  <span class="answer-letter">${chosen}</span>
                  <span>${formatInline(question.options[chosen])}</span>
                </div>
              </div>
            `
            : `
              <div class="answer-box blank">
                <div class="answer-box-label">${ICONS.minus} Tu respuesta</div>
                <div class="answer-box-value">Sin responder</div>
              </div>
            `;

          return `
            <article class="mistake-card">
              <div class="mistake-head">
                <span class="course-chip course-${question.courseIndex + 1}">
                  <span class="chip-dot"></span>${escapeHtml(question.courseLabel)}
                  <span class="chip-title">${escapeHtml(shortName({ label: question.courseLabel, title: question.courseTitle }))}</span>
                  <span class="chip-short">${escapeHtml(shortName({ label: question.courseLabel, title: question.courseTitle }))}</span>
                </span>
                <span class="mistake-number">Pregunta <strong>${index + 1}</strong> de ${results.total}</span>
              </div>
              <h3 class="mistake-text">${formatInline(question.text)}</h3>
              <div class="answer-compare">
                ${chosenBox}
                <div class="answer-box right">
                  <div class="answer-box-label">${ICONS.check} Respuesta correcta</div>
                  <div class="answer-box-value">
                    <span class="answer-letter">${question.answer}</span>
                    <span>${formatInline(question.options[question.answer])}</span>
                  </div>
                </div>
              </div>
            </article>
          `;
        }).join('')
      : `
        <div class="perfect-card">
          <div class="perfect-icon">${ICONS.checkCircle}</div>
          <div>
            <h3>No hay errores que revisar</h3>
            <p>Respondiste correctamente las ${results.total} preguntas. ¡Excelente trabajo!</p>
          </div>
        </div>
      `;

    dom.main.innerHTML = `
      <section class="view result-view">
        <div class="result-hero">
          <div class="score-ring" style="--score:${percentage.toFixed(1)};--ring:${ringColor}"
            role="img" aria-label="Calificación: ${formatScore(results.score)} de ${POINTS}">
            <div class="score-inner">
              <strong>${formatScore(results.score)}</strong>
              <span>de ${POINTS}</span>
            </div>
          </div>
          <div class="result-copy">
            <span class="eyebrow">Simulacro completado</span>
            <h1>${grade.title}</h1>
            <p>
              Acertaste <strong>${results.correct} de ${results.total}</strong> preguntas.
              Cada acierto vale <strong>0,33 puntos</strong>; las preguntas en blanco no suman.
              ${grade.text}
            </p>
            <div class="result-actions">
              <button class="btn btn-primary" type="button" data-action="restart">${ICONS.refresh} Nuevo simulacro</button>
              ${reviewAction}
              <button class="btn btn-secondary" type="button" data-action="home">${ICONS.home} Inicio</button>
            </div>
          </div>
        </div>

        <div class="stats-grid">${stats}</div>

        <section class="result-section">
          <div class="result-section-head">
            <h2>Rendimiento por curso</h2>
            <p>Cada curso aporta 15 preguntas y 5 puntos al total.</p>
          </div>
          <div class="course-result-grid">${courseResults}</div>
        </section>

        <section class="result-section" id="revision">
          <div class="result-section-head">
            <div>
              <h2>Revisión de errores</h2>
              <p>Solo aparecen las preguntas que no acertaste${results.blank ? ', incluidas las que dejaste en blanco' : ''}.</p>
            </div>
            <span class="mini-chip"><strong>${mistakes.length}</strong> por revisar</span>
          </div>
          <div class="review-list">${mistakesHtml}</div>
        </section>
      </section>
    `;
  }

  function gradeInfo(score) {
    if (score >= POINTS - 1e-9) {
      return {
        title: '¡Puntaje perfecto!',
        text: 'Respondiste correctamente todas las preguntas. Repite el simulacro para practicar con otro conjunto.',
      };
    }
    if (score >= 18) {
      return {
        title: '¡Excelente trabajo!',
        text: 'Dominas gran parte del temario. Revisa los detalles y repite el simulacro para consolidar.',
      };
    }
    if (score >= 14) {
      return {
        title: '¡Buen resultado!',
        text: 'Tienes una base sólida. Revisa los errores y prueba otro conjunto de preguntas.',
      };
    }
    if (score >= 10) {
      return {
        title: 'Vas por buen camino',
        text: 'Apruebas, pero todavía hay margen de mejora. Estudia las preguntas falladas y vuelve a intentarlo.',
      };
    }
    return {
      title: 'Toca reforzar',
      text: 'Repasa los temas de las preguntas falladas y vuelve a intentarlo. Cada intento trae preguntas nuevas.',
    };
  }

  function getResults() {
    const total = exam.questions.length;
    const details = exam.questions.map((question, index) => {
      const chosen = exam.answers[question.id] || null;
      return {
        question,
        index,
        chosen,
        correct: chosen === question.answer,
      };
    });

    const correct = details.filter((detail) => detail.correct).length;
    const blank = details.filter((detail) => !detail.chosen).length;
    const wrong = total - correct - blank;
    const score = correct * (POINTS / total);
    const finishedAt = exam.finishedAt || Date.now();

    const byCourse = bank.courses.map((course) => {
      const courseDetails = details.filter((detail) => detail.question.courseId === course.id);
      const courseCorrect = courseDetails.filter((detail) => detail.correct).length;
      return {
        course,
        total: courseDetails.length,
        correct: courseCorrect,
        points: courseCorrect * (POINTS / total),
      };
    });

    return {
      total,
      correct,
      wrong,
      blank,
      score,
      details,
      byCourse,
      duration: finishedAt - exam.startedAt,
    };
  }

  function renderError(message) {
    setTopbar('start');
    dom.main.innerHTML = `
      <div class="error-screen">
        <div class="error-card">
          <div class="error-icon">!</div>
          <h1>No se pudo cargar el banco</h1>
          <p>${escapeHtml(message)}</p>
          <p style="margin-top:12px">
            Comprueba que <code>${BANK_FILE}</code> esté junto a <code>index.html</code>
            y que el despliegue lo incluya como archivo estático.
          </p>
          <p style="margin-top:8px">En local puedes levantar la aplicación con:</p>
          <code>python3 server.py</code>
          <div style="margin-top:20px">
            <button class="btn btn-primary" type="button" data-action="retry">${ICONS.refresh} Reintentar</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- Flujo del examen ---------- */

  function startExam() {
    exam = createExam();
    filter = 'all';
    persistExam();
    closeMap();
    renderExam();
    window.scrollTo({ top: 0, behavior: 'auto' });
    showToast(`Simulacro iniciado: ${bank.perCourse} preguntas al azar por curso.`);
  }

  function goTo(index) {
    if (!exam || exam.finished) return;
    exam.current = Math.max(0, Math.min(index, exam.questions.length - 1));
    persistExam();
    closeMap();
    renderExam();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function nextQuestion() {
    if (!exam || exam.finished) return;
    if (exam.current >= exam.questions.length - 1) {
      requestFinalize();
      return;
    }
    goTo(exam.current + 1);
  }

  function prevQuestion() {
    if (!exam || exam.finished) return;
    goTo(exam.current - 1);
  }

  function selectOption(letter) {
    if (!exam || exam.finished || !LETTERS.includes(letter)) return;
    const question = currentQuestion();
    if (!question) return;

    exam.answers[question.id] = letter;
    persistExam();

    document.querySelectorAll('.option').forEach((button) => {
      const selected = button.dataset.letter === letter;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-checked', String(selected));
    });

    updateAnsweredUI();
  }

  function updateAnsweredUI() {
    if (!exam) return;
    const total = exam.questions.length;
    const answered = exam.questions.filter((question) => Boolean(exam.answers[question.id])).length;
    const remaining = total - answered;

    document.querySelectorAll('[data-answered-count]').forEach((element) => {
      element.textContent = String(answered);
    });
    const fill = document.querySelector('[data-progress-fill]');
    if (fill) fill.style.width = `${(answered / total) * 100}%`;
    const progressbar = document.querySelector('[role="progressbar"]');
    if (progressbar) progressbar.setAttribute('aria-valuenow', String(answered));

    document.querySelectorAll('.map-btn').forEach((button) => {
      const question = exam.questions[Number(button.dataset.index)];
      if (question) button.classList.toggle('is-answered', Boolean(exam.answers[question.id]));
    });

    bank.courses.forEach((course) => {
      const items = exam.questions.filter((question) => question.courseId === course.id);
      const courseAnswered = items.filter((question) => Boolean(exam.answers[question.id])).length;
      const counter = document.querySelector(`[data-group-count="${course.id}"]`);
      if (counter) counter.textContent = `${courseAnswered}/${items.length}`;
    });

    const remainingElement = document.querySelector('[data-remaining]');
    if (remainingElement) remainingElement.textContent = `${remaining} sin responder`;
  }

  async function requestFinalize() {
    if (!exam || exam.finished) return;
    const total = exam.questions.length;
    const answered = exam.questions.filter((question) => Boolean(exam.answers[question.id])).length;
    const unanswered = total - answered;

    const confirmed = await showModal({
      tone: unanswered ? 'warn' : 'primary',
      title: unanswered ? 'Quedan preguntas sin responder' : '¿Finalizar y calificar?',
      message: unanswered
        ? `Tienes <strong>${unanswered} ${plural(unanswered, 'pregunta', 'preguntas')} sin responder</strong>. Se contarán como incorrectas en la calificación.`
        : 'Respondiste las 60 preguntas. Al finalizar verás tu calificación sobre 20 y la revisión de errores.',
      confirmLabel: 'Finalizar y calificar',
      cancelLabel: 'Seguir respondiendo',
      focus: 'confirm',
    });

    if (!confirmed) return;

    exam.finished = true;
    exam.finishedAt = Date.now();
    persistExam();
    stopTimer();
    renderResult();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  async function handleRestart() {
    if (!exam || exam.finished) {
      startExam();
      return;
    }
    const answered = Object.keys(exam.answers).length;
    if (answered === 0) {
      startExam();
      return;
    }

    const confirmed = await showModal({
      tone: 'danger',
      title: '¿Reiniciar el simulacro?',
      message: 'Se perderán tus respuestas actuales y se seleccionarán <strong>15 preguntas nuevas</strong> de cada curso.',
      confirmLabel: 'Reiniciar examen',
      cancelLabel: 'Cancelar',
    });
    if (confirmed) startExam();
  }

  async function handleHome() {
    if (!exam) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (!exam.finished) {
      const confirmed = await showModal({
        tone: 'danger',
        title: '¿Salir del simulacro?',
        message: 'Se perderán las respuestas de este intento. Podrás empezar uno nuevo cuando quieras.',
        confirmLabel: 'Salir al inicio',
        cancelLabel: 'Seguir respondiendo',
      });
      if (!confirmed) return;
    }
    resetToHome();
  }

  function resetToHome() {
    exam = null;
    filter = 'all';
    stopTimer();
    clearSavedExam();
    closeMap();
    renderStart();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------- Mapa móvil ---------- */

  function openMap() {
    if (!exam || exam.finished) return;
    lastMapFocus = document.activeElement;
    document.body.classList.add('map-open');
    dom.overlay.hidden = false;
    const button = document.querySelector('[data-action="map-open"]');
    if (button) button.setAttribute('aria-expanded', 'true');
    window.setTimeout(() => {
      document.querySelector('[data-action="map-close"]')?.focus();
    }, 40);
  }

  function closeMap() {
    document.body.classList.remove('map-open');
    dom.overlay.hidden = true;
    const button = document.querySelector('[data-action="map-open"]');
    if (button) button.setAttribute('aria-expanded', 'false');
    if (lastMapFocus && document.contains(lastMapFocus)) {
      lastMapFocus.focus({ preventScroll: true });
      lastMapFocus = null;
    }
  }

  /* ---------- Modal ---------- */

  function showModal(options) {
    if (modalResolve) closeModal(false);

    return new Promise((resolve) => {
      modalResolve = resolve;
      lastFocus = document.activeElement;

      const toneClass = options.tone === 'danger' ? 'danger' : options.tone === 'warn' ? 'warn' : '';
      const icon = options.tone === 'danger' || options.tone === 'warn' ? ICONS.alert : ICONS.help;

      dom.modalRoot.innerHTML = `
        <div class="modal-overlay">
          <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle" aria-describedby="modalDesc">
            <div class="modal-icon ${toneClass}">${icon}</div>
            <h2 id="modalTitle">${escapeHtml(options.title)}</h2>
            <p id="modalDesc">${options.message}</p>
            <div class="modal-actions">
              <button class="btn btn-secondary" type="button" data-modal-cancel>${escapeHtml(options.cancelLabel || 'Cancelar')}</button>
              <button class="btn btn-primary" type="button" data-modal-confirm>${escapeHtml(options.confirmLabel || 'Aceptar')}</button>
            </div>
          </div>
        </div>
      `;

      const overlay = dom.modalRoot.querySelector('.modal-overlay');
      const confirmButton = dom.modalRoot.querySelector('[data-modal-confirm]');
      const cancelButton = dom.modalRoot.querySelector('[data-modal-cancel]');

      overlay.addEventListener('click', (event) => {
        if (event.target === overlay) closeModal(false);
      });
      confirmButton.addEventListener('click', () => closeModal(true));
      cancelButton.addEventListener('click', () => closeModal(false));
      overlay.addEventListener('keydown', (event) => trapFocus(event, overlay));

      window.setTimeout(() => {
        (options.focus === 'confirm' ? confirmButton : cancelButton).focus();
      }, 20);
    });
  }

  function closeModal(value) {
    if (!modalResolve) return;
    const resolve = modalResolve;
    modalResolve = null;
    dom.modalRoot.innerHTML = '';
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
    resolve(value);
  }

  function trapFocus(event, container) {
    if (event.key !== 'Tab') return;
    const focusable = [...container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')]
      .filter((element) => !element.disabled && element.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Aviso flotante ---------- */

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 3200);
  }

  /* ---------- Eventos ---------- */

  document.addEventListener('click', (event) => {
    const actionElement = event.target.closest('[data-action]');
    if (!actionElement) return;

    const action = actionElement.dataset.action;
    if (!action) return;
    event.preventDefault();

    switch (action) {
      case 'start':
        startExam();
        break;
      case 'restart':
        handleRestart();
        break;
      case 'home':
        handleHome();
        break;
      case 'retry':
        init();
        break;
      case 'next':
        nextQuestion();
        break;
      case 'prev':
        prevQuestion();
        break;
      case 'goto':
        goTo(Number(actionElement.dataset.index));
        break;
      case 'filter':
        filter = actionElement.dataset.course || 'all';
        renderExam();
        document.querySelector(`.filter-btn[data-course="${filter}"]`)?.focus({ preventScroll: true });
        break;
      case 'select':
        selectOption(actionElement.dataset.letter);
        break;
      case 'finalize':
        requestFinalize();
        break;
      case 'map-open':
        openMap();
        break;
      case 'map-close':
        closeMap();
        break;
      default:
        break;
    }
  });

  dom.overlay.addEventListener('click', closeMap);
  dom.brand.addEventListener('click', (event) => {
    event.preventDefault();
    handleHome();
  });

  document.addEventListener('keydown', (event) => {
    if (modalResolve) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal(false);
      }
      return;
    }

    if (event.key === 'Escape' && document.body.classList.contains('map-open')) {
      event.preventDefault();
      closeMap();
      return;
    }

    if (!exam || exam.finished) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (document.body.classList.contains('map-open')) return;

    if (['1', '2', '3', '4', '5'].includes(event.key)) {
      event.preventDefault();
      selectOption(LETTERS[Number(event.key) - 1]);
      return;
    }

    const letter = event.key.toUpperCase();
    if (LETTERS.includes(letter) && letter.length === 1) {
      event.preventDefault();
      selectOption(letter);
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nextQuestion();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      prevQuestion();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && document.body.classList.contains('map-open')) {
      closeMap();
    }
  });

  /* ---------- Arranque ---------- */

  async function init() {
    dom.main.innerHTML = `
      <div class="boot-screen">
        <div class="spinner" aria-hidden="true"></div>
        <p>Cargando el banco de preguntas…</p>
      </div>
    `;

    try {
      // Ruta relativa: funciona en la raíz de Vercel, en GitHub Pages con subruta y en local.
      const response = await fetch(BANK_FILE, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`No se pudo descargar ${BANK_FILE} (HTTP ${response.status}).`);
      }

      const markdown = await response.text();
      const data = parseBank(markdown);
      validateBank(data);
      bank = data;

      const restored = restoreExam();
      if (restored) {
        exam = restored;
        if (exam.finished) {
          renderResult();
        } else {
          renderExam();
          showToast('Recuperamos tu simulacro en curso.');
        }
      } else {
        renderStart();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Error desconocido.';
      renderError(message);
    }
  }

  init();
})();
