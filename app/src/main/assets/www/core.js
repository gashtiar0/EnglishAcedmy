/* ===================== CORE: state, speech, network, router, helpers ===================== */
const A = window.Android || null;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const kuNum = n => String(n);

/* ---------- state ---------- */
const DEFAULT_STATE = {
  v: 1, name: '', xp: 0, xpByDay: {}, streak: 0, lastDay: '', bestStreak: 0, goal: 30, accent: 'en-US', rate: 0.95,
  theme: 'dark', showKu: true, onboarded: false, level: 'A1', current: 'a1-1',
  unitSteps: {}, // unitId -> {dlg:1, sent:1, words:1, role:1, test:score}
  srs: {},       // key -> {en, ku, due, ivl, ease, reps, lapses}
  saved: [],     // [{en, ku}]
  grammarDone: {}, storiesRead: {}, scenariosDone: {}, soundsDone: {},
  stats: { lessons: 0, speaks: 0, goodSpeaks: 0, calls: 0, duels: 0, reels: 0, games: 0, camera: 0, words: 0, correct: 0, answered: 0, online: 0 },
  quests: { day: '', list: [] }, daily: { day: '', steps: [] }, ach: {}, certs: {}, mistakesLog: {},
  reminder: { on: true, h: 20, m: 0 }, calls: false, gameBest: 0, quizBest: 0
};
let S;
function loadState() {
  let raw = '';
  try { raw = A ? A.loadState() : localStorage.getItem('ea_state') || ''; } catch (e) {}
  try { S = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), raw ? JSON.parse(raw) : {}); }
  catch (e) { S = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
  S.stats = Object.assign({}, DEFAULT_STATE.stats, S.stats || {});
}
let saveT = 0;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    const s = JSON.stringify(S);
    try { if (A) A.saveState(s); else localStorage.setItem('ea_state', s); } catch (e) {}
  }, 250);
}

/* ---------- XP, streak, quests ---------- */
function addXP(n) {
  const d = today();
  if (S.doubleDay === d) n *= 2; // double-XP day from the daily wheel
  S.xp += n; S.xpByDay[d] = (S.xpByDay[d] || 0) + n;
  touchStreak();
  questProgress('xp', n);
  checkAchievements();
  save();
}
function touchStreak() {
  const d = today();
  if (S.lastDay === d) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  S.streak = (S.lastDay === today(y)) ? S.streak + 1 : 1;
  S.lastDay = d;
  S.bestStreak = Math.max(S.bestStreak, S.streak);
}
function streakAlive() {
  const y = new Date(); y.setDate(y.getDate() - 1);
  if (S.lastDay !== today() && S.lastDay !== today(y) && S.streak > 0) {
    // a streak freeze (won on the daily wheel) saves one missed day
    const y2 = new Date(); y2.setDate(y2.getDate() - 2);
    if ((S.freezes || 0) > 0 && S.lastDay === today(y2)) { S.freezes--; S.lastDay = today(y); setTimeout(() => toast('❄️ پاراستنی زنجیرە بەکارهات — زنجیرەکەت پارێزرا!', 3500), 1200); save(); }
    else S.streak = 0;
  }
}
// deterministic random for "content of the day / week" (same for the whole day, new every day)
function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function dayNum() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5); }
function seededPick(arr, rnd) { return arr[Math.floor(rnd() * arr.length)]; }
const QUEST_POOL = [
  { id: 'xp', t: '{n} XP کۆبکەرەوە', n: 50, icon: '⭐' },
  { id: 'lesson', t: '{n} وانە تەواو بکە', n: 2, icon: '📘' },
  { id: 'speak', t: '{n} ڕستە بە دەنگ بڵێ', n: 8, icon: '🎙️' },
  { id: 'review', t: '{n} وشە دووبارە بکەرەوە', n: 10, icon: '🔁' },
  { id: 'reels', t: '{n} ڕیل ببینە', n: 10, icon: '🎬' },
  { id: 'perfect', t: 'وانەیەک بێ هەڵە تەواو بکە', n: 1, icon: '💎' },
  { id: 'game', t: 'یارییەکی دەنگی بکە', n: 1, icon: '🎮' }
];
function ensureQuests() {
  if (S.quests.day === today()) return;
  const qs = shuffle(QUEST_POOL.filter(q => q.id !== 'xp')).slice(0, 2);
  S.quests = { day: today(), list: [QUEST_POOL[0], ...qs].map(q => ({ id: q.id, n: q.n, p: 0, done: false })) };
  save();
}
function questProgress(id, n = 1) {
  ensureQuests();
  for (const q of S.quests.list) {
    if (q.id === id && !q.done) {
      q.p = Math.min(q.n, q.p + n);
      if (q.p >= q.n) { q.done = true; setTimeout(() => { toast('🎯 ئەرکێکی ڕۆژانە تەواو بوو! +10 XP'); S.xp += 10; save(); }, 600); }
    }
  }
}

/* ---------- achievements ---------- */
const ACH = [
  ['first', '🌱', 'یەکەم وانە', () => S.stats.lessons >= 1],
  ['s3', '🔥', '٣ ڕۆژ لەسەر یەک', () => S.bestStreak >= 3],
  ['s7', '⚡', 'هەفتەیەکی تەواو', () => S.bestStreak >= 7],
  ['s30', '🏆', '٣٠ ڕۆژ لەسەر یەک', () => S.bestStreak >= 30],
  ['xp100', '⭐', '١٠٠ XP', () => S.xp >= 100],
  ['xp1000', '🌟', '١٠٠٠ XP', () => S.xp >= 1000],
  ['xp5000', '💫', '٥٠٠٠ XP', () => S.xp >= 5000],
  ['w50', '📚', '٥٠ وشە فێربووم', () => Object.keys(S.srs).length >= 50],
  ['w200', '🧠', '٢٠٠ وشە و ڕستە', () => Object.keys(S.srs).length >= 200],
  ['speak', '🎙️', 'قسەکەری بەتوانا (٩٠٪+)', () => S.stats.goodSpeaks >= 1],
  ['speak50', '🗣️', '٥٠ ڕستە بە دەنگ', () => S.stats.speaks >= 50],
  ['call', '📞', 'یەکەم پەیوەندی', () => S.stats.calls >= 1],
  ['duel', '⚔️', 'یەکەم جەنگ', () => S.stats.duels >= 1],
  ['game', '🎮', 'یاریزانی دەنگی', () => S.stats.games >= 1],
  ['camera', '📷', 'کامێرای جادوویی', () => S.stats.camera >= 1],
  ['reels', '🎬', '٥٠ ڕیل', () => S.stats.reels >= 50],
  ['story', '📖', 'خوێنەری چیرۆک', () => Object.keys(S.storiesRead).length >= 1],
  ['grammar', '🧩', '٥ وانەی ڕێزمان', () => Object.keys(S.grammarDone).length >= 5],
  ['online', '🌐', 'گەڕۆکی ئۆنلاین', () => S.stats.online >= 5],
  ['cert', '🎓', 'یەکەم بڕوانامە', () => Object.keys(S.certs).length >= 1]
];
function checkAchievements() {
  for (const [id, e, t, f] of ACH) {
    if (!S.ach[id] && f()) { S.ach[id] = today(); setTimeout(() => { toast(e + ' دەستکەوتی نوێ: ' + t); confetti(); }, 900); }
  }
}

/* ---------- SRS (SM-2 lite) ---------- */
function srsKey(en) { return en.toLowerCase().replace(/[^a-z0-9' ]/g, '').trim(); }
function srsAdd(en, ku, extra) {
  const k = srsKey(en);
  if (!k || S.srs[k]) return;
  S.srs[k] = Object.assign({ en, ku, due: Date.now() + 6 * 3600e3, ivl: 0, ease: 2.5, reps: 0, lapses: 0 }, extra || {});
  S.stats.words = Object.keys(S.srs).length;
}
function srsGrade(en, good) {
  const c = S.srs[srsKey(en)];
  if (!c) return;
  if (good) {
    c.reps++;
    c.ivl = c.reps === 1 ? 1 : c.reps === 2 ? 3 : Math.round(c.ivl * c.ease);
    c.ease = Math.min(3, c.ease + 0.05);
  } else {
    c.lapses++; c.reps = 0; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2);
  }
  c.due = Date.now() + (c.ivl ? c.ivl * 864e5 : 10 * 60e3);
  questProgress('review');
}
function srsDue() { const n = Date.now(); return Object.values(S.srs).filter(c => c.due <= n).sort((a, b) => a.due - b.due); }

/* ---------- text matching ---------- */
const NUMW = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 15: 'fifteen', 20: 'twenty', 30: 'thirty', 50: 'fifty', 100: 'hundred' };
function norm(s) {
  s = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
  s = s.replace(/\bcan't\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\blet's\b/g, 'let us')
       .replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'m\b/g, ' am').replace(/'ll\b/g, ' will')
       .replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would').replace(/\b(it|that|what|there|he|she|here|who|where)'s\b/g, '$1 is');
  s = s.replace(/\bcannot\b/g, 'can not').replace(/\bok\b|\bokay\b/g, 'okay').replace(/\bmr\b/g, 'mister');
  s = s.replace(/\d+/g, d => NUMW[d] || d);
  return s.replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function charSim(a, b) { if (a === b) return 1; const d = lev(a, b); return 1 - d / Math.max(a.length, b.length, 1); }
function sim(target, said) {
  const t = norm(target).split(' ').filter(Boolean), s = norm(said).split(' ').filter(Boolean);
  if (!t.length) return 0;
  // word-level edit distance with fuzzy word equality
  const m = t.length, n = s.length;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      const cs = charSim(t[i - 1], s[j - 1]);
      const sub = cs >= 0.8 ? (1 - cs) : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + sub);
    }
    prev = cur;
  }
  return Math.max(0, 1 - prev[n] / Math.max(m, 1));
}
function bestSim(target, alts) { let best = 0, txt = alts[0] || ''; for (const a of alts) { const v = sim(target, a); if (v > best) { best = v; txt = a; } } return { score: best, text: txt }; }
function markWords(target, said) {
  const s = new Set(norm(said).split(' '));
  return target.split(/(\s+)/).map(w => {
    if (/^\s+$/.test(w)) return w;
    const n = norm(w); if (!n) return esc(w);
    const ok = n.split(' ').every(x => s.has(x) || [...s].some(y => charSim(x, y) >= 0.8));
    return '<span class="' + (ok ? 'wgood' : 'wbad') + '">' + esc(w) + '</span>';
  }).join('');
}

/* ---------- speech out ---------- */
let ttsSeq = 0; const ttsWait = {};
window.__ttsDone = id => { const f = ttsWait[id]; if (f) { delete ttsWait[id]; f(); } };
window.__ttsReady = ok => { if (!ok) toast('دەنگی ئینگلیزی (TTS) ئامادە نییە — لە ڕێکخستنی مۆبایل Google TTS دابمەزرێنە'); };
function speak(text, o = {}) {
  return new Promise(res => {
    const id = 't' + (++ttsSeq);
    const rate = (o.rate || S.rate || 1) * (o.slow ? 0.6 : 1);
    const pitch = o.pitch || 1;
    const guard = setTimeout(() => window.__ttsDone(id), 1500 + text.length * 110 / rate);
    ttsWait[id] = () => { clearTimeout(guard); res(); };
    const g = o.gender || '';
    if (A) {
      try {
        if (g && A.speakAs) A.speakAs(text, o.accent || S.accent, rate, 1, id, g); // real male/female voice
        else A.speak(text, o.accent || S.accent, rate, pitch, id);
      } catch (e) { window.__ttsDone(id); }
    }
    else if (window.speechSynthesis) {
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text); u.lang = o.accent || S.accent; u.rate = rate; u.pitch = g === 'm' ? 0.8 : g === 'f' ? 1.2 : pitch;
        u.onend = () => window.__ttsDone(id); speechSynthesis.speak(u);
      } catch (e) { window.__ttsDone(id); }
    }
  });
}
function genderOf(name) { return (window.FEMALE && FEMALE.has(String(name))) ? 'f' : 'm'; }
// voice for speaker w of a pair: if both speakers share a gender, the second one gets a different voice
function voiceFor(who, w) { const g = genderOf(who[w]); return (w === 1 && who.length > 1 && genderOf(who[0]) === g) ? g + '2' : g; }
function stopSpeak() { try { A ? A.stopSpeak() : speechSynthesis && speechSynthesis.cancel(); } catch (e) {} for (const k in ttsWait) window.__ttsDone(k); }

/* ---------- speech in ---------- */
let speechCb = null;
window.__speech = (type, data) => { if (speechCb) speechCb(type, data); };
function listen(onPartial) {
  return new Promise(res => {
    stopSpeak();
    if (!A) { // browser test fallback
      const t = prompt('🎙️ (test) Type what you would say:') || '';
      return res({ ok: !!t, alts: t ? [t] : [], err: t ? '' : 'nomatch' });
    }
    let done = false;
    const finish = r => { if (done) return; done = true; speechCb = null; clearTimeout(guard); res(r); };
    const guard = setTimeout(() => { try { A.stopListen(); } catch (e) {} finish({ ok: false, alts: [], err: 'timeout' }); }, 15000);
    speechCb = (type, data) => {
      if (type === 'partial' && onPartial) onPartial(data);
      else if (type === 'rms' && onPartial && onPartial.rms) onPartial.rms(data);
      else if (type === 'result') { let a = []; try { a = JSON.parse(data); } catch (e) {} finish({ ok: a.length > 0, alts: a, err: '' }); }
      else if (type === 'error') finish({ ok: false, alts: [], err: data });
    };
    try { A.listen(S.accent); } catch (e) { finish({ ok: false, alts: [], err: 'exception' }); }
  });
}
function stopListen() { try { A && A.stopListen(); } catch (e) {} }
function speechErrText(e) {
  return ({ permission: 'ڕێگەی مایکرۆفۆن نەدراوە', nomatch: 'هیچ دەنگێک نەبیسترا، دووبارە هەوڵبدەرەوە', network: 'بۆ ناسینەوەی دەنگ ئینتەرنێت یان پاکەتی دەنگی ئۆفلاین (Google) پێویستە', unavailable: 'ناسینەوەی دەنگ لەسەر ئەم مۆبایلە نییە — ئەپی Google دابمەزرێنە', timeout: 'کاتەکە تەواو بوو' })[e] || 'هەڵەیەک ڕوویدا، دووبارە هەوڵبدەرەوە';
}

/* ---------- network (native, falls back to fetch) ---------- */
let httpSeq = 0; const httpWait = {};
window.__http = (id, ok, body) => { const f = httpWait[id]; if (f) { delete httpWait[id]; f(ok ? body : null); } };
function online() { try { return A ? A.isOnline() : navigator.onLine; } catch (e) { return false; } }
function httpGet(url, accept = 'application/json') {
  return new Promise(res => {
    if (!A) { fetch(url, { headers: { Accept: accept } }).then(r => r.ok ? r.text() : null).then(res).catch(() => res(null)); return; }
    const id = 'h' + (++httpSeq);
    const guard = setTimeout(() => window.__http(id, false, ''), 20000);
    httpWait[id] = b => { clearTimeout(guard); res(b); };
    try { A.httpGet(url, id, accept); } catch (e) { window.__http(id, false, ''); }
  });
}
function httpReq(url, { method = 'GET', body = '', headers = {} } = {}) {
  return new Promise(res => {
    if (!A || !A.httpRequest) { fetch(url, { method, headers, body: method === 'POST' ? body : undefined }).then(r => r.ok ? r.text() : null).then(res).catch(() => res(null)); return; }
    const id = 'h' + (++httpSeq);
    const guard = setTimeout(() => window.__http(id, false, ''), 25000);
    httpWait[id] = b => { clearTimeout(guard); res(b); };
    try { A.httpRequest(url, id, method, body, JSON.stringify(headers)); } catch (e) { window.__http(id, false, ''); }
  });
}
async function httpJSON(url, accept) { const t = await httpGet(url, accept); if (!t) return null; try { return JSON.parse(t); } catch (e) { return null; } }
const NET_CACHE = {};
async function translate(text, from = 'en', to = 'ckb') {
  const key = from + to + text;
  if (NET_CACHE[key]) return NET_CACHE[key];
  // 1) Google public endpoint
  const j = await httpJSON('https://translate.googleapis.com/translate_a/single?client=gtx&sl=' + from + '&tl=' + to + '&dt=t&q=' + encodeURIComponent(text));
  let out = null;
  if (j && Array.isArray(j[0])) out = j[0].map(x => x && x[0]).filter(Boolean).join('');
  // 2) fallback MyMemory
  if (!out) {
    const m = await httpJSON('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(text) + '&langpair=' + from + '|' + (to === 'ckb' ? 'ckb' : to));
    if (m && m.responseData && m.responseData.translatedText && m.responseStatus == 200) out = m.responseData.translatedText;
  }
  if (out) { NET_CACHE[key] = out; S.stats.online++; save(); }
  return out;
}

/* ---------- UI helpers ---------- */
function toast(msg, ms = 2200) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), ms);
}
function confetti(n = 70) {
  const cols = ['#6366F1', '#8B5CF6', '#EC4899', '#FBBF24', '#22C55E', '#06B6D4'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i'); c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = pick(cols);
    c.style.animationDuration = (1.6 + Math.random() * 1.8) + 's'; c.style.animationDelay = Math.random() * .4 + 's';
    c.style.borderRadius = Math.random() > .5 ? '50%' : '2px';
    document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
  }
}
let actx = null;
function sfx(kind) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { ok: [[660, 0], [990, .09]], bad: [[220, 0], [180, .12]], pop: [[880, 0]], win: [[523, 0], [659, .1], [784, .2], [1047, .3]], tick: [[1200, 0]] }[kind] || [[440, 0]];
    for (const [f, t] of notes) {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === 'bad' ? 'sawtooth' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, actx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.08 : 0.18, actx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t + 0.18);
      o.connect(g); g.connect(actx.destination); o.start(actx.currentTime + t); o.stop(actx.currentTime + t + 0.2);
    }
  } catch (e) {}
  if (kind === 'bad') vib(120);
}
function vib(ms) { try { A && A.vibrate(ms); } catch (e) {} }
function sheet(html, onMount) {
  closeSheet();
  const bg = document.createElement('div'); bg.className = 'sheet-bg'; bg.id = 'sheetbg'; bg.onclick = closeSheet;
  const sh = document.createElement('div'); sh.className = 'sheet'; sh.id = 'sheet'; sh.innerHTML = '<div class="grab"></div>' + html;
  document.body.append(bg, sh); onMount && onMount(sh);
}
function closeSheet() { $('#sheetbg') && $('#sheetbg').remove(); $('#sheet') && $('#sheet').remove(); }

/* tap-a-word: wraps English words so the user can tap to see the meaning */
function tapWords(en) {
  return en.split(/(\s+)/).map(w => /^\s+$/.test(w) ? w : '<span class="tapw" data-w="' + esc(w) + '">' + esc(w) + '</span>').join('');
}
document.addEventListener('click', e => {
  const t = e.target.closest('.tapw'); if (!t) return;
  e.stopPropagation(); wordPopup(t.dataset.w.replace(/[^A-Za-z'-]/g, ''));
});
async function wordPopup(w) {
  if (!w) return;
  speak(w);
  const hit = DICT_INDEX().find(d => norm(d.en) === norm(w)) || DICT_INDEX().find(d => norm(d.en).split(' ')[0] === norm(w) && d.en.split(' ').length === 1);
  sheet('<div class="row between"><div class="en" style="font-size:28px;font-weight:800">' + esc(w) + '</div><button class="iconbtn" id="pp-s">🔊</button></div>' +
    '<div id="pp-ku" style="font-size:20px;margin:8px 0">' + (hit ? esc(hit.ku) : '<span class="muted small">...</span>') + '</div>' +
    '<div class="row" style="margin-top:12px"><button class="btn sm ghost grow" id="pp-save">⭐ پاشەکەوتکردن</button><button class="btn sm grow" id="pp-more">📖 زیاتر</button></div><button class="btn sm royal" id="pp-vid" style="margin-top:8px">🎬 بیبیستە لە ڤیدیۆ و فیلمەکاندا</button>',
    sh => {
      $('#pp-s', sh).onclick = () => speak(w);
      $('#pp-save', sh).onclick = () => { const ku = $('#pp-ku', sh).textContent; saveWord(w, ku); closeSheet(); };
      $('#pp-more', sh).onclick = () => { closeSheet(); go('word', { en: w, ku: hit ? hit.ku : '' }); };
      $('#pp-vid', sh).onclick = () => { closeSheet(); go('wordfind', { q: w }); };
    });
  if (!hit) {
    const tr = online() ? await translate(w) : null;
    const el = $('#pp-ku'); if (el) el.innerHTML = tr ? esc(tr) : '<span class="muted small">لە فەرهەنگی ئۆفلایندا نییە — بۆ وەرگێڕان ئینتەرنێت پێویستە</span>';
  }
}
function saveWord(en, ku) {
  if (!S.saved.find(x => x.en.toLowerCase() === en.toLowerCase())) S.saved.unshift({ en, ku, t: Date.now() });
  srsAdd(en, ku); save(); toast('⭐ پاشەکەوت کرا و چووە ناو دووبارەکردنەوە');
}

/* ---------- dictionary index (offline) ---------- */
let _dict = null;
function DICT_INDEX() {
  if (_dict) return _dict;
  const d = [], seen = new Set();
  const add = (en, ku, src, ex) => { const k = en.toLowerCase(); if (seen.has(k)) return; seen.add(k); d.push({ en, ku, src, ex }); };
  for (const u of UNITS) { for (const w of u.w) add(w[0], w[1], u.title); }
  for (const v of IRREGULAR) add(v[0], v[3] + ' — ' + v[1] + ' / ' + v[2], 'فرمانی نائاسایی');
  for (const p of PHRASAL) add(p[0], p[1], 'Phrasal verb', p[2]);
  for (const p of IDIOMS) add(p[0], p[1], 'Idiom', p[2]);
  for (const p of AMERICAN) add(p[0], p[3], 'ئەمریکی', p[2]);
  for (const k in CAMERA_KU) add(k.toLowerCase(), CAMERA_KU[k], 'وشە');
  for (const u of UNITS) { for (const l of u.d) add(l[1], l[2], 'ڕستە: ' + u.title); for (const p of u.p) add(p[0], p[1], 'ڕستە: ' + u.title); }
  return (_dict = d);
}
function allSentences(level) {
  const out = [];
  for (const u of UNITS) {
    if (level && u.level !== level) continue;
    for (const l of u.d) out.push({ en: l[1], ku: l[2], u: u.id });
    for (const p of u.p) out.push({ en: p[0], ku: p[1], u: u.id });
  }
  return out;
}
function allWords(level) {
  const out = [];
  for (const u of UNITS) { if (level && u.level !== level) continue; for (const w of u.w) out.push({ en: w[0], ku: w[1], e: w[2], u: u.id }); }
  return out;
}
function unitById(id) { return UNITS.find(u => u.id === id); }
function levelIndex(l) { return LEVELS.findIndex(x => x.id === l); }
function levelColor(l) { return (LEVELS.find(x => x.id === l) || {}).color || '#6366F1'; }

/* ---------- router ---------- */
const ROUTES = {};
const stack = [];
let cleanup = null;
function route(name, fn) { ROUTES[name] = fn; }
function go(name, params = {}, opts = {}) {
  if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
  stopSpeak(); stopListen(); closeSheet();
  if (!opts.replace && stack.length) stack[stack.length - 1].scroll = $('#screen').scrollTop;
  if (opts.root) stack.length = 0;
  if (opts.replace) stack.pop();
  stack.push({ name, params });
  render();
}
function back() {
  if ($('#sheet')) { closeSheet(); return true; }
  if (stack.length <= 1) { if (stack[0] && stack[0].name !== 'home' && !GATE) { go('home', {}, { root: true }); return true; } return false; }
  if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
  stopSpeak(); stopListen();
  stack.pop(); render(true);
  return true;
}
window.__back = back;
function render(restore) {
  const top = stack[stack.length - 1];
  const scr = $('#screen');
  scr.className = ''; scr.scrollTop = 0; document.body.classList.toggle('dark-only', ['videos','vplay','reels'].includes(top.name));
  const NAV = ['home', 'course', 'videos', 'practice', 'me'];
  $('#nav').classList.toggle('hide', !NAV.includes(top.name));
  $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.go === top.name));
  scr.innerHTML = '';
  const r = ROUTES[top.name] || ROUTES.home;
  cleanup = r(scr, top.params) || null;
  scr.firstElementChild && scr.firstElementChild.classList.add('fade-in');
  if (restore && top.scroll) scr.scrollTop = top.scroll;
}
function topbar(title, right = '') {
  return '<div class="topbar"><button class="back" onclick="back()">' + ic('chevron-right', 22) + '</button><h2>' + title + '</h2>' + right + '</div>';
}
