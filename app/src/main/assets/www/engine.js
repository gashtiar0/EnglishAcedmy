/* ===================== EXERCISE ENGINE ===================== */
// Item types: mcq, build, listen, dictation, speak, match, info
/* Smart distractors: wrong options must look close to the right one (same topic, same words, small changes),
   so the learner has to really understand — not just spot the only option that mentions "sister". */
const SWAP_GROUPS = [
  ['sister', 'brother', 'mother', 'father', 'son', 'daughter', 'wife', 'husband', 'friend', 'cousin', 'uncle', 'aunt', 'grandmother', 'grandfather'],
  ['his', 'her', 'their', 'my', 'your', 'our'], ['he', 'she'],
  ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'], ['morning', 'afternoon', 'evening', 'night'], ['today', 'tomorrow', 'yesterday'],
  ['how old', 'how much', 'how many', 'how long', 'how far'], ['what', 'where', 'when', 'who', 'why'],
  ['big', 'small'], ['old', 'new', 'young'], ['hot', 'cold'], ['cheap', 'expensive'], ['early', 'late'], ['long', 'short'], ['good', 'bad'], ['happy', 'sad', 'tired', 'hungry', 'busy'],
  ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'twelve', 'twenty', 'thirty'],
  ['coffee', 'tea', 'water', 'juice', 'milk'], ['bus', 'train', 'taxi', 'car', 'plane'], ['left', 'right'], ['before', 'after'],
  ['always', 'never', 'sometimes', 'usually', 'often'], ['like', 'love', 'hate', 'want', 'need'], ['buy', 'sell'], ['open', 'close'], ['come', 'go'],
  ['in', 'on', 'at', 'under'], ['doctor', 'teacher', 'engineer', 'student', 'nurse', 'driver'], ['school', 'hospital', 'market', 'office', 'bank', 'airport'],
  ['red', 'blue', 'green', 'black', 'white'], ['breakfast', 'lunch', 'dinner'], ['week', 'month', 'year'], ['room', 'house', 'apartment'], ['first', 'second', 'last'],
  ['can', "can't"], ['is', "isn't"], ['do', "don't"], ['will', "won't"], ['speak', 'read', 'write'], ['eat', 'drink'], ['give', 'take'], ['send', 'bring']
];
const GRAMMAR_SWAPS = [[/\bis\b/i, 'are'], [/\bare\b/i, 'is'], [/\bdoes\b/i, 'do'], [/\bdo\b/i, 'does'], [/\bwas\b/i, 'were'], [/\bwere\b/i, 'was'], [/\bhas\b/i, 'have'], [/\bhave\b/i, 'has'], [/\bdid\b/i, 'does'], [/\ban\b/i, 'a'], [/\bam\b/i, 'is'], [/\bthis\b/i, 'these'], [/\bthese\b/i, 'this'], [/\bmuch\b/i, 'many'], [/\bmany\b/i, 'much'], [/\bto\b/i, 'for'], [/\bfor\b/i, 'to']];
const KU_SWAPS = [['خوشک', 'دایک', 'باوک', 'کوڕ', 'کچ', 'مام', 'خاڵ'], ['ئەمڕۆ', 'سبەینێ', 'دوێنێ'], ['گەورە', 'بچووک'], ['قاوە', 'چا'], ['بەیانی', 'ئێوارە', 'شەو'], ['پاس', 'شەمەندەفەر'], ['چەپ', 'ڕاست'], ['گەرم', 'سارد'], ['هەرزان', 'گران'], ['هەمیشە', 'هەرگیز', 'هەندێکجار'], ['دوو', 'سێ', 'چوار', 'پێنج', 'شەش', 'حەوت', 'هەشت', 'نۆ', 'دە'], ['دکتۆر', 'ئەندازیار'], ['قوتابخانە', 'نەخۆشخانە'], ['کچ', 'کوڕ'], ['دەمەوێت', 'نامەوێت'], ['دەتوانم', 'ناتوانم'], ['هەیە', 'نییە'], ['بەیانیان', 'ئێواران'], ['نانی بەیانی', 'نانی نیوەڕۆ', 'نانی ئێوارە']];
const isKu = s => /[ێۆڵڕەیک]/.test(s) || (window.APP_LANG !== 'ar' && /[\u0600-\u06FF]/.test(s));
const isArT = s => window.APP_LANG === 'ar' && /[\u0600-\u06FF]/.test(s) && !isKu(s);
// Iraqi Arabic: words that are easy to confuse, so wrong options stay close to the right one
const AR_SWAPS = [['آني', 'انت', 'هو', 'هي', 'احنا'], ['اليوم', 'باچر', 'البارحة', 'هسه'], ['هواية', 'شوية'], ['اخ', 'اخت', 'ام', 'اب'], ['ابوي', 'امي', 'اخوي', 'اختي'], ['شنو', 'وين', 'شوكت', 'ليش', 'منو', 'شلون'],
  ['واحد', 'اثنين', 'ثلاثة', 'اربعة', 'خمسة', 'عشرة'], ['اريد', 'احب', 'اكدر'], ['يمين', 'يسار'], ['غالي', 'رخيص'], ['حار', 'بارد'], ['فرحان', 'زعلان', 'تعبان', 'مضوج'], ['اكو', 'ماكو'], ['زين', 'خوش', 'حلو'],
  ['الصبح', 'العصر', 'بالليل'], ['السوق', 'البيت', 'الشغل', 'الجامعة'], ['چاي', 'ماي', 'لبن'], ['اشتري', 'ابيع'], ['اروح', 'اجي'], ['صغير', 'چبير'], ['قريب', 'بعيد'], ['تعال', 'روح']];
const keepCase = (orig, rep) => orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase() ? rep.charAt(0).toUpperCase() + rep.slice(1) : rep;
const normO = s => String(s).toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, '').replace(/\s+/g, ' ').trim();
function nearVariants(s) {
  const out = [], ku = isKu(s) || isArT(s);
  if (ku) {
    const groups = isArT(s) ? AR_SWAPS : KU_SWAPS;
    // the word must start a word (and short words must also end it), so «دە» never matches inside «نەدەین»
    for (const g of groups) for (const w of g) { const re = new RegExp('(^|[\\s«(،])' + w + (w.length <= 3 ? '(?=$|[\\s.,!?،؟»)])' : '')); if (re.test(s)) shuffle(g.filter(x => x !== w)).slice(0, 2).forEach(r => out.push({ t: s.replace(re, '$1' + r), k: 'meaning' })); }
    return out;
  }
  for (const g of SWAP_GROUPS) for (const w of g) {
    const re = new RegExp('\\b' + w.replace(/'/g, "'") + '\\b', 'i'), m = s.match(re);
    if (m) shuffle(g.filter(x => x !== w)).slice(0, 2).forEach(r => out.push({ t: s.replace(re, keepCase(m[0], r)), k: 'meaning' }));
  }
  for (const [re, r] of GRAMMAR_SWAPS) { const m = s.match(re); if (m) out.push({ t: s.replace(re, keepCase(m[0], r)), k: 'grammar' }); }
  // word order mistake: swap two neighbouring words (not the first)
  const ws = s.split(' ');
  const js = []; for (let j = 1; j < ws.length - 1; j++) if (/^[a-z']+$/i.test(ws[j]) && /^[a-z']+$/i.test(ws[j + 1])) js.push(j);
  if (js.length) { const j = pick(js); const w2 = ws.slice(); [w2[j], w2[j + 1]] = [w2[j + 1], w2[j]]; out.push({ t: w2.join(' '), k: 'order' }); }
  return out;
}
function overlap(a, b) { const A = new Set(normO(a).split(' ')), B = new Set(normO(b).split(' ')); let i = 0; A.forEach(x => B.has(x) && i++); return i / Math.max(1, Math.min(A.size, B.size)) + (Math.abs(A.size - B.size) <= 2 ? .2 : 0); }
function distractors(correct, pool, n = 3, key = 'en', opts = {}) {
  const c = normO(correct), seen = new Set([c]), res = [];
  const add = t => { const k = normO(t); if (!t || seen.has(k)) return false; seen.add(k); res.push(t); return true; };
  const single = !String(correct).trim().includes(' ');
  if (!single && !opts.noVariants) {
    // 1-2 near variants (a changed key word is the best trap), then the most similar real sentences
    const v = shuffle(nearVariants(String(correct)));
    const meaning = v.filter(x => x.k === 'meaning'), other = v.filter(x => x.k !== 'meaning');
    for (const x of meaning) { if (res.length >= Math.min(2, n)) break; add(x.t); }
    for (const x of other) { if (res.length >= Math.min(2, n)) break; add(x.t); }
  }
  const sims = pool.map(x => x[key]).filter(Boolean).filter(t => isKu(t) === isKu(correct) && (single ? !String(t).trim().includes(' ') || String(t).split(' ').length <= 2 : true))
    .map(t => [t, single ? (String(t)[0] === String(correct)[0] ? .5 : 0) + (Math.abs(String(t).length - String(correct).length) <= 2 ? .4 : 0) + Math.random() * .4 : overlap(t, correct) + Math.random() * .15])
    .sort((a, b) => b[1] - a[1]).slice(0, 12);
  if (single) { const g = (isKu(correct) ? KU_SWAPS : SWAP_GROUPS).find(g => g.includes(String(correct).toLowerCase().trim())); if (g) shuffle(g.slice()).forEach(t => res.length < n && add(keepCase(String(correct), t))); }
  const good = sims.filter(x => single || x[1] >= .55);
  for (const [t] of shuffle(good.slice(0, 6))) { if (res.length >= n) break; add(t); }
  if (!single && !opts.noVariants) for (const x of shuffle(nearVariants(String(correct)))) { if (res.length >= n) break; add(x.t); }
  for (const [t] of sims) { if (res.length >= n) break; add(t); }
  for (const t of shuffle(pool.map(x => x[key]))) { if (res.length >= n) break; add(t); }
  return res.slice(0, n);
}
const EX = {
  // English sentence → choose Kurdish meaning
  meaning(s, pool) { return { type: 'mcq', q: 'ماناکەی چییە؟', en: s.en, say: s.en, choices: shuffle([s.ku, ...distractors(s.ku, pool, 3, 'ku')]), answer: s.ku, ku: s.ku, item: s }; },
  // Kurdish sentence → choose English
  translate(s, pool) { return { type: 'mcq', q: 'بە ' + (window.LNAME ? LNAME() : 'ئینگلیزی') + ' چۆن دەڵێیت؟', sub: s.ku, choices: shuffle([s.en, ...distractors(s.en, pool)]), answer: s.en, enChoices: true, item: s }; },
  build(s) {
    const words = s.en.split(' ');
    const extra = shuffle(['the', 'is', 'do', 'a', 'are', 'to', 'it', 'my', 'have', 'not'].filter(w => !words.map(x => x.toLowerCase()).includes(w))).slice(0, Math.min(3, Math.max(1, 8 - words.length)));
    return { type: 'build', q: 'ئەم ڕستەیە وەربگێڕە', sub: s.ku, answer: s.en, tiles: shuffle(words.concat(extra)), item: s };
  },
  listen(s, pool) { return { type: 'mcq', q: 'گوێ بگرە و هەڵبژێرە', audio: s.en, choices: shuffle([s.en, ...distractors(s.en, pool)]), answer: s.en, enChoices: true, ku: s.ku, item: s }; },
  dictation(s) { return { type: 'dictation', q: 'ئەوەی دەیبیستیت بینووسە', audio: s.en, answer: s.en, ku: s.ku, item: s }; },
  speak(s) { return { type: 'speak', q: 'ئەم ڕستەیە بە دەنگ بڵێ', en: s.en, answer: s.en, ku: s.ku, item: s }; },
  word(w, pool) { return { type: 'mcq', q: 'ئەم وشەیە چ مانایەک دەدات؟', en: w.en, emoji: w.e, say: w.en, choices: shuffle([w.ku, ...distractors(w.ku, pool, 3, 'ku')]), answer: w.ku, ku: w.ku, item: w }; },
  wordRev(w, pool) { return { type: 'mcq', q: 'کامیان واتای «' + w.ku + '» دەدات؟', emoji: w.e, choices: shuffle([w.en, ...distractors(w.en, pool)]), answer: w.en, enChoices: true, item: w }; },
  match(items) { return { type: 'match', q: 'جووتەکان لێک ببەستەوە', pairs: items.slice(0, 5).map(x => [x.en, x.ku]) }; },
  fill(g) { return { type: 'mcq', q: 'بۆشاییەکە پڕبکەرەوە', en: g[0], choices: shuffle(g[1].slice()), answer: g[1][g[2]], enChoices: true }; }
};

// Build a balanced practice set from sentences + words
function makeSet(sentences, words, opts = {}) {
  const sp = allSentences(), wp = allWords();
  const items = [];
  const ss = shuffle(sentences).slice(0, opts.sentences || 6), ww = shuffle(words).slice(0, opts.words || 4);
  ss.forEach((s, i) => {
    const kind = [EX.build, EX.listen, EX.translate, EX.speak, EX.meaning, EX.build, EX.dictation][i % 7];
    items.push(kind(s, sp));
  });
  ww.forEach((w, i) => items.push(i % 2 ? EX.wordRev(w, wp) : EX.word(w, wp)));
  if (ww.length >= 4 && !opts.noMatch) items.push(EX.match(ww));
  return opts.keepOrder ? items : shuffle(items).sort((a, b) => (a.type === 'match') - (b.type === 'match'));
}

/* Run a session. opts: {title, xp, onDone(result)} */
function runSession(items, opts = {}) {
  go('session', { items, opts });
}
route('session', (scr, p) => {
  const items = p.items.slice(), opts = p.opts || {};
  let i = 0, right = 0, wrong = 0, streakC = 0;
  const total = items.length, missed = new Set();
  scr.className = 'full';
  let alive = true;
  function frame(inner) {
    scr.innerHTML = '<div class="ex-top"><button class="back" id="xq">✕</button><div class="pbar"><i style="width:' + (100 * Math.min(i, total) / total) + '%"></i></div>' +
      (streakC >= 3 ? '<span class="chip fire">🔥' + kuNum(streakC) + '</span>' : '') + '</div><div class="ex-body fade-in">' + inner + '</div>';
    $('#xq').onclick = () => { if (confirm('دەتەوێت وانەکە بەجێبهێڵیت؟ پێشکەوتنی ئەم وانەیە پاشەکەوت نابێت.')) back(); };
  }
  function next() {
    if (!alive) return;
    if (i >= items.length) return finish();
    const it = items[i];
    ({ mcq: showMCQ, build: showBuild, dictation: showDict, speak: showSpeak, match: showMatch, info: showInfo })[it.type](it);
  }
  function foot(html) { const f = document.createElement('div'); f.className = 'ex-foot'; f.innerHTML = html; scr.appendChild(f); return f; }
  function feedback(ok, it, extra = '') {
    S.stats.answered++; if (ok) S.stats.correct++;
    if (it.item && it.item.en) srsGrade(it.item.en, ok);
    if (it.l1 && typeof logL1 === 'function') logL1(it.l1, it.en || it.sub || '', ok);
    if (ok) { right++; streakC++; sfx('ok'); } else { wrong++; streakC = 0; sfx('bad'); if (!missed.has(it)) { missed.add(it); items.push(it); } }
    $$('.ex-foot').forEach(x => x.remove());
    const f = document.createElement('div'); f.className = 'feedback ' + (ok ? 'ok' : 'bad');
    const praise = pick(['نایابە! 🎉', 'زۆر باشە! 💪', 'ئافەرین! ⭐', 'Perfect! 🔥', 'Great job! 👏']);
    f.innerHTML = '<h3>' + (ok ? praise : 'ڕاست نییە 😕') + '</h3>' +
      (!ok && it.answer ? '<div class="small muted">وەڵامی ڕاست:</div><div class="' + (/[a-z]/i.test(it.answer) ? 'en' : '') + '" style="font-size:18px;font-weight:700">' + esc(it.answer) + '</div>' : '') +
      (it.ku && it.ku !== it.answer ? '<div class="small" style="margin-top:4px">' + esc(it.ku) + '</div>' : '') + extra +
      '<button class="btn ' + (ok ? 'ok' : 'bad') + '" id="fbn" style="margin-top:14px">بەردەوامبە</button>';
    scr.appendChild(f);
    const say = it.answer && /[a-z]/i.test(it.answer) ? it.answer : (it.en || it.audio);
    if (say && it.type !== 'speak') speak(say);
    $('#fbn').onclick = () => { i++; next(); };
  }
  function showMCQ(it) {
    frame('<div class="ex-q">' + it.q + '</div>' + (it.sub ? '<div class="ex-sub" style="font-size:19px">' + esc(it.sub) + '</div>' : '') +
      (it.emoji ? '<div style="font-size:60px;text-align:center">' + it.emoji + '</div>' : '') +
      (it.en ? '<div class="row" style="margin:12px 0 20px"><button class="iconbtn" id="sp">🔊</button><div class="en" style="font-size:22px;font-weight:700">' + tapWords(it.en) + '</div></div>' : '') +
      (it.audio ? '<div class="row" style="justify-content:center;gap:16px"><button class="speaker-big" id="sp">🔊</button><button class="slow-btn" id="slow">🐢</button></div>' : '') +
      '<div style="margin-top:10px">' + it.choices.map((c, k) => '<button class="choice ' + (it.enChoices ? 'en' : '') + '" data-k="' + k + '">' + esc(c) + '</button>').join('') + '</div>');
    const playIt = slow => speak(it.audio || it.say || it.en, { slow });
    if ($('#sp')) $('#sp').onclick = () => playIt(false);
    if ($('#slow')) $('#slow').onclick = () => playIt(true);
    if (it.audio || it.say) setTimeout(() => playIt(false), 350);
    let sel = null;
    const f = foot('<button class="btn" id="chk" disabled>پشکنین</button>');
    $$('.choice').forEach(b => b.onclick = () => { $$('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = +b.dataset.k; $('#chk').disabled = false; sfx('tick'); if (it.enChoices) speak(it.choices[sel]); });
    $('#chk').onclick = () => {
      const ok = it.choices[sel] === it.answer;
      $$('.choice').forEach((b, k) => { if (it.choices[k] === it.answer) b.classList.add('right'); else if (k === sel) b.classList.add('wrong'); b.onclick = null; });
      feedback(ok, it);
    };
  }
  function showBuild(it) {
    frame('<div class="ex-q">' + it.q + '</div><div class="ex-sub" style="font-size:19px">' + esc(it.sub) + '</div>' +
      '<div class="tiles-ans" id="ans"></div><div class="tiles-bank" id="bank">' + it.tiles.map((t, k) => '<button class="wt" data-k="' + k + '">' + esc(t) + '</button>').join('') + '</div>');
    const chosen = [];
    const draw = () => {
      $('#ans').innerHTML = chosen.map((k, n) => '<button class="wt" data-n="' + n + '">' + esc(it.tiles[k]) + '</button>').join('');
      $$('#bank .wt').forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.k)));
      $$('#ans .wt').forEach(b => b.onclick = () => { chosen.splice(+b.dataset.n, 1); draw(); });
      $('#chk').disabled = !chosen.length;
    };
    foot('<button class="btn" id="chk" disabled>پشکنین</button>');
    $$('#bank .wt').forEach(b => b.onclick = () => { chosen.push(+b.dataset.k); speak(it.tiles[+b.dataset.k], { rate: 1.1 }); draw(); });
    $('#chk').onclick = () => { const s = chosen.map(k => it.tiles[k]).join(' '); feedback(norm(s) === norm(it.answer), it); };
  }
  function showDict(it) {
    frame('<div class="ex-q">' + it.q + '</div><div class="row" style="justify-content:center;gap:16px"><button class="speaker-big" id="sp">🔊</button><button class="slow-btn" id="slow">🐢</button></div>' +
      '<textarea id="ta" class="en" rows="3" placeholder="Type in English..." autocomplete="off" autocapitalize="sentences"></textarea>');
    $('#sp').onclick = () => speak(it.audio); $('#slow').onclick = () => speak(it.audio, { slow: true });
    setTimeout(() => speak(it.audio), 350);
    foot('<button class="btn" id="chk">پشکنین</button>');
    $('#chk').onclick = () => { const v = $('#ta').value; const sc = sim(it.answer, v); feedback(sc >= 0.85, it, '<div class="en small" style="margin-top:6px">' + markWords(it.answer, v) + '</div>'); };
  }
  function showSpeak(it) {
    frame('<div class="ex-q">' + it.q + '</div><div class="row" style="margin:14px 0"><button class="iconbtn" id="sp">🔊</button><div class="en" style="font-size:22px;font-weight:700">' + (it.hideText ? '<span class="muted">🎧 گوێ بگرە...</span>' : tapWords(it.en)) + '</div></div>' +
      '<div class="muted">' + esc(it.hideText ? '' : it.ku) + '</div><button class="mic" id="mic">🎙️</button><div class="heard" id="heard"><span class="muted small">دەست لە مایکرۆفۆن بدە و بیڵێ</span></div>');
    $('#sp').onclick = () => speak(it.en); setTimeout(() => speak(it.en), 300);
    const f = foot('<button class="btn ghost" id="skip">ئێستا ناتوانم قسە بکەم</button>');
    $('#skip').onclick = () => { i++; next(); };
    $('#mic').onclick = async () => {
      const m = $('#mic'); if (m.classList.contains('on')) { stopListen(); return; }
      m.classList.add('on'); $('#heard').innerHTML = '<span class="muted">گوێ دەگرم...</span>';
      const r = await listen(t => { const h = $('#heard'); if (h) h.textContent = t; });
      if (!alive || !$('#mic')) return;
      m.classList.remove('on');
      if (!r.ok) { $('#heard').innerHTML = '<span class="muted small">' + speechErrText(r.err) + '</span>'; return; }
      const b = bestSim(it.en, r.alts); const pct = Math.round(b.score * 100);
      S.stats.speaks++; if (pct >= 90) S.stats.goodSpeaks++; questProgress('speak');
      $('#heard').innerHTML = markWords(it.en, b.text);
      feedback(pct >= 70, it, '<div class="score" style="color:' + (pct >= 70 ? 'var(--ok)' : 'var(--bad)') + '">' + pct + '%</div><div class="en center small">' + esc(b.text) + '</div>');
    };
  }
  function showMatch(it) {
    const left = shuffle(it.pairs.map((p, k) => ({ t: p[0], k }))), right2 = shuffle(it.pairs.map((p, k) => ({ t: p[1], k })));
    frame('<div class="ex-q">' + it.q + '</div><div class="grid2" style="margin-top:16px"><div id="ml">' +
      left.map(x => '<button class="choice en" data-k="' + x.k + '" style="text-align:center">' + esc(x.t) + '</button>').join('') + '</div><div id="mr">' +
      right2.map(x => '<button class="choice" data-k="' + x.k + '" style="text-align:center">' + esc(x.t) + '</button>').join('') + '</div></div>');
    let a = null, b = null, done = 0, errs = 0;
    const tryPair = () => {
      if (!a || !b) return;
      if (a.dataset.k === b.dataset.k) { [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('right'); x.disabled = true; }); sfx('ok'); done++; }
      else { [a, b].forEach(x => x.classList.add('wrong')); errs++; sfx('bad'); const aa = a, bb = b; setTimeout(() => [aa, bb].forEach(x => x.classList.remove('wrong', 'sel')), 400); }
      a = b = null;
      if (done === it.pairs.length) { right++; setTimeout(() => { i++; next(); }, 600); }
    };
    $$('#ml .choice').forEach(x => x.onclick = () => { $$('#ml .choice').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); a = x; speak(x.textContent); tryPair(); });
    $$('#mr .choice').forEach(x => x.onclick = () => { $$('#mr .choice').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); b = x; tryPair(); });
  }
  function showInfo(it) {
    frame(it.html);
    foot('<button class="btn" id="chk">' + (it.btn || 'تێگەیشتم') + '</button>');
    if (it.say) setTimeout(() => speak(it.say), 300);
    $('#chk').onclick = () => { i++; next(); };
  }
  function finish() {
    const acc = Math.round(100 * right / Math.max(1, right + wrong));
    const xp = (opts.xp || 10) + (wrong === 0 ? 5 : 0);
    addXP(xp); S.stats.lessons++; questProgress('lesson'); if (wrong === 0) questProgress('perfect');
    for (const it of p.items) if (it.item && it.item.en) srsAdd(it.item.en, it.item.ku || it.ku || '');
    save(); sfx('win'); confetti();
    scr.innerHTML = '<div class="ex-body fade-in center" style="padding-top:50px"><div class="mascot">' + (acc >= 90 ? '🏆' : acc >= 70 ? '🎉' : '💪') + '</div>' +
      '<h2 style="margin:10px 0">' + (opts.doneTitle || (acc >= 90 ? 'نایاب بوو!' : 'وانەکە تەواو بوو!')) + '</h2>' +
      '<div class="grid3" style="margin:24px 0"><div class="card center"><div class="muted small">XP</div><div style="font-size:26px;font-weight:800;color:var(--gold)">+' + xp + '</div></div>' +
      '<div class="card center"><div class="muted small">ڕاستی</div><div style="font-size:26px;font-weight:800;color:var(--ok)">' + acc + '%</div></div>' +
      '<div class="card center"><div class="muted small">🔥 زنجیرە</div><div style="font-size:26px;font-weight:800;color:#FB923C">' + S.streak + '</div></div></div>' +
      '<div class="tip">' + pick(['بەردەوامی نهێنی فێربوونە. سبەینێش وەرەوە! 🌱', 'ئەو ڕستانەی هەڵەت تێدا کرد، دەچنە ناو دووبارەکردنەوەی زیرەکەوە 🔁', 'هەوڵبدە ئەمڕۆ یەکێک لەم ڕستانە لە ژیانی ڕاستەقینەدا بەکاربهێنیت 💬']) + '</div></div>';
    foot('<button class="btn" id="done">بەردەوامبە</button>');
    $('#done').onclick = () => { const r = { acc, right, wrong }; if (opts.onDone) opts.onDone(r); else back(); };
  }
  next();
  return () => { alive = false; };
});
