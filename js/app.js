/* =========================================================
   Nurse Study · Lógica de la aplicación (sin backend)
   Todo se guarda en localStorage del navegador.
   ========================================================= */
'use strict';

const D = NS_DATA;
const TYPES = ['vocab', 'pron', 'reading', 'listening', 'order'];
const TYPE_LABEL = { vocab: 'Vocabulario', pron: 'Pronunciación', reading: 'Reading', listening: 'Listening', order: 'Armar oraciones' };
const TYPE_ICON = { vocab: '📘', pron: '🗣️', reading: '📖', listening: '🎧', order: '🧩' };
const TYPE_DESC = {
  vocab: 'Términos de enfermería: significados y definiciones.',
  pron: 'Escucha, identifica y pronuncia palabras clave.',
  reading: 'Lee casos clínicos y responde preguntas.',
  listening: 'Escucha audios del hospital y responde.',
  order: 'Ordena las palabras y forma oraciones correctas.'
};
const TIPS = {
  vocab: 'Repasa tus tarjetas de vocabulario y escribe una oración con cada palabra nueva.',
  pron: 'Escucha cada palabra y repítela en voz alta. Usa el botón 🎤 para comprobar tu pronunciación.',
  reading: 'Lee el texto dos veces: primero la idea general y luego los detalles (números, nombres, horarios).',
  listening: 'Escucha el audio completo antes de mirar las opciones y anota números y palabras clave.',
  order: 'Recuerda la estructura: Sujeto + Verbo + Complemento. En preguntas: Auxiliar + Sujeto + Verbo.'
};
const PASS = 11;

/* ---------------- Almacenamiento ---------------- */
const LS = {
  get(k, d) { try { const v = localStorage.getItem('ns_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) {
    try { localStorage.setItem('ns_' + k, JSON.stringify(v)); return true; }
    catch { toast('⚠️ No hay espacio suficiente en el navegador para guardar esto.'); return false; }
  }
};
const getUser = () => LS.get('user', null);
const getResults = () => LS.get('results', []);
const saveResults = r => LS.set('results', r);
const getAssignments = () => LS.get('assignments', []);
const saveAssignments = a => LS.set('assignments', a);
const getCustom = () => Object.assign({ readings: [], vocab: [], audios: [], questions: [] }, LS.get('custom', {}));
const saveCustom = c => LS.set('custom', c);
const getMaterials = () => LS.get('materials', []);
const saveMaterials = m => LS.set('materials', m);

/* ---------------- Idiomas ---------------- */
const LANGUAGES = {
  es: { label: 'Español', short: 'ES' },
  en: { label: 'English', short: 'EN' },
  pt: { label: 'Português', short: 'PT' },
  zh: { label: '中文', short: 'ZH' }
};

const UI = {
  es: {
    students: 'Estudiantes', teachers: 'Docentes', login: 'Ingresar', logout: 'Salir',
    student: 'Estudiante', teacher: 'Docente', studentRole: 'Soy estudiante', teacherRole: 'Soy docente',
    language: 'Idioma',
    pill: '✚ Inglés para Enfermería',
    h1a: 'Practica como si fuera tu ', h1b: 'examen real',
    lead: 'Nurse Study te prepara con cuestionarios de vocabulario, pronunciación, reading, listening y armado de oraciones. Corrección inmediata, nota al instante y sabes exactamente qué repasar.',
    noInstall: 'Sin instalar nada · Funciona en el navegador · Gratis',
    studentEyebrow: 'Para el estudiante', studentTitle: 'Llega seguro y saca alta nota',
    studentLead: 'No es solo aprender palabras: entras y practicas como si fuera tu examen.',
    teacherEyebrow: 'Para el docente', teacherTitle: 'Ya no tienes que corregir a mano',
    teacherLead: 'Sube tu contenido, genera exámenes en segundos y mira el avance de cada estudiante.',
    howEyebrow: 'Cómo funciona', howTitle: 'Tres pasos',
    ctaTitle: '¿Listo para tu próxima práctica?',
    ctaLead: 'Entra y haz tu primer simulacro en menos de un minuto.',
    ctaButton: 'Empezar a practicar',
    footer: 'Prototipo · los datos se guardan en este navegador',
    enterAs: 'Ingresar como', enterName: 'Escribe tu nombre para guardar tus',
    practiceAndGrades: 'prácticas y notas', exams: 'exámenes', name: 'Nombre',
    enterNamePlaceholderStudent: 'Ej. Juan', enterNamePlaceholderTeacher: 'Ej. Prof. Ramírez',
    cancel: 'Cancelar', enter: 'Entrar', areYou: '¿Eres', switchHere: 'Ingresa aquí'
  },
  en: {
    students: 'Students', teachers: 'Teachers', login: 'Sign in', logout: 'Sign out',
    student: 'Student', teacher: 'Teacher', studentRole: 'I am a student', teacherRole: 'I am a teacher',
    language: 'Language',
    pill: '✚ English for Nursing',
    h1a: 'Practice as if it were your ', h1b: 'real exam',
    lead: 'Nurse Study prepares you with vocabulary, pronunciation, reading, listening and sentence-building exercises. Instant correction, immediate scores and a clear idea of what to review.',
    noInstall: 'Nothing to install · Works in your browser · Free',
    studentEyebrow: 'For students', studentTitle: 'Get confident and earn a high score',
    studentLead: 'It is more than learning words: practice as if you were taking the real exam.',
    teacherEyebrow: 'For teachers', teacherTitle: 'No more manual grading',
    teacherLead: 'Upload your content, create exams in seconds and monitor every student.',
    howEyebrow: 'How it works', howTitle: 'Three steps',
    ctaTitle: 'Ready for your next practice?',
    ctaLead: 'Start your first mock exam in less than a minute.',
    ctaButton: 'Start practicing',
    footer: 'Prototype · data is saved in this browser',
    enterAs: 'Sign in as', enterName: 'Enter your name to save your',
    practiceAndGrades: 'practice sessions and scores', exams: 'exams', name: 'Name',
    enterNamePlaceholderStudent: 'e.g. John', enterNamePlaceholderTeacher: 'e.g. Prof. Smith',
    cancel: 'Cancel', enter: 'Enter', areYou: 'Are you', switchHere: 'Sign in here'
  },
  pt: {
    students: 'Estudantes', teachers: 'Professores', login: 'Entrar', logout: 'Sair',
    student: 'Estudante', teacher: 'Professor', studentRole: 'Sou estudante', teacherRole: 'Sou professor',
    language: 'Idioma',
    pill: '✚ Inglês para Enfermagem',
    h1a: 'Pratique como se fosse seu ', h1b: 'exame real',
    lead: 'O Nurse Study prepara você com vocabulário, pronúncia, leitura, compreensão auditiva e exercícios de frases. Correção imediata, nota na hora e conteúdo claro para revisar.',
    noInstall: 'Sem instalar nada · Funciona no navegador · Grátis',
    studentEyebrow: 'Para estudantes', studentTitle: 'Chegue seguro e tire uma nota alta',
    studentLead: 'Não é só aprender palavras: pratique como em uma prova de verdade.',
    teacherEyebrow: 'Para professores', teacherTitle: 'Não precisa mais corrigir manualmente',
    teacherLead: 'Envie seu conteúdo, gere provas em segundos e acompanhe cada estudante.',
    howEyebrow: 'Como funciona', howTitle: 'Três etapas',
    ctaTitle: 'Pronto para sua próxima prática?',
    ctaLead: 'Faça seu primeiro simulado em menos de um minuto.',
    ctaButton: 'Começar a praticar',
    footer: 'Protótipo · os dados ficam guardados neste navegador',
    enterAs: 'Entrar como', enterName: 'Escreva seu nome para salvar suas',
    practiceAndGrades: 'práticas e notas', exams: 'provas', name: 'Nome',
    enterNamePlaceholderStudent: 'Ex. João', enterNamePlaceholderTeacher: 'Ex. Prof. Souza',
    cancel: 'Cancelar', enter: 'Entrar', areYou: 'Você é', switchHere: 'Entre aqui'
  },
  zh: {
    students: '学生', teachers: '教师', login: '登录', logout: '退出',
    student: '学生', teacher: '教师', studentRole: '我是学生', teacherRole: '我是教师',
    language: '语言',
    pill: '✚ 护理英语',
    h1a: '像参加', h1b: '真实考试一样练习',
    lead: 'Nurse Study 可帮助你练习护理词汇、发音、阅读、听力和句子组词，并提供即时批改、实时评分以及需要复习的重点。',
    noInstall: '无需安装 · 浏览器即可使用 · 免费',
    studentEyebrow: '面向学生', studentTitle: '增强信心并取得高分',
    studentLead: '不只是学习单词，更是在真实考试的形式中进行练习。',
    teacherEyebrow: '面向教师', teacherTitle: '无需手动批改',
    teacherLead: '上传内容、几秒内生成考试并查看每位学生的学习进度。',
    howEyebrow: '使用方法', howTitle: '三个步骤',
    ctaTitle: '准备好开始下一次练习了吗？',
    ctaLead: '一分钟内完成第一次模拟测试。',
    ctaButton: '开始练习',
    footer: '原型 · 数据保存在此浏览器中',
    enterAs: '登录身份', enterName: '输入姓名以保存您的',
    practiceAndGrades: '练习和成绩', exams: '考试', name: '姓名',
    enterNamePlaceholderStudent: '例如：小明', enterNamePlaceholderTeacher: '例如：王老师',
    cancel: '取消', enter: '进入', areYou: '你是', switchHere: '在这里登录'
  }
};

let currentLang = LS.get('language', 'es');
if (!LANGUAGES[currentLang]) currentLang = 'es';
const t = key => UI[currentLang][key] || UI.es[key] || key;

function languageSelector() {
  return `<label class="language-picker" title="${esc(t('language'))}">
    <span aria-hidden="true">🌐</span>
    <select id="language-select" aria-label="${esc(t('language'))}" onchange="App.setLanguage(this.value)">
      ${Object.entries(LANGUAGES).map(([code, lang]) => `<option value="${code}" ${code === currentLang ? 'selected' : ''}>${lang.label}</option>`).join('')}
    </select>
  </label>`;
}

function applyDocumentLanguage() {
  document.documentElement.lang = currentLang;
  const titles = {
    es: ['Nurse Study · Inglés para Enfermería', 'Practica inglés de enfermería como si fuera tu examen real: vocabulario, pronunciación, reading, listening y armado de oraciones con corrección automática.'],
    en: ['Nurse Study · English for Nursing', 'Practice nursing English like a real exam: vocabulary, pronunciation, reading, listening and sentence building with automatic feedback.'],
    pt: ['Nurse Study · Inglês para Enfermagem', 'Pratique inglês para enfermagem como em uma prova real: vocabulário, pronúncia, leitura, compreensão auditiva e frases com correção automática.'],
    zh: ['Nurse Study · 护理英语', '像参加真实考试一样练习护理英语：词汇、发音、阅读、听力和句子组词，并提供自动批改。']
  };
  document.title = titles[currentLang][0];
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = titles[currentLang][1];
}

const MODULE_LABELS = {
  es: { vocab: 'Vocabulario', pron: 'Pronunciación', reading: 'Reading', listening: 'Listening', order: 'Armar oraciones' },
  en: { vocab: 'Vocabulary', pron: 'Pronunciation', reading: 'Reading', listening: 'Listening', order: 'Build sentences' },
  pt: { vocab: 'Vocabulário', pron: 'Pronúncia', reading: 'Leitura', listening: 'Compreensão auditiva', order: 'Montar frases' },
  zh: { vocab: '词汇', pron: '发音', reading: '阅读', listening: '听力', order: '组句练习' }
};

function applyModuleTranslations() {
  Object.assign(TYPE_LABEL, MODULE_LABELS[currentLang]);
}

/* ---------------- Utilidades ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const norm = s => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const sameName = (a, b) => norm(a) === norm(b);
function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function unique(arr) { return [...new Set(arr)]; }
function plain(html) { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; }
function fmtDate(iso) { return iso ? new Date(iso).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'; }
function pct(c, t) { return t ? Math.round((c / t) * 100) : 0; }
function gradeClass(n) { return n >= 17 ? 'great' : n >= 14 ? 'good' : n >= PASS ? 'ok' : 'low'; }
function avg(nums) { return nums.length ? Math.round((nums.reduce((s, n) => s + n, 0) / nums.length) * 10) / 10 : 0; }

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 2800);
}
function openModal(html, wide = false) {
  $('#modal-card').innerHTML = html;
  $('#modal-card').classList.toggle('wide', wide);
  $('#modal').classList.remove('hidden');
}
function closeModal() { $('#modal').classList.add('hidden'); }
function confirmBox(title, msg, okLabel, onOk) {
  App._onOk = onOk;
  openModal(`<h3>${title}</h3><p class="muted">${msg}</p>
    <div class="row end gap"><button class="btn ghost" onclick="closeModal()">Cancelar</button>
    <button class="btn primary" onclick="closeModal(); App._onOk()">${okLabel}</button></div>`);
}

/* ---------------- Voz (Web Speech API) ---------------- */
let voices = [];
if ('speechSynthesis' in window) {
  const load = () => { voices = speechSynthesis.getVoices(); };
  load();
  speechSynthesis.onvoiceschanged = load;
}
function speak(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) { toast('Tu navegador no soporta audio de voz.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate;
  const v = voices.find(v => v.lang === 'en-US') || voices.find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* ---------------- Banco de preguntas ---------------- */
function getBank() {
  const c = getCustom();
  return {
    vocab: [...D.vocab, ...c.vocab],
    pron: D.pron,
    readings: [...D.readings, ...c.readings],
    listening: [...D.listening, ...c.audios],
    sentences: D.sentences,
    questions: c.questions
  };
}
function allTopics() {
  const c = getCustom();
  const extra = [...c.readings, ...c.vocab, ...c.audios, ...c.questions].map(x => x.topic);
  return unique([...D.topics, ...extra].filter(Boolean));
}
function pickDistractors(candidates, correct, n = 3) {
  return unique(candidates.filter(x => x && norm(x) !== norm(correct))).slice(0, n);
}
function orderedPool(pool, topic) {
  return [...shuffle(pool.filter(x => x.topic === topic)), ...shuffle(pool.filter(x => x.topic !== topic))];
}

function qVocab(v, pool) {
  const others = orderedPool(pool.filter(x => norm(x.word) !== norm(v.word)), v.topic);
  if (!v.def || Math.random() < 0.5) {
    const d = pickDistractors(others.map(x => x.meaning), v.meaning);
    return { id: uid(), type: 'vocab', topic: v.topic, prompt: `¿Qué significa <b>“${esc(v.word)}”</b>?`, options: shuffle([v.meaning, ...d]), answer: v.meaning };
  }
  const d = pickDistractors(others.map(x => x.word), v.word);
  return { id: uid(), type: 'vocab', topic: v.topic, prompt: `Which word matches this definition?<br><em>“${esc(v.def)}”</em>`, options: shuffle([v.word, ...d]), answer: v.word };
}
function qPron(p) {
  return { id: uid(), type: 'pron', topic: p.topic, prompt: 'Escucha la palabra y elige cuál es. Luego pronúnciala tú 🎤', options: shuffle([p.word, ...p.similar]), answer: p.word };
}
function qReading(r, q) {
  return { id: uid(), type: 'reading', topic: r.topic, passageTitle: r.title, passage: r.text, prompt: esc(q.q), options: shuffle([q.a, ...q.d]), answer: q.a };
}
function qListening(l) {
  return { id: uid(), type: 'listening', topic: l.topic, script: l.script, audioUrl: l.audioUrl || null, prompt: esc(l.q), options: shuffle([l.a, ...l.d]), answer: l.a };
}
function qOrder(s) {
  const tokens = s.text.split(/\s+/).filter(Boolean);
  let mixed = shuffle(tokens);
  for (let i = 0; i < 5 && mixed.join(' ') === tokens.join(' '); i++) mixed = shuffle(tokens);
  return { id: uid(), type: 'order', topic: s.topic, prompt: 'Ordena las palabras para formar la oración correcta.', tokens: mixed, answer: tokens.join(' ') };
}
function qCustom(c) {
  const base = { id: uid(), type: c.type, topic: c.topic, prompt: esc(c.q), options: shuffle([c.a, ...c.d]), answer: c.a };
  if (c.type === 'reading' && c.passage) { base.passage = c.passage; base.passageTitle = c.passageTitle || 'Lectura'; }
  return base;
}

/* Construye un examen repartiendo las preguntas entre los tipos elegidos */
function generateExam({ topic = 'all', count = 20, types = TYPES }) {
  const bank = getBank();
  const inTopic = x => topic === 'all' || x.topic === topic;
  const queues = {
    vocab: bank.vocab.filter(inTopic).map(v => () => qVocab(v, bank.vocab)),
    pron: bank.pron.filter(inTopic).map(p => () => qPron(p)),
    reading: bank.readings.filter(inTopic).flatMap(r => r.questions.map(q => () => qReading(r, q))),
    listening: bank.listening.filter(inTopic).map(l => () => qListening(l)),
    order: bank.sentences.filter(inTopic).map(s => () => qOrder(s))
  };
  bank.questions.filter(inTopic).forEach(c => queues[c.type] && queues[c.type].push(() => qCustom(c)));
  return roundRobin(types.map(t => shuffle(queues[t] || [])), count);
}
function roundRobin(queues, count) {
  const out = [];
  queues = queues.filter(q => q.length);
  while (out.length < count && queues.some(q => q.length)) {
    for (const q of queues) { if (q.length && out.length < count) out.push(q.shift()()); }
  }
  return shuffle(out);
}

/* Genera preguntas a partir del material que sube el estudiante */
function generateFromMaterial(mat, count = 15) {
  const topic = mat.name;
  const bank = getBank();
  const lines = mat.text.split(/\r?\n/);
  const vocabRe = /^\s*[-•*\d.)]*\s*([A-Za-z][A-Za-z '\-]{0,40}?)\s*[=:–—-]\s*(.{2,80})$/;
  const ownVocab = [];
  const prose = [];
  lines.forEach(line => {
    const m = line.match(vocabRe);
    if (m && m[1].split(' ').length <= 4) ownVocab.push({ topic, word: m[1].trim(), meaning: m[2].trim() });
    else prose.push(line);
  });
  const text = prose.join(' ').replace(/\s+/g, ' ').trim();
  const lower = (' ' + mat.text.toLowerCase() + ' ');
  const known = bank.vocab.filter(v => lower.includes(' ' + v.word.toLowerCase()));
  const sentences = unique(text.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => {
    const n = s.split(' ').length; return n >= 4 && n <= 16 && /^[A-Za-z"“¿¡]/.test(s);
  }));
  const words = unique((text.match(/[A-Za-z]{5,}/g) || []).map(w => w.toLowerCase()));
  const vocabPool = [...ownVocab, ...bank.vocab];

  const q = { vocab: [], pron: [], reading: [], listening: [], order: [] };
  ownVocab.forEach(v => q.vocab.push(() => {
    const d = pickDistractors(shuffle([...ownVocab, ...shuffle(bank.vocab)]).map(x => x.meaning), v.meaning);
    return { id: uid(), type: 'vocab', topic, prompt: `¿Qué significa <b>“${esc(v.word)}”</b>?`, options: shuffle([v.meaning, ...d]), answer: v.meaning };
  }));
  known.forEach(v => q.vocab.push(() => ({ ...qVocab(v, vocabPool), topic })));
  bank.pron.filter(p => lower.includes(' ' + p.word)).forEach(p => q.pron.push(() => ({ ...qPron(p), topic })));
  sentences.forEach(s => {
    q.order.push(() => qOrder({ topic, text: s }));
    const candidates = (s.match(/[A-Za-z]{5,}/g) || []);
    if (candidates.length && words.length >= 4) {
      q.reading.push(() => {
        const target = candidates[Math.floor(Math.random() * candidates.length)];
        const d = pickDistractors(shuffle(words), target);
        const blank = s.replace(new RegExp('\\b' + target + '\\b'), '_____');
        return { id: uid(), type: 'reading', topic, passageTitle: 'Completa la oración de tu material', passage: blank, prompt: '¿Qué palabra completa la oración?', options: shuffle([target, ...d]), answer: target };
      });
    }
  });
  if (sentences.length >= 4) {
    sentences.forEach(s => q.listening.push(() => {
      const d = pickDistractors(shuffle(sentences), s);
      return { id: uid(), type: 'listening', topic, script: s, prompt: '¿Qué oración escuchaste?', options: shuffle([s, ...d]), answer: s };
    }));
  }
  return roundRobin(TYPES.map(t => shuffle(q[t])), count);
}

/* ---------------- Calificación ---------------- */
function gradeExam(exam, student) {
  const byType = {}, byTopic = {}, mistakes = [];
  let correct = 0;
  exam.questions.forEach((q, i) => {
    let given = exam.answers[i];
    if (Array.isArray(given)) given = given.length ? given.map(k => q.tokens[k]).join(' ') : null;
    const ok = given != null && norm(given) === norm(q.answer);
    if (ok) correct++;
    (byType[q.type] = byType[q.type] || { c: 0, t: 0 }).t++;
    (byTopic[q.topic] = byTopic[q.topic] || { c: 0, t: 0 }).t++;
    if (ok) { byType[q.type].c++; byTopic[q.topic].c++; }
    else {
      let note = '';
      if (q.type === 'listening') note = `Audio: “${q.script}”`;
      if (q.type === 'reading' && q.passageTitle) note = `Lectura: ${q.passageTitle}`;
      mistakes.push({ type: q.type, topic: q.topic, prompt: plain(q.prompt), note, given: given || '(sin responder)', answer: q.answer });
    }
  });
  const total = exam.questions.length;
  return {
    id: uid(), student, assignmentId: exam.assignmentId || null, title: exam.title, topic: exam.topic,
    date: new Date().toISOString(), total, correct, score: Math.round((correct / total) * 20), byType, byTopic, mistakes
  };
}
function weakAreas(stats, limit = 0.7) {
  return Object.entries(stats || {})
    .map(([k, v]) => ({ key: k, c: v.c, t: v.t, p: v.c / v.t }))
    .filter(x => x.t && x.p < limit)
    .sort((a, b) => a.p - b.p);
}
function mergeStats(results, field) {
  const out = {};
  results.forEach(r => Object.entries(r[field] || {}).forEach(([k, v]) => {
    out[k] = out[k] || { c: 0, t: 0 }; out[k].c += v.c; out[k].t += v.t;
  }));
  return out;
}

/* ---------------- Datos de demostración ---------------- */
function seed() {
  if (LS.get('seeded', false)) return;
  const qs = generateExam({ topic: 'Signos Vitales', count: 20, types: TYPES });
  const due = new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10);
  const a = { id: 'demo1', title: 'Práctica 1 · Signos Vitales', topic: 'Signos Vitales', dueDate: due, createdAt: new Date(Date.now() - 3 * 864e5).toISOString(), questions: qs };
  saveAssignments([a]);
  const fake = (name, score, weak) => {
    const total = qs.length;
    const wrongN = total - Math.round((score / 20) * total);
    const order = shuffle(qs.map((_, i) => i)).sort((x, y) => (weak.includes(qs[y].type) ? 1 : 0) - (weak.includes(qs[x].type) ? 1 : 0));
    const wrong = new Set(order.slice(0, wrongN));
    const answers = {};
    qs.forEach((q, i) => {
      if (!wrong.has(i)) answers[i] = q.answer;
      else if (q.type === 'order') answers[i] = q.tokens.join(' ') !== q.answer ? q.tokens.join(' ') : [...q.answer.split(' ')].reverse().join(' ');
      else answers[i] = q.options.find(o => o !== q.answer);
    });
    const r = gradeExam({ title: a.title, topic: a.topic, assignmentId: a.id, questions: qs, answers }, name);
    r.date = new Date(Date.now() - Math.random() * 2 * 864e5).toISOString();
    return r;
  };
  saveResults([fake('Juan', 17, ['reading', 'order']), fake('María', 19, ['listening']), fake('Pedro', 14, ['listening', 'pron', 'vocab'])]);
  LS.set('seeded', true);
}

/* =========================================================
   VISTAS
   ========================================================= */
const state = { exam: null, result: null, resultFrom: null, tab: 'inicio', ttab: 'resumen', upTab: 'reading', preview: null, gradeFilter: 'assigned' };

function render() {
  const u = getUser();
  renderNav(u);
  const app = $('#app');
  if (state.exam) app.innerHTML = viewExam();
  else if (state.result) app.innerHTML = viewResult();
  else if (!u) app.innerHTML = viewLanding();
  else if (u.role === 'student') app.innerHTML = viewStudent(u);
  else app.innerHTML = viewTeacher(u);
}
function go(fn) { fn(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

function renderNav(u) {
  const nav = $('#nav');
  if (!u) {
    nav.innerHTML = `<a href="#estudiantes" class="nav-link">${t('students')}</a><a href="#docentes" class="nav-link">${t('teachers')}</a>
      ${languageSelector()}
      <button class="btn primary sm" onclick="App.login('student')">${t('login')}</button>`;
    return;
  }
  const role = u.role === 'student' ? t('student') : t('teacher');
  nav.innerHTML = `<span class="user-chip"><span class="avatar">${esc(u.name[0].toUpperCase())}</span><span><b>${esc(u.name)}</b><small>${role}</small></span></span>
    ${languageSelector()}
    <button class="btn ghost sm" onclick="App.logout()">${t('logout')}</button>`;
}

/* ---------------- Landing ---------------- */
function viewLanding() {
  const feat = (icon, title, text) => `<div class="feature"><div class="feature-icon">${icon}</div><h3>${title}</h3><p>${text}</p></div>`;
  return `
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="pill">${t('pill')}</span>
        <h1>${t('h1a')}<span class="hl">${t('h1b')}</span>.</h1>
        <p class="lead">${t('lead')}</p>
        <div class="row gap wrap">
          <button class="btn primary lg" onclick="App.login('student')">👩‍🎓 ${t('studentRole')}</button>
          <button class="btn outline lg" onclick="App.login('teacher')">👩‍🏫 ${t('teacherRole')}</button>
        </div>
        <p class="tiny muted">${t('noInstall')}</p>
      </div>
      <div class="hero-visual">
        <div class="mock-card main">
          <div class="row between"><span class="eyebrow">Resultado</span><span class="badge good">Aprobado</span></div>
          <div class="mock-score"><b>18</b><span>/20</span></div>
          <p class="muted small">Simulacro · Signos Vitales</p>
          ${TYPES.map((t, i) => `<div class="mini-bar"><span>${TYPE_ICON[t]} ${TYPE_LABEL[t]}</span><div class="bar"><i style="width:${[100, 75, 90, 60, 100][i]}%"></i></div></div>`).join('')}
        </div>
        <div class="mock-card float1">🎧 <b>Listening</b><br><small class="muted">“Take two tablets…”</small></div>
        <div class="mock-card float2">✅ <b>Corrección inmediata</b><br><small class="muted">Repasa: Pronunciación</small></div>
      </div>
    </div>
  </section>

  <section class="container section" id="estudiantes">
    <div class="section-head"><span class="eyebrow">${t('studentEyebrow')}</span><h2>${t('studentTitle')}</h2>
    <p class="muted">${t('studentLead')}</p></div>
    <div class="grid3">
      ${feat('🎯', 'Practica antes del examen', 'Simulacros con el mismo formato del examen real para que llegues con confianza.')}
      ${feat('⚡', 'Corrección automática', 'Al terminar ves tu nota (ej. 18/20), qué fallaste, cuál era la correcta y qué tema repasar.')}
      ${feat('📤', 'Sube tu material de clase', 'Pega o sube tus apuntes y el sistema crea preguntas sobre esos temas.')}
    </div>
    <div class="modules">
      ${TYPES.map(t => `<div class="module"><span>${TYPE_ICON[t]}</span><b>${TYPE_LABEL[t]}</b><small>${TYPE_DESC[t]}</small></div>`).join('')}
    </div>
  </section>

  <section class="band" id="docentes">
    <div class="container section">
      <div class="section-head"><span class="eyebrow">${t('teacherEyebrow')}</span><h2>${t('teacherTitle')}</h2>
      <p class="muted">${t('teacherLead')}</p></div>
      <div class="grid4">
        ${feat('📚', 'Sube tu contenido', 'Lecturas, vocabulario de la semana, audios y tus propias preguntas.')}
        ${feat('🪄', 'Examen automático', 'Eliges el tema (ej. Signos Vitales) y cuántas preguntas: el sistema lo genera solo.')}
        ${feat('🗓️', 'Programa prácticas', 'Publica prácticas de prueba para que tus estudiantes se preparen antes del final.')}
        ${feat('📊', 'Calificación automática', 'Ves la lista de notas y en qué debe mejorar cada estudiante para reforzarlo en clase.')}
      </div>
      <div class="grades-demo card">
        <div class="row between"><b>Práctica 1 · Signos Vitales</b><span class="muted small">Calificado automáticamente</span></div>
        ${[['Juan', 17, 'Reading'], ['María', 19, '—'], ['Pedro', 14, 'Listening, Pronunciación']].map(([n, s, w]) => `
          <div class="grade-row"><span class="avatar">${n[0]}</span><b>${n}</b><span class="muted small grow">Debe mejorar: ${w}</span><span class="score-pill ${gradeClass(s)}">${s}</span></div>`).join('')}
      </div>
    </div>
  </section>

  <section class="container section">
    <div class="section-head"><span class="eyebrow">${t('howEyebrow')}</span><h2>${t('howTitle')}</h2></div>
    <div class="steps">
      <div class="step"><span>1</span><h3>El docente sube y programa</h3><p class="muted">Elige tema y número de preguntas. El examen se genera solo.</p></div>
      <div class="step"><span>2</span><h3>El estudiante practica</h3><p class="muted">Responde vocabulario, audios, lecturas y oraciones desde cualquier dispositivo.</p></div>
      <div class="step"><span>3</span><h3>Nota y retroalimentación</h3><p class="muted">Corrección inmediata para el estudiante y reporte para el docente.</p></div>
    </div>
    <div class="cta card">
      <div><h2>${t('ctaTitle')}</h2><p class="muted">${t('ctaLead')}</p></div>
      <button class="btn primary lg" onclick="App.login('student')">${t('ctaButton')}</button>
    </div>
  </section>
  <footer class="footer"><div class="container row between wrap"><span class="footer-brand"><img src="logo_nude.jpg" alt=""> <span>Nurse<b>Study</b> · ${t('pill').replace('✚ ', '')}</span></span><span class="muted small">${t('footer')}</span></div></footer>`;
}

/* ---------------- Componentes ---------------- */
function tabs(items, active, fn) {
  return `<div class="tabs">${items.map(([k, label]) => `<button class="tab ${k === active ? 'active' : ''}" onclick="${fn}('${k}')">${label}</button>`).join('')}</div>`;
}
function stat(label, value, sub = '') {
  return `<div class="stat card"><span class="muted small">${label}</span><b>${value}</b>${sub ? `<small class="muted">${sub}</small>` : ''}</div>`;
}
function bars(stats, labels = TYPE_LABEL) {
  const keys = Object.keys(stats);
  if (!keys.length) return '<p class="muted small">Aún no hay datos.</p>';
  return keys.map(k => {
    const p = pct(stats[k].c, stats[k].t);
    return `<div class="bar-row"><span>${TYPE_ICON[k] || '•'} ${esc(labels[k] || k)}</span><div class="bar"><i class="${p >= 70 ? '' : p >= 50 ? 'mid' : 'bad'}" style="width:${p}%"></i></div><b>${p}%</b></div>`;
  }).join('');
}
function topicOptions(sel = 'all', withAll = true) {
  return (withAll ? `<option value="all">Todos los temas</option>` : '') + allTopics().map(t => `<option ${t === sel ? 'selected' : ''}>${esc(t)}</option>`).join('');
}
function scorePill(s) { return `<span class="score-pill ${gradeClass(s)}">${s}</span>`; }
function weakChips(r) {
  const w = weakAreas(r.byType);
  return w.length ? w.map(x => `<span class="chip">${TYPE_LABEL[x.key] || x.key}</span>`).join('') : '<span class="chip ok">¡Todo bien!</span>';
}

/* Detalle de resultado (se usa en la página de resultado y en el modal del docente) */
function resultDetail(r) {
  const weakT = weakAreas(r.byType);
  const weakTopics = weakAreas(r.byTopic);
  const p = pct(r.correct, r.total);
  const msg = r.score >= 17 ? '¡Excelente! Estás listo para el examen.' : r.score >= 14 ? '¡Muy bien! Repasa los detalles y llegarás a la cima.' : r.score >= PASS ? 'Aprobado, pero aún puedes mejorar bastante.' : 'Sigue practicando: revisa los temas de abajo.';
  return `
  <div class="result-top">
    <div class="score-ring ${gradeClass(r.score)}" style="--p:${p}"><div><b>${r.score}</b><span>/20</span></div></div>
    <div>
      <p class="eyebrow">${esc(r.title)}</p>
      <h2>${msg}</h2>
      <p class="muted">${r.correct} de ${r.total} respuestas correctas · ${fmtDate(r.date)}${r.student ? ' · ' + esc(r.student) : ''}</p>
    </div>
  </div>
  <div class="grid2">
    <div class="card"><h3>Resultado por área</h3>${bars(r.byType)}</div>
    <div class="card"><h3>📌 Qué debes repasar</h3>
      ${weakT.length || weakTopics.length ? `
        <ul class="review-list">
          ${weakT.map(w => `<li><b>${TYPE_ICON[w.key]} ${TYPE_LABEL[w.key]}</b> <span class="muted">(${w.c}/${w.t})</span><br><small>${TIPS[w.key]}</small></li>`).join('')}
        </ul>
        ${weakTopics.length ? `<p class="small"><b>Temas:</b> ${weakTopics.map(w => `<span class="chip">${esc(w.key)}</span>`).join(' ')}</p>` : ''}`
      : '<p>🎉 No tienes áreas débiles en esta práctica. ¡Sigue así!</p>'}
    </div>
  </div>
  <div class="card">
    <h3>Respuestas incorrectas (${r.mistakes.length})</h3>
    ${r.mistakes.length ? r.mistakes.map((m, i) => `
      <div class="mistake">
        <div class="row gap wrap"><span class="badge">${TYPE_ICON[m.type]} ${TYPE_LABEL[m.type]}</span><span class="badge soft">${esc(m.topic)}</span></div>
        <p><b>${i + 1}.</b> ${esc(m.prompt)}</p>
        ${m.note ? `<p class="small muted">${esc(m.note)}</p>` : ''}
        <div class="answers"><span class="ans bad">✗ Tu respuesta: ${esc(m.given)}</span><span class="ans good">✓ Correcta: ${esc(m.answer)}</span></div>
      </div>`).join('') : '<p class="muted">¡Ninguna! Respondiste todo correctamente.</p>'}
  </div>`;
}

/* ---------------- Estudiante ---------------- */
function viewStudent(u) {
  const mine = getResults().filter(r => sameName(r.student, u.name)).sort((a, b) => b.date.localeCompare(a.date));
  const tabsHtml = tabs([['inicio', '🏠 Inicio'], ['practicar', '🎯 Practicar'], ['material', '📤 Mi material'], ['historial', '📈 Historial']], state.tab, 'App.setTab');
  let body = '';
  if (state.tab === 'inicio') body = studentHome(u, mine);
  if (state.tab === 'practicar') body = studentPractice();
  if (state.tab === 'material') body = studentMaterial(u);
  if (state.tab === 'historial') body = studentHistory(mine);
  return `<section class="container page">
    <div class="page-head">
      <div><p class="eyebrow">Panel del estudiante</p><h1>Hola, ${esc(u.name)} 👋</h1><p class="muted">Practica hoy y llega seguro a tu examen.</p></div>
      <button class="btn primary" onclick="App.startPractice('mix', true)">⚡ Simulacro rápido (20)</button>
    </div>
    ${tabsHtml}
    ${body}
  </section>`;
}
function studentHome(u, mine) {
  const scores = mine.map(r => r.score);
  const pending = getAssignments().filter(a => !mine.some(r => r.assignmentId === a.id));
  const done = getAssignments().filter(a => mine.some(r => r.assignmentId === a.id));
  const last = mine[0];
  return `
  <div class="grid4">
    ${stat('Prácticas realizadas', mine.length)}
    ${stat('Promedio', scores.length ? avg(scores) : '—', 'sobre 20')}
    ${stat('Mejor nota', scores.length ? Math.max(...scores) : '—')}
    ${stat('Pendientes', pending.length, 'del docente')}
  </div>
  <div class="grid2">
    <div class="card">
      <h3>🗓️ Prácticas programadas por tu docente</h3>
      ${pending.length ? pending.map(a => `
        <div class="list-item">
          <div><b>${esc(a.title)}</b><br><small class="muted">${esc(a.topic === 'all' ? 'Varios temas' : a.topic)} · ${a.questions.length} preguntas · Hasta ${fmtDate(a.dueDate)}</small></div>
          <button class="btn primary sm" onclick="App.startAssignment('${a.id}')">Empezar</button>
        </div>`).join('') : '<p class="muted small">No tienes prácticas pendientes. 🎉</p>'}
      ${done.map(a => { const r = mine.find(x => x.assignmentId === a.id); return `
        <div class="list-item done">
          <div><b>${esc(a.title)}</b><br><small class="muted">Completada · ${fmtDate(r.date)}</small></div>
          <div class="row gap">${scorePill(r.score)}<button class="btn ghost sm" onclick="App.openResult('${r.id}')">Ver</button></div>
        </div>`; }).join('')}
    </div>
    <div class="card">
      <h3>📊 Tu progreso por área</h3>
      ${bars(mergeStats(mine, 'byType'))}
      ${last ? `<div class="hint">Última práctica: <b>${esc(last.title)}</b> — ${last.score}/20.
        ${weakAreas(last.byType).length ? `Repasa: ${weakAreas(last.byType).map(w => TYPE_LABEL[w.key]).join(', ')}.` : '¡Sin áreas débiles!'}</div>` : ''}
    </div>
  </div>`;
}
function studentPractice() {
  return `
  <div class="card config">
    <div class="field"><label>Tema</label><select id="p-topic">${topicOptions()}</select></div>
    <div class="field"><label>Número de preguntas</label><select id="p-count"><option>10</option><option selected>20</option><option>30</option></select></div>
    <p class="muted small grow">Elige un tema y un módulo. Al terminar verás tu nota y la corrección al instante.</p>
  </div>
  <div class="grid3">
    <div class="practice-card featured">
      <span class="pc-icon">🏆</span><h3>Simulacro completo</h3><p>Mezcla los 5 módulos como en el examen real.</p>
      <button class="btn light" onclick="App.startPractice('mix')">Empezar simulacro</button>
    </div>
    ${TYPES.map(t => `
      <div class="practice-card">
        <span class="pc-icon">${TYPE_ICON[t]}</span><h3>${TYPE_LABEL[t]}</h3><p>${TYPE_DESC[t]}</p>
        <button class="btn outline" onclick="App.startPractice('${t}')">Practicar</button>
      </div>`).join('')}
  </div>`;
}
function studentMaterial(u) {
  const mats = getMaterials().filter(m => sameName(m.owner, u.name));
  return `
  <div class="grid2">
    <div class="card">
      <h3>📤 Sube el material de tu clase</h3>
      <p class="muted small">Sube un archivo de texto (.txt) o pega tus apuntes. El sistema crea preguntas de vocabulario, completar, listening y armar oraciones sobre ese tema.</p>
      <div class="field"><label>Nombre del tema</label><input id="m-name" placeholder="Ej. Semana 3 · Admisión del paciente"></div>
      <div class="field"><label>Archivo (.txt)</label><input type="file" id="m-file" accept=".txt,.md,text/plain" onchange="App.loadFile(this,'m-text')"></div>
      <div class="field"><label>Texto del material</label><textarea id="m-text" rows="8" placeholder="Pega aquí tu lectura o vocabulario..."></textarea></div>
      <button class="btn primary" onclick="App.saveMaterial()">Guardar material</button>
    </div>
    <div class="card">
      <h3>💡 Consejos para mejores preguntas</h3>
      <ul class="tips">
        <li>Escribe el vocabulario así: <code>wound = herida</code> (una palabra por línea).</li>
        <li>Incluye oraciones completas en inglés: se usan para armar oraciones, completar y listening.</li>
        <li>Mientras más texto, más variadas serán las preguntas.</li>
      </ul>
      <h3 style="margin-top:1.4rem">Mis materiales</h3>
      ${mats.length ? mats.map(m => `
        <div class="list-item">
          <div><b>${esc(m.name)}</b><br><small class="muted">${fmtDate(m.createdAt)} · ${m.text.split(/\s+/).length} palabras</small></div>
          <div class="row gap"><button class="btn primary sm" onclick="App.practiceMaterial('${m.id}')">Practicar</button>
          <button class="btn ghost sm" onclick="App.deleteMaterial('${m.id}')">🗑</button></div>
        </div>`).join('') : '<p class="muted small">Todavía no subiste material.</p>'}
    </div>
  </div>`;
}
function studentHistory(mine) {
  if (!mine.length) return `<div class="card empty"><p>Aún no tienes prácticas. ¡Empieza tu primer simulacro!</p><button class="btn primary" onclick="App.setTab('practicar')">Practicar</button></div>`;
  return `<div class="card"><table class="table">
    <thead><tr><th>Fecha</th><th>Práctica</th><th>Aciertos</th><th>Nota</th><th>Repasar</th><th></th></tr></thead>
    <tbody>${mine.map(r => `<tr>
      <td>${fmtDate(r.date)}</td><td><b>${esc(r.title)}</b></td><td>${r.correct}/${r.total}</td><td>${scorePill(r.score)}</td>
      <td>${weakChips(r)}</td><td><button class="btn ghost sm" onclick="App.openResult('${r.id}')">Ver detalle</button></td></tr>`).join('')}
    </tbody></table></div>`;
}

/* ---------------- Examen ---------------- */
function viewExam() {
  const ex = state.exam;
  const q = ex.questions[ex.idx];
  const n = ex.questions.length;
  const answered = Object.keys(ex.answers).filter(k => isAnswered(ex.answers[k])).length;
  let body = '';
  if (q.type === 'reading' && q.passage) {
    body += `<div class="passage"><h4>📖 ${esc(q.passageTitle || 'Reading')}</h4><p>${esc(q.passage).replace(/\n/g, '<br>')}</p></div>`;
  }
  if (q.type === 'listening') {
    const plays = ex.plays[ex.idx] || 0;
    body += `<div class="audio-box"><button class="play-btn" onclick="App.play()">▶</button>
      <div><b>Escucha el audio</b><br><small class="muted">Reproducido ${plays} ${plays === 1 ? 'vez' : 'veces'} · puedes repetirlo</small></div>
      <button class="btn ghost sm" onclick="App.play(0.65)">🐢 Lento</button></div>`;
  }
  if (q.type === 'pron') {
    body += `<div class="audio-box"><button class="play-btn" onclick="App.playWord()">🔊</button>
      <div><b>Escucha la palabra</b><br><small class="muted">Elige la palabra que escuchaste</small></div>
      <button class="btn ghost sm" onclick="App.playWord(0.55)">🐢 Lento</button></div>`;
  }
  body += `<p class="q-prompt">${q.prompt}</p>`;
  if (q.type === 'order') {
    const chosen = ex.answers[ex.idx] || [];
    body += `<div class="order-answer ${chosen.length ? '' : 'empty'}">${chosen.length ? chosen.map((k, pos) => `<button class="tile in" onclick="App.removeTile(${pos})">${esc(q.tokens[k])}</button>`).join('') : '<span class="muted small">Toca las palabras en el orden correcto…</span>'}</div>
      <div class="order-bank">${q.tokens.map((t, k) => `<button class="tile ${chosen.includes(k) ? 'used' : ''}" ${chosen.includes(k) ? 'disabled' : ''} onclick="App.addTile(${k})">${esc(t)}</button>`).join('')}</div>
      <button class="btn ghost sm" onclick="App.resetTiles()">↺ Reiniciar</button>`;
  } else {
    body += `<div class="options">${q.options.map((o, i) => `<button class="option ${ex.answers[ex.idx] === o ? 'selected' : ''}" onclick="App.choose(${i})"><span class="opt-letter">${'ABCDEF'[i]}</span>${esc(o)}</button>`).join('')}</div>`;
  }
  if (q.type === 'pron') {
    body += `<div class="mic-row"><button class="btn outline sm" onclick="App.mic()">🎤 Pronunciar la palabra elegida</button><span id="mic-fb" class="small muted">${SR ? '' : 'Tu navegador no permite reconocimiento de voz (usa Chrome o Edge).'}</span></div>`;
  }
  return `<section class="container exam">
    <div class="exam-top">
      <div><p class="eyebrow">${esc(ex.title)}</p><h2>Pregunta ${ex.idx + 1} <span class="muted">de ${n}</span></h2></div>
      <div class="row gap"><span class="muted small">${answered}/${n} respondidas</span><button class="btn ghost sm" onclick="App.quitExam()">Salir</button></div>
    </div>
    <div class="progress"><span style="width:${((ex.idx + 1) / n) * 100}%"></span></div>
    <div class="qdots">${ex.questions.map((_, i) => `<button class="${i === ex.idx ? 'current' : ''} ${isAnswered(ex.answers[i]) ? 'answered' : ''}" onclick="App.goto(${i})">${i + 1}</button>`).join('')}</div>
    <article class="card qcard">
      <div class="row gap wrap"><span class="badge">${TYPE_ICON[q.type]} ${TYPE_LABEL[q.type]}</span><span class="badge soft">${esc(q.topic)}</span></div>
      ${body}
    </article>
    <div class="exam-nav">
      <button class="btn ghost" ${ex.idx === 0 ? 'disabled' : ''} onclick="App.goto(${ex.idx - 1})">← Anterior</button>
      ${ex.idx < n - 1 ? `<button class="btn primary" onclick="App.goto(${ex.idx + 1})">Siguiente →</button>` : `<button class="btn accent" onclick="App.finish()">Finalizar y calificar ✓</button>`}
    </div>
  </section>`;
}
function isAnswered(a) { return Array.isArray(a) ? a.length > 0 : a != null; }

function viewResult() {
  const r = state.result;
  const teacher = getUser()?.role === 'teacher';
  return `<section class="container page">
    <div class="row between wrap gap" style="margin-bottom:1rem">
      <button class="btn ghost" onclick="App.closeResult()">← Volver al panel</button>
      ${!teacher && state.retry ? `<button class="btn primary" onclick="App.retry()">↻ Practicar de nuevo</button>` : ''}
    </div>
    ${resultDetail(r)}
  </section>`;
}

/* ---------------- Docente ---------------- */
function viewTeacher(u) {
  const t = state.ttab;
  const tabsHtml = tabs([['resumen', '📊 Resumen'], ['subir', '📚 Subir contenido'], ['generar', '🪄 Generar examen'], ['practicas', '🗓️ Prácticas'], ['notas', '✅ Calificaciones']], t, 'App.setTTab');
  let body = '';
  if (t === 'resumen') body = teacherSummary();
  if (t === 'subir') body = teacherUpload();
  if (t === 'generar') body = teacherGenerate();
  if (t === 'practicas') body = teacherAssignments();
  if (t === 'notas') body = teacherGrades();
  return `<section class="container page">
    <div class="page-head">
      <div><p class="eyebrow">Panel del docente</p><h1>Bienvenido/a, ${esc(u.name)}</h1><p class="muted">Sube tu contenido, genera exámenes y revisa el avance de tus estudiantes.</p></div>
      <button class="btn primary" onclick="App.setTTab('generar')">🪄 Nuevo examen</button>
    </div>
    ${tabsHtml}
    ${body}
  </section>`;
}
function studentsSummary(results) {
  const map = {};
  results.forEach(r => { const k = norm(r.student); (map[k] = map[k] || { name: r.student, list: [] }).list.push(r); });
  return Object.values(map).map(s => {
    s.list.sort((a, b) => b.date.localeCompare(a.date));
    s.avg = avg(s.list.map(r => r.score));
    s.weak = weakAreas(mergeStats(s.list, 'byType'));
    return s;
  }).sort((a, b) => a.name.localeCompare(b.name));
}
function teacherSummary() {
  const results = getResults();
  const assigned = results.filter(r => r.assignmentId);
  const students = studentsSummary(results);
  const c = getCustom();
  const content = c.readings.length + c.vocab.length + c.audios.length + c.questions.length;
  const classStats = mergeStats(results, 'byType');
  const weakest = weakAreas(classStats, 0.8);
  return `
  <div class="grid4">
    ${stat('Estudiantes', students.length)}
    ${stat('Prácticas programadas', getAssignments().length)}
    ${stat('Promedio general', assigned.length ? avg(assigned.map(r => r.score)) : '—', 'prácticas programadas')}
    ${stat('Contenido subido', content, 'lecturas, palabras, audios, preguntas')}
  </div>
  <div class="grid2 wide-left">
    <div class="card">
      <h3>👥 Estudiantes y en qué deben mejorar</h3>
      ${students.length ? `<table class="table"><thead><tr><th>Estudiante</th><th>Prácticas</th><th>Promedio</th><th>Última</th><th>Debe mejorar</th></tr></thead><tbody>
        ${students.map(s => `<tr><td><span class="avatar sm">${esc(s.name[0])}</span> <b>${esc(s.name)}</b></td><td>${s.list.length}</td><td>${scorePill(Math.round(s.avg))}</td>
          <td><button class="link" onclick="App.teacherResult('${s.list[0].id}')">${s.list[0].score}/20</button></td>
          <td>${s.weak.length ? s.weak.map(w => `<span class="chip">${TYPE_LABEL[w.key]}</span>`).join('') : '<span class="chip ok">Al día</span>'}</td></tr>`).join('')}
      </tbody></table>` : '<p class="muted">Aún no hay estudiantes con prácticas.</p>'}
    </div>
    <div class="card">
      <h3>🏫 Rendimiento del grupo</h3>
      ${bars(classStats)}
      ${weakest.length ? `<div class="hint"><b>Refuerza en clase:</b> ${weakest.slice(0, 2).map(w => TYPE_LABEL[w.key]).join(' y ')}.<br><small>${TIPS[weakest[0].key]}</small></div>` : ''}
    </div>
  </div>`;
}
function teacherUpload() {
  const c = getCustom();
  const sub = state.upTab;
  const topicField = id => `<div class="field"><label>Tema</label><input id="${id}" list="topic-list" placeholder="Ej. Signos Vitales"><datalist id="topic-list">${allTopics().map(t => `<option value="${esc(t)}">`).join('')}</datalist></div>`;
  const mcq = (p, n = '') => `
    <div class="field"><label>Pregunta ${n}</label><input id="${p}-q" placeholder="Escribe la pregunta"></div>
    <div class="grid2 tight">
      <div class="field"><label>✓ Respuesta correcta</label><input id="${p}-a"></div>
      <div class="field"><label>✗ Distractor 1</label><input id="${p}-d1"></div>
      <div class="field"><label>✗ Distractor 2</label><input id="${p}-d2"></div>
      <div class="field"><label>✗ Distractor 3</label><input id="${p}-d3"></div>
    </div>`;
  let form = '';
  if (sub === 'reading') form = `
    <h3>📖 Nueva lectura</h3>
    <div class="grid2 tight"><div class="field"><label>Título</label><input id="r-title" placeholder="Ej. The Night Shift"></div>${topicField('r-topic')}</div>
    <div class="field"><label>Texto (inglés)</label><textarea id="r-text" rows="6"></textarea></div>
    <div class="subq">${mcq('r1', '1')}</div><div class="subq">${mcq('r2', '2 (opcional)')}</div><div class="subq">${mcq('r3', '3 (opcional)')}</div>
    <button class="btn primary" onclick="App.addReading()">Guardar lectura</button>`;
  if (sub === 'vocab') form = `
    <h3>📘 Vocabulario de la semana</h3>
    ${topicField('v-topic')}
    <div class="field"><label>Palabras (una por línea): <code>palabra = significado = definición en inglés (opcional)</code></label>
    <textarea id="v-text" rows="8" placeholder="pressure ulcer = úlcera por presión = a skin injury caused by staying in one position&#10;bedpan = chata&#10;catheter = sonda"></textarea></div>
    <button class="btn primary" onclick="App.addVocab()">Guardar vocabulario</button>`;
  if (sub === 'audio') form = `
    <h3>🎧 Nuevo audio</h3>
    ${topicField('a-topic')}
    <div class="field"><label>Archivo de audio (opcional, máx. 1.5 MB)</label><input type="file" id="a-file" accept="audio/*"></div>
    <div class="field"><label>Transcripción / guion (si no subes audio, el sistema lo lee en voz alta)</label><textarea id="a-script" rows="3" placeholder="Ej. The patient in bed four needs a new IV bag."></textarea></div>
    ${mcq('a')}
    <button class="btn primary" onclick="App.addAudio()">Guardar audio</button>`;
  if (sub === 'question') form = `
    <h3>❓ Nueva pregunta</h3>
    <div class="grid2 tight">${topicField('q-topic')}
      <div class="field"><label>Módulo</label><select id="q-type">${['vocab', 'reading', 'listening', 'pron'].map(t => `<option value="${t}">${TYPE_LABEL[t]}</option>`).join('')}</select></div></div>
    ${mcq('q')}
    <button class="btn primary" onclick="App.addQuestion()">Guardar pregunta</button>`;
  const item = (title, sub2, kind, id) => `<div class="list-item"><div><b>${esc(title)}</b><br><small class="muted">${esc(sub2)}</small></div><button class="btn ghost sm" onclick="App.delCustom('${kind}','${id}')">🗑</button></div>`;
  const lists = {
    reading: c.readings.map(r => item(r.title, `${r.topic} · ${r.questions.length} preguntas`, 'readings', r.id)),
    vocab: c.vocab.map(v => item(`${v.word} = ${v.meaning}`, v.topic, 'vocab', v.id)),
    audio: c.audios.map(a => item(a.q, `${a.topic} · ${a.audioUrl ? 'archivo de audio' : 'voz automática'}`, 'audios', a.id)),
    question: c.questions.map(q => item(q.q, `${q.topic} · ${TYPE_LABEL[q.type]}`, 'questions', q.id))
  }[sub];
  return `
  ${tabs([['reading', '📖 Lecturas'], ['vocab', '📘 Vocabulario'], ['audio', '🎧 Audios'], ['question', '❓ Preguntas']], sub, 'App.setUpTab').replace('class="tabs"', 'class="tabs sub"')}
  <div class="grid2 wide-left">
    <div class="card">${form}</div>
    <div class="card"><h3>Subido (${lists.length})</h3>${lists.length ? lists.join('') : '<p class="muted small">Aún no hay contenido en esta sección. Lo que subas se usará al generar exámenes.</p>'}</div>
  </div>`;
}
function teacherGenerate() {
  const p = state.preview;
  return `
  <div class="grid2 wide-right">
    <div class="card">
      <h3>🪄 Generar examen automáticamente</h3>
      <p class="muted small">Elige el tema y cuántas preguntas. El sistema arma el examen con el banco incorporado y tu contenido subido.</p>
      <div class="field"><label>Título</label><input id="g-title" placeholder="Ej. Práctica 2 · Medicamentos" value="${esc(p?.title || '')}"></div>
      <div class="field"><label>Tema</label><select id="g-topic">${topicOptions(p?.topic || 'all')}</select></div>
      <div class="grid2 tight">
        <div class="field"><label>Nº de preguntas</label><input id="g-count" type="number" min="5" max="40" value="${p?.count || 20}"></div>
        <div class="field"><label>Fecha límite</label><input id="g-due" type="date" value="${p?.dueDate || new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)}"></div>
      </div>
      <div class="field"><label>Módulos</label><div class="checks">${TYPES.map(t => `<label class="check"><input type="checkbox" class="g-type" value="${t}" ${!p || p.types.includes(t) ? 'checked' : ''}> ${TYPE_ICON[t]} ${TYPE_LABEL[t]}</label>`).join('')}</div></div>
      <button class="btn primary block" onclick="App.generate()">Generar vista previa</button>
    </div>
    <div class="card">
      ${p ? `
        <div class="row between wrap gap"><div><h3>Vista previa · ${p.questions.length} preguntas</h3><p class="muted small">${esc(p.topic === 'all' ? 'Todos los temas' : p.topic)} · hasta ${fmtDate(p.dueDate)}</p></div>
        <div class="row gap"><button class="btn ghost sm" onclick="App.generate()">↻ Regenerar</button><button class="btn accent sm" onclick="App.publish()">📢 Publicar práctica</button></div></div>
        ${p.questions.length < p.count ? `<div class="hint warn">Solo había ${p.questions.length} preguntas disponibles para este tema y módulos. Sube más contenido para ampliar el banco.</div>` : ''}
        <ol class="preview-list">${p.questions.map(q => `<li><span class="badge">${TYPE_ICON[q.type]} ${TYPE_LABEL[q.type]}</span> ${q.type === 'order' ? `<i>${esc(q.tokens.join(' / '))}</i>` : plain(q.prompt) ? esc(plain(q.prompt)) : ''}
          ${q.type === 'listening' ? `<br><small class="muted">🎧 “${esc(q.script)}”</small>` : ''}<br><small class="good-text">✓ ${esc(q.answer)}</small></li>`).join('')}</ol>`
      : `<div class="empty"><p class="big">🪄</p><p class="muted">Configura el examen y presiona <b>Generar vista previa</b>. Podrás revisarlo antes de publicarlo para todos los estudiantes.</p></div>`}
    </div>
  </div>`;
}
function teacherAssignments() {
  const as = getAssignments();
  const results = getResults();
  if (!as.length) return `<div class="card empty"><p>No hay prácticas programadas.</p><button class="btn primary" onclick="App.setTTab('generar')">Crear la primera</button></div>`;
  return `<div class="grid3">${as.map(a => {
    const rs = results.filter(r => r.assignmentId === a.id);
    return `<div class="card assignment">
      <span class="badge soft">${esc(a.topic === 'all' ? 'Varios temas' : a.topic)}</span>
      <h3>${esc(a.title)}</h3>
      <p class="muted small">${a.questions.length} preguntas · Fecha límite: ${fmtDate(a.dueDate)}</p>
      <div class="row gap"><div class="mini-stat"><b>${rs.length}</b><small>entregas</small></div><div class="mini-stat"><b>${rs.length ? avg(rs.map(r => r.score)) : '—'}</b><small>promedio</small></div></div>
      <div class="row gap"><button class="btn primary sm" onclick="App.viewGrades('${a.id}')">Ver notas</button><button class="btn ghost sm" onclick="App.delAssignment('${a.id}')">Eliminar</button></div>
    </div>`;
  }).join('')}</div>`;
}
function teacherGrades() {
  const as = getAssignments();
  const f = state.gradeFilter;
  let rs = getResults();
  if (f === 'assigned') rs = rs.filter(r => r.assignmentId);
  else if (f === 'free') rs = rs.filter(r => !r.assignmentId);
  else rs = rs.filter(r => r.assignmentId === f);
  rs.sort((a, b) => b.score - a.score);
  const scores = rs.map(r => r.score);
  const group = weakAreas(mergeStats(rs, 'byType'), 0.75);
  return `
  <div class="card config">
    <div class="field"><label>Mostrar</label><select onchange="App.setGradeFilter(this.value)">
      <option value="assigned" ${f === 'assigned' ? 'selected' : ''}>Todas las prácticas programadas</option>
      ${as.map(a => `<option value="${a.id}" ${f === a.id ? 'selected' : ''}>${esc(a.title)}</option>`).join('')}
      <option value="free" ${f === 'free' ? 'selected' : ''}>Prácticas libres de los estudiantes</option>
    </select></div>
    <div class="row gap wrap grow end">
      <div class="mini-stat"><b>${rs.length}</b><small>entregas</small></div>
      <div class="mini-stat"><b>${scores.length ? avg(scores) : '—'}</b><small>promedio</small></div>
      <div class="mini-stat"><b>${scores.length ? Math.max(...scores) : '—'}</b><small>más alta</small></div>
      <div class="mini-stat"><b>${scores.filter(s => s >= PASS).length}/${scores.length}</b><small>aprobados</small></div>
    </div>
  </div>
  ${group.length ? `<div class="hint"><b>💡 Para reforzar en clase:</b> ${group.map(w => `${TYPE_LABEL[w.key]} (${pct(w.c, w.t)}% de aciertos)`).join(' · ')}</div>` : ''}
  <div class="card">
    ${rs.length ? `<table class="table"><thead><tr><th>Estudiante</th><th>Práctica</th><th>Fecha</th><th>Aciertos</th><th>Nota</th><th>Debe mejorar</th><th></th></tr></thead><tbody>
      ${rs.map(r => `<tr><td><span class="avatar sm">${esc(r.student[0])}</span> <b>${esc(r.student)}</b></td><td>${esc(r.title)}</td><td>${fmtDate(r.date)}</td>
        <td>${r.correct}/${r.total}</td><td>${scorePill(r.score)}</td><td>${weakChips(r)}</td>
        <td><button class="btn ghost sm" onclick="App.teacherResult('${r.id}')">Detalle</button></td></tr>`).join('')}
    </tbody></table>` : '<p class="muted">Todavía no hay entregas para esta selección.</p>'}
  </div>`;
}

/* =========================================================
   ACCIONES
   ========================================================= */
const val = id => ($('#' + id)?.value || '').trim();
function readMcq(p) {
  const q = val(p + '-q'), a = val(p + '-a');
  const d = [val(p + '-d1'), val(p + '-d2'), val(p + '-d3')].filter(Boolean);
  if (!q && !a) return null;
  if (!q || !a || d.length < 1) return 'error';
  return { q, a, d };
}

const App = {
  setLanguage(lang) {
    if (!LANGUAGES[lang]) return;
    currentLang = lang;
    LS.set('language', lang);
    applyDocumentLanguage();
    applyModuleTranslations();
    render();
  },
  login(role) {
    const roleLabel = role === 'student' ? t('student') : t('teacher');
    const alternateRole = role === 'student' ? t('teacher') : t('student');
    openModal(`<h3>${role === 'student' ? '👩‍🎓' : '👩‍🏫'} ${t('enterAs')} ${roleLabel}</h3>
      <p class="muted small">${t('enterName')} ${role === 'student' ? t('practiceAndGrades') : t('exams')}.</p>
      <div class="field"><label>${t('name')}</label><input id="login-name" placeholder="${role === 'student' ? t('enterNamePlaceholderStudent') : t('enterNamePlaceholderTeacher')}" onkeydown="if(event.key==='Enter')App.doLogin('${role}')"></div>
      <div class="role-switch">${t('areYou')} ${alternateRole}? <button class="link" onclick="App.login('${role === 'student' ? 'teacher' : 'student'}')">${t('switchHere')}</button></div>
      <div class="row end gap"><button class="btn ghost" onclick="closeModal()">${t('cancel')}</button><button class="btn primary" onclick="App.doLogin('${role}')">${t('enter')}</button></div>`);
    setTimeout(() => $('#login-name')?.focus(), 50);
  },
  doLogin(role) {
    const name = val('login-name');
    if (!name) { toast('Escribe tu nombre'); return; }
    LS.set('user', { name, role });
    closeModal();
    go(() => { state.tab = 'inicio'; state.ttab = 'resumen'; state.exam = null; state.result = null; });
  },
  logout() { localStorage.removeItem('ns_user'); go(() => { state.exam = null; state.result = null; state.preview = null; }); },
  home() {
    if (state.exam) { App.quitExam(); return; }
    go(() => { state.result = null; });
  },
  setTab(t) { state.tab = t; render(); },
  setTTab(t) { state.ttab = t; render(); },
  setUpTab(t) { state.upTab = t; render(); },

  /* ----- Estudiante ----- */
  startPractice(type, quick = false) {
    const topic = quick ? 'all' : ($('#p-topic')?.value || 'all');
    const count = quick ? 20 : +($('#p-count')?.value || 20);
    const types = type === 'mix' ? TYPES : [type];
    let qs = generateExam({ topic, count, types });
    if (qs.length < Math.min(count, 5) && topic !== 'all') {
      qs = [...qs, ...generateExam({ topic: 'all', count: count - qs.length, types })];
      toast('Pocas preguntas de este tema: se añadieron de otros temas.');
    }
    if (!qs.length) { toast('No hay preguntas disponibles.'); return; }
    const title = type === 'mix' ? 'Simulacro completo' : 'Práctica de ' + TYPE_LABEL[type];
    state.retry = { kind: 'practice', type, topic, count };
    App._start({ title: topic === 'all' ? title : `${title} · ${topic}`, topic, questions: qs });
  },
  startAssignment(id) {
    const a = getAssignments().find(x => x.id === id);
    if (!a) return;
    state.retry = null;
    App._start({ title: a.title, topic: a.topic, assignmentId: a.id, questions: JSON.parse(JSON.stringify(a.questions)) });
  },
  practiceMaterial(id) {
    const m = getMaterials().find(x => x.id === id);
    const qs = generateFromMaterial(m, 15);
    if (qs.length < 3) { toast('El material es muy corto. Agrega más oraciones o vocabulario (palabra = significado).'); return; }
    state.retry = { kind: 'material', id };
    App._start({ title: 'Mi material · ' + m.name, topic: m.name, questions: qs });
  },
  _start(exam) {
    go(() => { state.exam = { ...exam, answers: {}, plays: {}, idx: 0 }; state.result = null; });
  },
  retry() {
    const r = state.retry;
    const title = state.result?.title;
    state.result = null;
    if (r.kind === 'material') App.practiceMaterial(r.id);
    else {
      const qs = generateExam({ topic: r.topic, count: r.count, types: r.type === 'mix' ? TYPES : [r.type] });
      App._start({ title: title || 'Práctica', topic: r.topic, questions: qs });
    }
  },
  choose(i) {
    const ex = state.exam, q = ex.questions[ex.idx];
    ex.answers[ex.idx] = q.options[i];
    render();
  },
  addTile(k) { const ex = state.exam; (ex.answers[ex.idx] = ex.answers[ex.idx] || []).push(k); render(); },
  removeTile(pos) { state.exam.answers[state.exam.idx].splice(pos, 1); render(); },
  resetTiles() { state.exam.answers[state.exam.idx] = []; render(); },
  goto(i) {
    const ex = state.exam;
    if (i < 0 || i >= ex.questions.length) return;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    ex.idx = i;
    render();
  },
  play(rate = 0.9) {
    const ex = state.exam, q = ex.questions[ex.idx];
    ex.plays[ex.idx] = (ex.plays[ex.idx] || 0) + 1;
    if (q.audioUrl) { const a = new Audio(q.audioUrl); a.playbackRate = rate < 0.9 ? 0.75 : 1; a.play(); }
    else speak(q.script, rate);
    render();
  },
  playWord(rate = 0.8) { const q = state.exam.questions[state.exam.idx]; speak(q.answer, rate); },
  mic() {
    const fb = $('#mic-fb');
    if (!SR) { toast('Usa Chrome o Edge para el reconocimiento de voz.'); return; }
    const chosen = state.exam.answers[state.exam.idx];
    if (!chosen) { toast('Primero elige la palabra que escuchaste.'); return; }
    const r = new SR();
    r.lang = 'en-US'; r.maxAlternatives = 5; r.interimResults = false;
    fb.textContent = '🎙️ Escuchando… di: “' + chosen + '”';
    r.onresult = e => {
      const alts = [...e.results[0]].map(a => norm(a.transcript));
      const ok = alts.some(a => a.split(' ').includes(norm(chosen)) || a === norm(chosen));
      fb.innerHTML = ok ? `<span class="good-text">✓ ¡Bien pronunciado! Se entendió “${esc(chosen)}”.</span>` : `<span class="bad-text">Se entendió “${esc(alts[0])}”. Escucha de nuevo e inténtalo otra vez.</span>`;
    };
    r.onerror = e => { fb.textContent = e.error === 'not-allowed' ? 'Permite el uso del micrófono para practicar.' : 'No se pudo escuchar. Intenta de nuevo.'; };
    r.start();
  },
  quitExam() {
    confirmBox('¿Salir de la práctica?', 'Perderás las respuestas de esta práctica.', 'Salir', () => go(() => { state.exam = null; if ('speechSynthesis' in window) speechSynthesis.cancel(); }));
  },
  finish() {
    const ex = state.exam;
    const missing = ex.questions.filter((_, i) => !isAnswered(ex.answers[i])).length;
    if (missing) confirmBox('¿Finalizar ahora?', `Tienes ${missing} pregunta(s) sin responder. Se contarán como incorrectas.`, 'Finalizar y calificar', App._submit);
    else App._submit();
  },
  _submit() {
    const ex = state.exam;
    const r = gradeExam(ex, getUser().name);
    const all = getResults();
    all.push(r);
    saveResults(all);
    go(() => { state.result = r; state.exam = null; });
  },
  openResult(id) { const r = getResults().find(x => x.id === id); if (r) go(() => { state.result = r; state.retry = null; }); },
  closeResult() { go(() => { state.result = null; }); },
  loadFile(input, target) {
    const f = input.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => { $('#' + target).value = reader.result; if (!val('m-name')) $('#m-name').value = f.name.replace(/\.[^.]+$/, ''); };
    reader.readAsText(f);
  },
  saveMaterial() {
    const name = val('m-name') || 'Mi material';
    const text = val('m-text');
    if (text.split(/\s+/).length < 8) { toast('Agrega más texto a tu material.'); return; }
    const mats = getMaterials();
    mats.unshift({ id: uid(), owner: getUser().name, name, text, createdAt: new Date().toISOString() });
    if (saveMaterials(mats)) { toast('Material guardado ✓'); render(); }
  },
  deleteMaterial(id) { saveMaterials(getMaterials().filter(m => m.id !== id)); render(); },

  /* ----- Docente ----- */
  addReading() {
    const title = val('r-title'), topic = val('r-topic'), text = val('r-text');
    const qs = ['r1', 'r2', 'r3'].map(readMcq);
    if (qs.includes('error')) { toast('Cada pregunta necesita: pregunta, respuesta correcta y al menos 1 distractor.'); return; }
    const questions = qs.filter(Boolean);
    if (!title || !topic || !text || !questions.length) { toast('Completa título, tema, texto y al menos una pregunta.'); return; }
    const c = getCustom(); c.readings.push({ id: uid(), title, topic, text, questions });
    if (saveCustom(c)) { toast('Lectura guardada ✓'); render(); }
  },
  addVocab() {
    const topic = val('v-topic');
    const items = val('v-text').split(/\r?\n/).map(l => l.split('=').map(s => s.trim())).filter(p => p[0] && p[1])
      .map(([word, meaning, def]) => ({ id: uid(), topic, word, meaning, def: def || '' }));
    if (!topic || !items.length) { toast('Escribe el tema y al menos una línea "palabra = significado".'); return; }
    const c = getCustom(); c.vocab.push(...items);
    if (saveCustom(c)) { toast(`${items.length} palabra(s) guardada(s) ✓`); render(); }
  },
  addAudio() {
    const topic = val('a-topic'), script = val('a-script'), m = readMcq('a');
    const file = $('#a-file').files[0];
    if (!topic || !m || m === 'error' || (!script && !file)) { toast('Completa tema, audio o guion, pregunta, respuesta y distractores.'); return; }
    const save = audioUrl => {
      const c = getCustom(); c.audios.push({ id: uid(), topic, script, audioUrl, ...m });
      if (saveCustom(c)) { toast('Audio guardado ✓'); render(); }
    };
    if (file) {
      if (file.size > 1.5 * 1024 * 1024) { toast('El audio supera 1.5 MB. Usa un archivo más corto o solo el guion.'); return; }
      const reader = new FileReader(); reader.onload = () => save(reader.result); reader.readAsDataURL(file);
    } else save(null);
  },
  addQuestion() {
    const topic = val('q-topic'), type = val('q-type'), m = readMcq('q');
    if (!topic || !m || m === 'error') { toast('Completa tema, pregunta, respuesta y al menos un distractor.'); return; }
    const c = getCustom(); c.questions.push({ id: uid(), topic, type, ...m });
    if (saveCustom(c)) { toast('Pregunta guardada ✓'); render(); }
  },
  delCustom(kind, id) { const c = getCustom(); c[kind] = c[kind].filter(x => x.id !== id); saveCustom(c); render(); },
  generate() {
    const types = [...document.querySelectorAll('.g-type:checked')].map(x => x.value);
    if (!types.length) { toast('Elige al menos un módulo.'); return; }
    const topic = val('g-topic'), count = Math.max(5, Math.min(40, +val('g-count') || 20));
    state.preview = {
      title: val('g-title') || `Práctica · ${topic === 'all' ? 'Repaso general' : topic}`,
      topic, count, types, dueDate: val('g-due'), questions: generateExam({ topic, count, types })
    };
    render();
  },
  publish() {
    const p = state.preview;
    if (!p || !p.questions.length) { toast('No hay preguntas para publicar.'); return; }
    const as = getAssignments();
    as.unshift({ id: uid(), title: p.title, topic: p.topic, dueDate: p.dueDate, createdAt: new Date().toISOString(), questions: p.questions });
    if (saveAssignments(as)) { state.preview = null; toast('Práctica publicada para todos los estudiantes ✓'); go(() => { state.ttab = 'practicas'; }); }
  },
  delAssignment(id) {
    confirmBox('¿Eliminar práctica?', 'Los estudiantes ya no la verán. Las notas registradas se conservan.', 'Eliminar', () => { saveAssignments(getAssignments().filter(a => a.id !== id)); render(); });
  },
  viewGrades(id) { state.gradeFilter = id; state.ttab = 'notas'; render(); },
  setGradeFilter(v) { state.gradeFilter = v; render(); },
  teacherResult(id) { const r = getResults().find(x => x.id === id); if (r) openModal(`<div class="row end"><button class="btn ghost sm" onclick="closeModal()">✕ Cerrar</button></div>${resultDetail(r)}`, true); }
};
window.App = App;
window.closeModal = closeModal;

/* ---------------- Inicio ---------------- */
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
applyDocumentLanguage();
applyModuleTranslations();
seed();
render();
