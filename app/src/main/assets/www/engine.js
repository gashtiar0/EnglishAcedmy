/* ===================== EXERCISE ENGINE ===================== */
// Item types: mcq, build, listen, dictation, speak, match, info
function distractors(correct, pool, n = 3, key = 'en') {
  const c = String(correct).toLowerCase();
  return shuffle(pool.filter(x => String(x[key]).toLowerCase() !== c)).slice(0, n).map(x => x[key]);
}
const EX = {
  // English sentence → choose Kurdish meaning
  meaning(s, pool) { return { type: 'mcq', q: 'ماناکەی چییە؟', en: s.en, say: s.en, choices: shuffle([s.ku, ...distractors(s.ku, pool, 3, 'ku')]), answer: s.ku, ku: s.ku, item: s }; },
  // Kurdish sentence → choose English
  translate(s, pool) { return { type: 'mcq', q: 'بە ئینگلیزی چۆن دەڵێیت؟', sub: s.ku, choices: shuffle([s.en, ...distractors(s.en, pool)]), answer: s.en, enChoices: true, item: s }; },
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
