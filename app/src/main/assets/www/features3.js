/* ===================== 10 MORE FEATURES + FRESH CONTENT EVERY DAY ===================== */

/* ---------- weekly themes: a new event every week, rotating all year ---------- */
const WEEK_THEMES = [
  { t: 'هەفتەی گەشت', e: '✈️', units: ['a2-3', 'a1-5', 'b2-4'], pins: 'city', phr: 1, c: ['#0C4A6E', '#0EA5E9'] },
  { t: 'هەفتەی خواردن', e: '🍔', units: ['a1-4', 'a2-2'], pins: 'food', phr: 3, c: ['#7C2D12', '#F97316'] },
  { t: 'هەفتەی کار و پیشە', e: '💼', units: ['b1-1', 'c1-1', 'c2-6'], pins: 'jobs', phr: 6, c: ['#1E1B4B', '#4C3FD6'] },
  { t: 'هەفتەی تەندروستی', e: '🩺', units: ['b1-3', 'b2-6'], pins: 'sport', phr: 0, c: ['#064E3B', '#10B981'] },
  { t: 'هەفتەی کوردستان', e: '🏔️', units: ['a1-1', 'a2-4', 'a2-5'], pins: 'kurdistan', phr: 4, c: ['#14532D', '#D4AF37'] },
  { t: 'هەفتەی تەکنەلۆژیا', e: '🤖', units: ['b2-1', 'c1-6'], pins: 'work', phr: 6, c: ['#111827', '#6366F1'] },
  { t: 'هەفتەی خێزان و هاوڕێ', e: '👨‍👩‍👧', units: ['a1-2', 'b1-2', 'a2-6'], pins: 'people', phr: 3, c: ['#831843', '#EC4899'] },
  { t: 'هەفتەی ماڵ و ژیان', e: '🏠', units: ['a1-6', 'b1-6', 'a2-1'], pins: 'home', phr: 2, c: ['#78350F', '#D97706'] },
  { t: 'هەفتەی سروشت', e: '🌿', units: ['a2-5', 'b2-2'], pins: 'nature', phr: 4, c: ['#14532D', '#22C55E'] },
  { t: 'هەفتەی زانکۆ و خوێندن', e: '🎓', units: ['b2-5', 'c1-2'], pins: 'buildings', phr: 6, c: ['#312E81', '#8B5CF6'] },
  { t: 'هەفتەی گفتوگۆ و بیروڕا', e: '🗣️', units: ['b2-3', 'b1-2', 'c2-5'], pins: 'art', phr: 6, c: ['#4A044E', '#C026D3'] },
  { t: 'هەفتەی چیرۆک', e: '📚', units: ['c2-4', 'a2-4'], pins: 'space', phr: 4, c: ['#0F172A', '#D4AF37'] }
];
function weekIndex() { return Math.floor((dayNum() + 3) / 7); }
function weekTheme() { return WEEK_THEMES[weekIndex() % WEEK_THEMES.length]; }
const WEEK_TASKS = [['lessons', 6, 'وانە تەواو بکە', '📘'], ['speaks', 40, 'ڕستە بە دەنگ بڵێ', '🎙️'], ['reels', 25, 'ڤیدیۆ یان وێنە ببینە', '🎬'], ['games', 4, 'یاری بکە', '🎮'], ['words', 25, 'وشەی نوێ فێربە', '🧠'], ['xp', 400, 'XP کۆبکەرەوە', '⭐']];
function weekState() {
  const wk = weekIndex();
  if (!S.week || S.week.i !== wk) { S.week = { i: wk, base: Object.assign({}, S.stats, { xp: S.xp, words: Object.keys(S.srs).length }), claimed: 0 }; save(); }
  const cur = Object.assign({}, S.stats, { xp: S.xp, words: Object.keys(S.srs).length });
  return WEEK_TASKS.map(([k, n, t, e]) => ({ k, n, t, e, p: Math.min(n, (cur[k] || 0) - (S.week.base[k] || 0)) }));
}

/* ---------- stickers album ---------- */
const STICKERS = [
  ['🌱', 'سەرەتا', () => S.stats.lessons >= 1], ['🔥', 'ئاگری ٣ ڕۆژ', () => S.bestStreak >= 3], ['⚡', 'هەفتەی تەواو', () => S.bestStreak >= 7], ['🏆', 'مانگی پاڵەوان', () => S.bestStreak >= 30],
  ['⭐', '١٠٠ XP', () => S.xp >= 100], ['🌟', '١٠٠٠ XP', () => S.xp >= 1000], ['💫', '٥٠٠٠ XP', () => S.xp >= 5000], ['👑', '١٠٬٠٠٠ XP', () => S.xp >= 10000],
  ['🎙️', 'دەنگی زێڕین', () => S.stats.goodSpeaks >= 5], ['🗣️', '١٠٠ ڕستە', () => S.stats.speaks >= 100], ['📞', 'وەڵامی تەلەفۆن', () => S.stats.calls >= 1], ['⚔️', 'جەنگاوەر', () => S.stats.duels >= 3],
  ['🎮', 'یاریزان', () => S.stats.games >= 10], ['📷', 'وێنەگر', () => S.stats.camera >= 3], ['🎬', 'ڤیدیۆبین', () => S.stats.reels >= 100], ['📚', 'کتێبخوێن', () => Object.keys(S.books || {}).length >= 3],
  ['🧩', 'ڕێزمانزان', () => Object.keys(S.grammarDone).length >= 8], ['🎓', 'بڕوانامە', () => Object.keys(S.certs).length >= 1], ['🏅', 'تاقیکەرەوە', () => Object.keys(S.examScores || {}).length >= 4], ['📌', 'کۆکەرەوەی وێنە', () => Object.values(S.boards || {}).flat().length >= 10],
  ['🟩', 'شارەزای Wordle', () => (S.stickerWins || {}).wordle >= 1], ['💰', 'ملیۆنێر', () => (S.stickerWins || {}).million >= 1], ['🕵️', 'سەرکێش', () => (S.stickerWins || {}).adventure >= 1], ['💬', 'چاتکەر', () => (S.stickerWins || {}).chat >= 1],
  ['🎯', '٧ چالێنج', () => (S.challenge || {}).best >= 7], ['🎡', 'بەختەوەر', () => (S.spins || 0) >= 7], ['🗓️', 'بۆنەی هەفتانە', () => (S.weeksDone || 0) >= 1], ['🧠', '٢٠٠ وشە', () => Object.keys(S.srs).length >= 200],
  ['🦉', 'شەوخوێن', () => (S.nightOwl || 0) >= 1], ['🌅', 'بەیانیخێز', () => (S.earlyBird || 0) >= 1]
];
function winSticker(k) { S.stickerWins = S.stickerWins || {}; S.stickerWins[k] = (S.stickerWins[k] || 0) + 1; save(); }
function stickerCount() { return STICKERS.filter(s => { try { return s[2]() || (S.giftStickers || []).includes(s[0]); } catch (e) { return false; } }).length; }
(function timeStickers() { const h = new Date().getHours(); setTimeout(() => { if (typeof S === 'undefined' || !S) return; if (h >= 23 || h < 4) S.nightOwl = 1; if (h >= 5 && h < 7) S.earlyBird = 1; }, 3000); })();

/* ---------- "What's new today" — different every day ---------- */
function todayFresh() {
  const r = seeded(dayNum() * 7919);
  const id = seededPick(IDIOMS, r), ph = seededPick(PHRASAL, r), am = seededPick(AMERICAN, r);
  const cat = seededPick(PIN_CATS.filter(c => c[3]), r);
  const story = seededPick(ASP_BOOKS.filter(b => levelIndex(b.l) <= levelIndex(S.level) + 1), r);
  const vid = seededPick(academyVideos(), r);
  return { id, ph, am, cat, story, vid, theme: weekTheme() };
}
function freshCardHTML() {
  const f = todayFresh(); const spun = S.spinDay === today(); const ch = S.challenge && S.challenge.day === today();
  return `<div class="card fresh"><div class="row between"><b style="font-size:17px">${ic('sparkles', 18)} ئەمڕۆ چی نوێیە؟</b><span class="small muted">${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></div>
    <div class="fr-list">
      <button class="fr" data-go="challenge"><span>🎯</span><div><b>چالێنجی ئەمڕۆ</b><small>${ch ? 'تەواو بوو ✓' : 'نوێ · +٣٠ XP'}</small></div></button>
      <button class="fr" data-go="spin"><span>🎡</span><div><b>چەرخی بەخت</b><small>${spun ? 'سبەینێ دووبارە' : 'خەڵاتێکت چاوەڕێیە!'}</small></div></button>
      <button class="fr" data-go="event"><span>${f.theme.e}</span><div><b>${f.theme.t}</b><small>بۆنەی ئەم هەفتەیە</small></div></button>
      <button class="fr" data-vid="${f.vid.id}"><span>${f.vid.icon}</span><div><b>ڤیدیۆی ڕۆژ</b><small>${esc(f.vid.title)}</small></div></button>
      <button class="fr" data-book="${f.story.id}"><span>📖</span><div><b>چیرۆکی ڕۆژ</b><small class="en">${esc(f.story.t)}</small></div></button>
      <button class="fr" data-pins="${f.cat[0]}"><span>${f.cat[2]}</span><div><b>وێنەی ڕۆژ</b><small>${f.cat[1]}</small></div></button>
      <button class="fr" data-say="${esc(f.id[0])}"><span>🎭</span><div><b class="en">${esc(f.id[0])}</b><small>${esc(f.id[1])}</small></div></button>
      <button class="fr" data-go="wordle"><span>🟩</span><div><b>Wordle ی نوێ</b><small>وشەی ئەمڕۆ</small></div></button>
    </div></div>`;
}
function bindFresh(scr) {
  $$('.fr[data-go]', scr).forEach(b => b.onclick = () => go(b.dataset.go));
  $$('.fr[data-vid]', scr).forEach(b => b.onclick = () => go('vplay', { id: b.dataset.vid }));
  $$('.fr[data-book]', scr).forEach(b => b.onclick = () => go('aspread', { id: b.dataset.book }));
  $$('.fr[data-pins]', scr).forEach(b => b.onclick = () => go('pins', { cat: b.dataset.pins }));
  $$('.fr[data-say]', scr).forEach(b => b.onclick = () => go('word', { en: b.dataset.say }));
}

/* 1. Daily challenge — new combination every day */
route('challenge', scr => {
  S.challenge = S.challenge || { day: '', streak: 0, best: 0 };
  const r = seeded(dayNum() * 104729);
  const units = UNITS.filter(u => levelIndex(u.level) <= levelIndex(S.level) + 1);
  const u = seededPick(units, r), u2 = seededPick(units, r);
  const sents = u.d.map(l => ({ en: l[1], ku: l[2] })).concat(u2.p.map(p => ({ en: p[0], ku: p[1] })));
  const tw = seededPick(TWISTERS, r), idm = seededPick(IDIOMS, r);
  const done = S.challenge.day === today();
  const y = new Date(); y.setDate(y.getDate() - 1);
  scr.innerHTML = topbar('🎯 چالێنجی ئەمڕۆ') + `<div class="card hero center"><div style="font-size:52px">🎯</div><b style="font-size:20px">${done ? 'چالێنجی ئەمڕۆت تەواو کرد! 🏆' : 'چالێنجێکی نوێ، تەنها بۆ ئەمڕۆ'}</b><div class="small" style="opacity:.85">هەموو ڕۆژێک چالێنجێکی جیاواز · زنجیرەی چالێنج: <b>${S.challenge.streak || 0}</b> 🔥</div></div>
    <div class="card"><div class="small muted">ئەمڕۆ:</div><div class="row" style="margin:8px 0">🎧 <span>دیالۆگی «${esc(u.title)}»</span></div><div class="row" style="margin:8px 0">🎙️ <span>زمانگیرە: <span class="en">${esc(tw[0])}</span></span></div><div class="row" style="margin:8px 0">🎭 <span>Idiom: <span class="en">${esc(idm[0])}</span></span></div></div>
    <button class="btn" id="go">${done ? 'دووبارە بیکەرەوە' : 'دەستپێبکە · +٣٠ XP'}</button>`;
  $('#go').onclick = () => {
    const items = shuffle(makeSet(sents, u.w.map(w => ({ en: w[0], ku: w[1], e: w[2] })), { sentences: 5, words: 2, noMatch: true }))
      .concat([EX.speak({ en: tw[0], ku: 'زمانگیرە — خێرا بیڵێ!' }), EX.word({ en: idm[0], ku: idm[1] }, IDIOMS.map(x => ({ en: x[0], ku: x[1] })))]);
    runSession(items, { xp: 30, doneTitle: 'چالێنجی ئەمڕۆ تەواو بوو!', onDone: () => {
      if (S.challenge.day !== today()) { S.challenge.streak = S.challenge.day === today(y) ? S.challenge.streak + 1 : 1; S.challenge.day = today(); S.challenge.best = Math.max(S.challenge.best || 0, S.challenge.streak); }
      save(); checkAchievements(); back();
    } });
  };
});

/* 2. Weekly event */
route('event', scr => {
  const th = weekTheme(), tasks = weekState(); const doneN = tasks.filter(t => t.p >= t.n).length;
  const left = 7 - ((dayNum() + 3) % 7);
  scr.innerHTML = topbar(th.e + ' ' + th.t) + `<div class="card" style="background:linear-gradient(150deg,${th.c[0]},${th.c[1]});color:#fff;border:0"><div style="font-size:48px">${th.e}</div><b style="font-size:21px">${th.t}</b><div class="small" style="opacity:.9">بۆنەی ئەم هەفتەیە · ${left} ڕۆژی ماوە · هەفتەی داهاتوو بابەتێکی نوێ</div><div class="pbar" style="margin-top:12px;background:rgba(255,255,255,.2)"><i style="width:${100 * doneN / tasks.length}%"></i></div><div class="small" style="margin-top:6px">${doneN}/${tasks.length} ئەرک</div></div>
    ${tasks.map(t => `<div class="list-item"><div style="font-size:24px">${t.p >= t.n ? '✅' : t.e}</div><div class="main"><b>${t.n} ${t.t}</b><div class="pbar" style="height:6px;margin-top:6px"><i style="width:${100 * t.p / t.n}%"></i></div></div><span class="small muted en">${Math.max(0, t.p)}/${t.n}</span></div>`).join('')}
    ${doneN === tasks.length && !S.week.claimed ? '<button class="btn" id="claim">🎁 وەرگرتنی خەڵات (+200 XP + ❄️)</button>' : ''}
    <div class="section-title">${ic('sparkles', 18)} ناوەڕۆکی تایبەتی ئەم هەفتەیە</div>
    <div class="grid2">${th.units.map(id => { const u = unitById(id); return u ? `<button class="tile" data-u="${id}" style="--c:${th.c[1]}"><div class="ic" style="font-size:24px">${u.icon}</div><div class="t">${u.title}</div><div class="s en">${u.level}</div></button>` : ''; }).join('')}
      <button class="tile" id="tp" style="--c:${th.c[1]}"><div class="ic">${ic('layers', 22)}</div><div class="t">وێنەکانی هەفتە</div><div class="s">وێنەخانە</div></button>
      <button class="tile" id="tph" style="--c:${th.c[1]}"><div class="ic">${ic('plane', 22)}</div><div class="t">${PHRASEBOOK[th.phr][1]}</div><div class="s">ڕستەی بەسوود</div></button></div>`;
  $$('[data-u]').forEach(b => b.onclick = () => go('unit', { id: b.dataset.u }));
  $('#tp').onclick = () => go('pins', { cat: th.pins }); $('#tph').onclick = () => go('phrasebook', { c: th.phr });
  if ($('#claim')) $('#claim').onclick = () => { S.week.claimed = 1; S.weeksDone = (S.weeksDone || 0) + 1; S.freezes = (S.freezes || 0) + 1; addXP(200); confetti(150); sfx('win'); save(); go('event', {}, { replace: true }); };
});

/* 3. Daily spin wheel */
const PRIZES = [['+20 XP', '⭐', '#6366F1'], ['❄️ پاراستنی زنجیرە', '❄️', '#0EA5E9'], ['+50 XP', '🌟', '#D4AF37'], ['XP ی دووقات ئەمڕۆ', '✖️2', '#E11D48'], ['ستیکەری دیاری', '🎁', '#16A34A'], ['+10 XP', '✨', '#8B5CF6'], ['Idiom ی نهێنی', '🎭', '#EA580C'], ['+100 XP', '💎', '#B45309']];
route('spin', scr => {
  const spun = S.spinDay === today(); let rot = 0, busy = false;
  scr.innerHTML = topbar('🎡 چەرخی بەخت') + `<div class="center muted small" style="margin-bottom:12px">ڕۆژی یەک جار بیسووڕێنە و خەڵات ببەرەوە!</div>
    <div class="wheel-wrap"><div class="wheel-pin">▼</div><div class="wheel" id="wh" style="background:conic-gradient(${PRIZES.map((p, k) => `${p[2]} ${k * 45}deg ${(k + 1) * 45}deg`).join(',')})">${PRIZES.map((p, k) => `<div class="wl" style="transform:rotate(${k * 45 + 22.5}deg)"><span>${p[1]}</span></div>`).join('')}</div><div class="wheel-hub">🎡</div></div>
    <button class="btn" id="go" style="margin-top:24px" ${spun ? 'disabled' : ''}>${spun ? 'سبەینێ وەرەوە 🌙' : 'بیسووڕێنە!'}</button><div id="res" class="center" style="margin-top:16px"></div>
    <div class="card" style="margin-top:14px"><div class="row between"><span>❄️ پاراستنی زنجیرە</span><b>${S.freezes || 0}</b></div><div class="small muted">ئەگەر ڕۆژێک لەبیرت چوو، زنجیرەکەت لەدەست نادەیت.</div></div>`;
  $('#go').onclick = async () => {
    if (busy || S.spinDay === today()) return; busy = true;
    const k = Math.floor(Math.random() * PRIZES.length);
    rot = 360 * 6 + (360 - (k * 45 + 22.5));
    $('#wh').style.transform = `rotate(${rot}deg)`;
    for (let i = 0; i < 14; i++) { setTimeout(() => sfx('tick'), i * 230 + i * i * 12); }
    await sleep(4200);
    S.spinDay = today(); S.spins = (S.spins || 0) + 1;
    let msg = PRIZES[k][0];
    if (k === 0) addXP(20); if (k === 2) addXP(50); if (k === 5) addXP(10); if (k === 7) addXP(100);
    if (k === 1) S.freezes = (S.freezes || 0) + 1;
    if (k === 3) S.doubleDay = today();
    if (k === 4) { const locked = STICKERS.filter(s => !s[2]() && !(S.giftStickers || []).includes(s[0])); const g = locked.length ? pick(locked) : pick(STICKERS); S.giftStickers = (S.giftStickers || []).concat(g[0]); msg += ' ' + g[0] + ' ' + g[1]; }
    if (k === 6) { const x = pick(IDIOMS); msg = `🎭 <b class="en">${esc(x[0])}</b> = ${esc(x[1])}`; speak(x[0]); srsAdd(x[0], x[1]); }
    save(); sfx('win'); confetti(100);
    $('#res').innerHTML = `<div class="card hero"><div style="font-size:44px">${PRIZES[k][1]}</div><b style="font-size:19px">${msg}</b></div>`;
    $('#go').disabled = true; $('#go').textContent = 'سبەینێ وەرەوە 🌙';
  };
});

/* 4. Millionaire quiz show */
route('million', scr => {
  const LADDER = ['$100', '$200', '$500', '$1,000', '$2,000', '$5,000', '$10,000', '$25,000', '$50,000', '$100,000', '$250,000', '$1,000,000'];
  const lv = ['A1', 'A1', 'A2', 'A2', 'B1', 'B1', 'B2', 'B2', 'C1', 'C1', 'C2', 'C2'];
  const qs = lv.map((L, k) => {
    const sp = allSentences(L), wp = allWords(L), g = GRAMMAR.filter(x => x.level === L).flatMap(x => x.q);
    const kind = k % 3; let q;
    if (kind === 0) q = EX.wordRev(pick(wp), wp); else if (kind === 1 && g.length) q = EX.fill(pick(g)); else q = EX.translate(pick(sp), sp);
    if (k >= 8 && Math.random() > .5) { const x = pick(IDIOMS); q = { q: 'ماناکەی چییە؟', en: x[0], choices: shuffle([x[1], ...shuffle(IDIOMS.filter(y => y !== x)).slice(0, 3).map(y => y[1])]), answer: x[1] }; }
    return q;
  });
  let i = 0, life = { half: 1, ku: 1, skip: 1 }, alive = true;
  function show() {
    if (!alive) return;
    if (i >= qs.length) { winSticker('million'); addXP(150); confetti(200); sfx('win'); scr.innerHTML = topbar('💰 ملیۆنێر') + `<div class="center" style="padding-top:30px"><div class="mascot">💰</div><h1 class="disp gold-t">$1,000,000</h1><div>تۆ ملیۆنێری ئینگلیزیت! +150 XP</div><button class="btn" style="margin-top:20px" id="ag">یاری نوێ</button></div>`; $('#ag').onclick = () => go('million', {}, { replace: true }); return; }
    const q = qs[i];
    scr.innerHTML = topbar('💰 کێ دەبێتە ملیۆنێر؟', `<span class="chip gold en">${LADDER[i]}</span>`) + `<div class="ladder">${LADDER.map((m, k) => ({ m, k })).filter(x => x.k >= i - 1 && x.k <= i + 2).reverse().map(x => `<span class="${x.k === i ? 'on' : x.k < i ? 'done' : ''}">${x.k + 1}. ${x.m}</span>`).join('')}</div>
      <div class="card hero center" style="margin-top:10px"><div class="small" style="opacity:.8">پرسیاری ${i + 1} · ئاستی <span class="en">${lv[i]}</span></div><div style="font-size:18px;font-weight:700;margin-top:6px">${esc(q.q)}</div>${q.sub ? `<div style="margin-top:6px">${esc(q.sub)}</div>` : ''}${q.en ? `<div class="en" style="font-size:20px;font-weight:700;margin-top:6px">${esc(q.en)}</div>` : ''}${q.audio ? `<div class="en small" style="margin-top:6px">🔊</div>` : ''}<div id="kh" class="small" style="margin-top:6px;color:#FBEBB0"></div></div>
      <div class="grid2 mq">${q.choices.map((c, k) => `<button class="choice ${q.enChoices ? 'en' : ''}" data-k="${k}"><b class="en" style="color:var(--gold)">${'ABCD'[k]}:</b> ${esc(c)}</button>`).join('')}</div>
      <div class="row" style="justify-content:center;gap:10px;margin-top:6px"><button class="btn sm ghost" id="h50" ${life.half ? '' : 'disabled'}>50:50</button><button class="btn sm ghost" id="hku" ${life.ku ? '' : 'disabled'}>💡 یارمەتی کوردی</button><button class="btn sm ghost" id="hsk" ${life.skip ? '' : 'disabled'}>⏭ گۆڕین</button></div>`;
    if (q.audio) speak(q.audio); else if (q.en) speak(q.en);
    $('#h50').onclick = () => { life.half = 0; let n = 0; $$('.mq .choice').forEach(b => { if (q.choices[+b.dataset.k] !== q.answer && n < 2) { b.style.visibility = 'hidden'; n++; } }); $('#h50').disabled = true; };
    $('#hku').onclick = () => { life.ku = 0; $('#kh').textContent = q.ku ? '💡 ' + q.ku : q.item && q.item.ku ? '💡 ' + q.item.ku : '💡 بیر بکەرەوە لە مانای ڕستەکە'; $('#hku').disabled = true; };
    $('#hsk').onclick = () => { life.skip = 0; const L = lv[i], sp = allSentences(L); qs[i] = EX.translate(pick(sp), sp); show(); };
    $$('.mq .choice').forEach(b => b.onclick = async () => {
      $$('.mq .choice').forEach(x => x.onclick = null); b.classList.add('sel'); await sleep(900);
      const ok = q.choices[+b.dataset.k] === q.answer;
      $$('.mq .choice').forEach(x => { if (q.choices[+x.dataset.k] === q.answer) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      sfx(ok ? 'ok' : 'bad'); await sleep(1100);
      if (ok) { i++; addXP(3); show(); }
      else { const safe = i >= 7 ? LADDER[6] : i >= 3 ? LADDER[2] : '$0'; addXP(i * 2); scr.innerHTML = topbar('💰 ملیۆنێر') + `<div class="center" style="padding-top:30px"><div class="mascot">😅</div><h2>یاری تەواو بوو</h2><div>گەیشتیتە پرسیاری ${i + 1}</div><h1 class="disp gold-t">${safe}</h1><button class="btn" style="margin-top:20px" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('million', {}, { replace: true }); }
    });
  }
  show();
  return () => { alive = false; };
});

/* 5. Choose-your-adventure stories */
const ADVENTURES = [
{ id: 'passport', t: 'پاسپۆرتە ونبووەکە', en: 'The Lost Passport', lv: 'A2', e: '🛂', start: 's',
  n: {
    s: ['You arrive at London Heathrow airport. You put your hand in your bag... your passport is not there!', 'دەگەیتە فڕۆکەخانەی هیسرۆی لەندەن. دەست دەخەیتە ناو جانتاکەت... پاسپۆرتەکەت لەوێ نییە!', [['Go back to the plane', 'plane'], ['Ask a police officer for help', 'police']]],
    plane: ['You run back to the gate. A flight attendant smiles. "Are you looking for this?" she asks.', 'ڕادەکەیتەوە بۆ دەروازەکە. مێوانداری فڕۆکە زەردەخەنە دەکات. دەپرسێت: «بەدوای ئەمەدا دەگەڕێیت؟»', [['"Yes! Thank you so much!"', 'happy'], ['"No, I\'m looking for my passport."', 'funny']]],
    police: ['The officer is kind. "When did you last see it?" he asks.', 'پۆلیسەکە بەڕێزە. دەپرسێت: «دوایین جار کەی بینیت؟»', [['"On the plane, I think."', 'plane'], ['"I have no idea."', 'office']]],
    funny: ['She laughs. "This IS your passport!" You feel a little embarrassed, but very happy.', 'پێدەکەنێت. «ئەمە پاسپۆرتەکەی تۆیە!» کەمێک شەرم دەکەیت، بەڵام زۆر دڵخۆشیت.', [['Continue', 'happy']]],
    office: ['He takes you to the lost property office. There are hundreds of bags, phones and... passports!', 'دەتبات بۆ نووسینگەی کەلوپەلی ونبوو. سەدان جانتا، مۆبایل و... پاسپۆرت لەوێن!', [['Describe your passport', 'describe'], ['Look for it yourself', 'look']]],
    describe: ['"It\'s dark red, and my name is on the first page." The officer finds it in one minute!', '«سووری تۆخە، ناوم لە لاپەڕەی یەکەمە.» پۆلیسەکە لە یەک خولەکدا دەیدۆزێتەوە!', [['Say thank you', 'happy']]],
    look: ['You look for an hour. You are tired, but finally you find it under a big blue bag.', 'بۆ ماوەی کاتژمێرێک دەگەڕێیت. ماندوویت، بەڵام لە کۆتاییدا لە ژێر جانتایەکی شینی گەورەدا دەیدۆزیتەوە.', [['Continue', 'happy']]],
    happy: ['You walk out of the airport with your passport. Welcome to London! 🎉', 'بە پاسپۆرتەکەتەوە لە فڕۆکەخانە دەردەچیت. بەخێربێیت بۆ لەندەن! 🎉', []]
  } },
{ id: 'job', t: 'یەکەم ڕۆژ لە لەندەن', en: 'A Job in London', lv: 'B1', e: '💼', start: 's',
  n: {
    s: ['It\'s your first day at a tech company in London. Your manager says, "Could you introduce yourself to the team?"', 'یەکەم ڕۆژتە لە کۆمپانیایەکی تەکنەلۆژیا لە لەندەن. بەڕێوەبەرەکەت دەڵێت: «دەتوانیت خۆت بە تیمەکە بناسێنیت؟»', [['"Hi everyone, I\'m from Kurdistan and I\'m a developer."', 'team'], ['Stay quiet and smile', 'quiet']]],
    quiet: ['Everyone waits. The silence is awkward. Your manager smiles: "Don\'t be shy!"', 'هەمووان چاوەڕێ دەکەن. بێدەنگییەکە ناخۆشە. بەڕێوەبەرەکەت زەردەخەنە دەکات: «شەرم مەکە!»', [['Take a deep breath and speak', 'team']]],
    team: ['The team is friendly. A colleague named Tom asks, "Do you want to grab lunch with us?"', 'تیمەکە دۆستانەن. هاوکارێک بە ناوی تۆم دەپرسێت: «دەتەوێت لەگەڵمان نانی نیوەڕۆ بخۆیت؟»', [['"Sure, I\'d love to!"', 'lunch'], ['"Sorry, I brought my own food."', 'desk']]],
    desk: ['You eat alone at your desk. In the afternoon, your laptop stops working!', 'بە تەنها لەسەر مێزەکەت دەخۆیت. ئێوارە لاپتۆپەکەت کار ناکات!', [['Ask Tom for help', 'help'], ['Try to fix it yourself', 'fix']]],
    lunch: ['At lunch, Tom tells you about a big project. "We need someone who speaks Kurdish and Arabic!"', 'لە کاتی نانی نیوەڕۆدا، تۆم باسی پڕۆژەیەکی گەورەت بۆ دەکات. «پێویستمان بە کەسێکە کە کوردی و عەرەبی بزانێت!»', [['"I can help with that!"', 'project']]],
    help: ['Tom fixes it in two minutes. "No worries, mate. That happens to everyone."', 'تۆم لە دوو خولەکدا چاکی دەکاتەوە. «کێشە نییە، برا. ئەوە بۆ هەمووان ڕوودەدات.»', [['Thank him and offer coffee', 'project']]],
    fix: ['You restart it and it works! Your manager sees you and says, "Great problem-solving!"', 'دووبارە دایدەگیرسێنیتەوە و کار دەکات! بەڕێوەبەرەکەت دەتبینێت و دەڵێت: «چارەسەرکردنێکی نایاب!»', [['Continue', 'project']]],
    project: ['A week later, you are leading part of the new project. Your English helped you make friends and grow. 🚀', 'هەفتەیەک دواتر، بەشێک لە پڕۆژە نوێیەکە بەڕێوە دەبەیت. ئینگلیزییەکەت یارمەتی دایت هاوڕێ پەیدا بکەیت و گەشە بکەیت. 🚀', []]
  } }
];
route('adventure', (scr, p) => {
  if (!p.id) {
    scr.innerHTML = topbar('🕵️ چیرۆکی هەڵبژاردن') + '<div class="tip" style="margin-bottom:12px">تۆ پاڵەوانی چیرۆکەکەیت! بە ئینگلیزی بخوێنەوە و بڕیار بدە چی بکەیت — هەر بڕیارێک چیرۆکەکە دەگۆڕێت.</div>' +
      ADVENTURES.map(a => `<div class="card tap row" data-a="${a.id}"><div style="font-size:44px">${a.e}</div><div class="grow"><b>${a.t}</b><div class="en small muted">${a.en} · ${a.lv}</div></div>◀</div>`).join('');
    $$('[data-a]').forEach(b => b.onclick = () => go('adventure', { id: b.dataset.a })); return;
  }
  const A = ADVENTURES.find(x => x.id === p.id); let node = A.start, path = 0, alive = true;
  const show = () => {
    const [en, ku, ch] = A.n[node];
    scr.innerHTML = topbar(A.e + ' ' + A.t) + `<div class="card adv"><div class="en" style="font-size:20px;line-height:1.7">${tapWords(en)}</div><div class="muted" style="margin-top:10px">${esc(ku)}</div><button class="btn sm ghost" id="rd" style="margin-top:10px">${ic('volume-2', 16)} گوێگرتن</button></div>` +
      (ch.length ? '<div class="small muted" style="margin:10px 4px">تۆ چی دەکەیت؟</div>' + ch.map((c, k) => `<button class="choice en" data-k="${k}">👉 ${esc(c[0])}</button>`).join('') + `<button class="btn royal sm" id="say" style="margin-top:6px">${ic('mic', 16)} یان بڕیارەکەت بە دەنگ بڵێ</button>`
        : `<div class="center" style="margin-top:20px"><div class="mascot">🏆</div><h2>کۆتایی!</h2><div class="muted">${path} بڕیارت دا · +20 XP</div><button class="btn" id="ag" style="margin-top:14px">🔁 ڕێگایەکی تر تاقی بکەرەوە</button></div>`);
    speak(en, { gender: 'f' });
    $('#rd').onclick = () => speak(en, { gender: 'f' });
    $$('[data-k]').forEach(b => b.onclick = () => { const c = ch[+b.dataset.k]; speak(c[0]); node = c[1]; path++; setTimeout(() => alive && show(), 900); });
    if ($('#say')) $('#say').onclick = async () => { const r = await listen(); if (!r.ok) { toast(speechErrText(r.err)); return; } let best = 0, bk = 0; ch.forEach((c, k) => { const s = bestSim(c[0], r.alts).score; if (s > best) { best = s; bk = k; } }); if (best < .45) { toast('🤔 تێنەگەیشتم، دووبارە هەوڵبدەرەوە'); return; } S.stats.speaks++; addXP(2); node = ch[bk][1]; path++; show(); };
    if (!ch.length) { winSticker('adventure'); addXP(20); confetti(); $('#ag').onclick = () => { node = A.start; path = 0; show(); }; }
  };
  show();
  return () => { alive = false; };
});

/* 6. Chat simulator (texting like WhatsApp) */
const CHATS = [
  { id: 'emma', name: 'Emma', from: 'London 🇬🇧', av: 'Emma', tip: 'لە چاتدا ئینگلیزی کورت و ئاسایی بەکاردێت: lol، btw، idk، brb.',
    turns: [['Hey! 👋 I\'m Emma from London. I found you in the language exchange group!', ['Hi Emma! Nice to meet you!', 'Hey! I\'m from Kurdistan.']], ['Awesome! Where in Kurdistan are you from? 😊', ['I\'m from Erbil.', 'I live in Sulaymaniyah.']], ['Cool! I\'ve heard it\'s beautiful there. What do you do?', ['I\'m a student.', 'I work as an engineer.']], ['Nice! Btw, why are you learning English?', ['For my job.', 'I want to study abroad.']], ['That\'s great. Your English is really good! 😄 What do you do for fun?', ['I like football and hiking.', 'I watch movies.']], ['lol same! Gotta go now, talk tomorrow? 👋', ['Sure, talk soon!', 'Bye! Take care!']]] },
  { id: 'boss', name: 'Mr. Collins', from: 'Your manager 💼', av: 'Manager', tip: 'لەگەڵ بەڕێوەبەر ڕێزدار بە: Could you...? / I\'d be happy to... / Thank you for...',
    turns: [['Good morning. Are you available for a quick call at 10?', ['Yes, I\'m available.', 'Could we make it 10:30?']], ['Sure. Have you finished the report?', ['Almost. I\'ll send it by noon.', 'Yes, I\'ll email it now.']], ['Great. Also, the client wants a meeting next week.', ['No problem. Which day works for them?', 'I\'d be happy to join.']], ['Probably Tuesday. Can you prepare a short presentation?', ['Of course. How long should it be?', 'Sure, I\'ll prepare it.']], ['About ten minutes. Thanks for your hard work.', ['Thank you! Talk at 10.', 'My pleasure.']]] },
  { id: 'hotel', name: 'Grand Hotel', from: 'Booking chat 🏨', av: 'Receptionist', tip: 'بۆ حجزکردن: I\'d like to book... / Is breakfast included? / How much per night?',
    turns: [['Hello! Welcome to Grand Hotel. How can I help you today?', ['I\'d like to book a room.', 'Do you have rooms available?']], ['Of course! For which dates?', ['From June 5 to June 8.', 'For three nights next week.']], ['How many guests?', ['Two adults.', 'Just me.']], ['We have a double room for $90 per night. Breakfast is included.', ['Great, I\'ll take it.', 'Does it have a balcony?']], ['Perfect! Could you send your full name and email, please?', ['Sure, it\'s Azad Ahmed.', 'Of course.']], ['Thank you! Your booking is confirmed. ✅ See you soon!', ['Thank you so much!', 'See you!']]] }
];
route('chat', (scr, p) => {
  if (!p.id) {
    scr.innerHTML = topbar('💬 چاتی ئینگلیزی') + '<div class="tip" style="margin-bottom:12px">چات بکە وەک واتسئاپ! کەسەکان بە ئینگلیزی نامەت بۆ دەنێرن، تۆش بە نووسین یان بە دەنگ وەڵام دەدەیتەوە. هەڵەکانت ڕاست دەکرێنەوە.</div>' +
      CHATS.map(c => `<div class="list-item tap" data-c="${c.id}"><div class="tutor-head" style="width:54px;height:54px">${charSVG(c.av)}</div><div class="main"><b class="en">${c.name}</b><div class="small muted">${c.from}</div><div class="small en" style="color:var(--gold)">${esc(c.turns[0][0].slice(0, 40))}…</div></div></div>`).join('');
    $$('[data-c]').forEach(b => b.onclick = () => go('chat', { id: b.dataset.c })); return;
  }
  const C = CHATS.find(x => x.id === p.id); let i = 0, alive = true;
  scr.className = 'full';
  scr.innerHTML = `<div class="chat"><div class="chat-h"><button class="back" id="bk">${ic('chevron-right', 22)}</button><div class="tutor-head" style="width:42px;height:42px">${charSVG(C.av)}</div><div><b class="en">${C.name}</b><div class="small" style="opacity:.7" id="st">online</div></div></div><div class="chat-b" id="cb"><div class="tip small" style="margin:8px">${esc(C.tip)}</div></div>
    <div class="chat-sug" id="sg"></div><div class="chat-in"><button class="iconbtn" id="mic">${ic('mic', 20)}</button><input id="ti" class="en" placeholder="Type a message..." autocomplete="off"><button class="iconbtn" id="sd" style="background:var(--goldG);color:#241900">${ic('send', 20)}</button></div></div>`;
  $('#bk').onclick = back;
  const add = (mine, html) => { const d = document.createElement('div'); d.className = 'cm ' + (mine ? 'me' : 'them'); d.innerHTML = html + `<span class="ct en">${new Date().toTimeString().slice(0, 5)}${mine ? ' ✓✓' : ''}</span>`; $('#cb').appendChild(d); $('#cb').scrollTop = 1e6; };
  async function bot() {
    if (!alive) return;
    if (i >= C.turns.length) { winSticker('chat'); addXP(15); $('#sg').innerHTML = '<div class="center small" style="padding:8px">✅ چاتەکە تەواو بوو · +15 XP</div>'; return; }
    $('#st').textContent = 'typing…'; await sleep(900 + Math.random() * 700); if (!alive) return; $('#st').textContent = 'online';
    const [m, sug] = C.turns[i]; add(false, `<span class="en">${tapWords(m)}</span>`); sfx('pop'); speak(m, { gender: genderOf(C.av) });
    $('#sg').innerHTML = sug.map(s => `<button class="en">${esc(s)}</button>`).join('');
    $$('#sg button').forEach(b => b.onclick = () => send(b.textContent));
  }
  function send(t) {
    t = t.trim(); if (!t || i >= C.turns.length) return;
    $('#ti').value = ''; add(true, `<span class="en">${esc(t)}</span>`); $('#sg').innerHTML = '';
    const errs = checkText(t).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
    if (errs.length) setTimeout(() => add(false, `<span class="small">🧑‍🏫 <span class="en"><s>${esc(errs[0].found)}</s> → <b>${esc(errs[0].r)}</b></span> · ${esc(errs[0].k)}</span>`), 400);
    else if (typeof toneAnalyze === 'function') { const tr = toneAnalyze(t, { emma: 'friend', boss: 'boss', hotel: 'stranger' }[C.id] || 'friend'); if (tr.issues.length && tr.better.length) setTimeout(() => add(false, `<span class="small">🎭 ${esc(tr.issues[0][1])}<br>💡 <span class="en"><b>${esc(tr.better[0])}</b></span></span>`), 400); }
    addXP(2); i++; bot();
  }
  $('#sd').onclick = () => send($('#ti').value);
  $('#ti').onkeydown = e => { if (e.key === 'Enter') send($('#ti').value); };
  $('#mic').onclick = async () => { $('#mic').style.color = 'var(--bad)'; const r = await listen(t => { $('#ti').value = t; }); $('#mic').style.color = ''; if (r.ok) { S.stats.speaks++; send(r.alts[0]); } else toast(speechErrText(r.err)); };
  bot();
  return () => { alive = false; };
});

/* 7. Memory card game */
route('memory', scr => {
  const ws = shuffle(allWords().filter(w => levelIndex(unitById(w.u).level) <= levelIndex(S.level) + 1)).slice(0, 6);
  const cards = shuffle(ws.flatMap((w, k) => [{ k, t: w.en, en: 1, e: w.e }, { k, t: w.ku, en: 0, e: '' }]));
  let open = [], found = 0, moves = 0, t0 = Date.now(), lock = false;
  scr.innerHTML = topbar('🃏 یاری یادەوەری', '<span class="chip" id="mv">0</span>') + '<div class="tip small" style="margin-bottom:12px">کارتەکان هەڵبگێڕەوە و وشەی ئینگلیزی لەگەڵ ماناکەی بدۆزەرەوە.</div><div class="memg">' +
    cards.map((c, n) => `<button class="memc" data-n="${n}"><div class="mi"><div class="mf">❓</div><div class="mb ${c.en ? 'en' : ''}">${c.e ? `<span style="font-size:22px">${c.e}</span>` : ''}${esc(c.t)}</div></div></button>`).join('') + '</div>';
  $$('.memc').forEach(b => b.onclick = () => {
    const n = +b.dataset.n; if (lock || b.classList.contains('flip') || b.classList.contains('ok')) return;
    b.classList.add('flip'); open.push(n); if (cards[n].en) speak(cards[n].t);
    if (open.length === 2) {
      moves++; $('#mv').textContent = moves; lock = true;
      const [a, c] = open; const A1 = $(`.memc[data-n="${a}"]`), B1 = $(`.memc[data-n="${c}"]`);
      if (cards[a].k === cards[c].k) { setTimeout(() => { A1.classList.add('ok'); B1.classList.add('ok'); sfx('ok'); found++; open = []; lock = false; if (found === ws.length) { const s = Math.round((Date.now() - t0) / 1000); addXP(10); S.stats.games++; questProgress('game'); confetti(); toast(`🎉 ${moves} هەنگاو · ${s} چرکە`); ws.forEach(w => srsAdd(w.en, w.ku)); setTimeout(() => go('memory', {}, { replace: true }), 2600); } }, 400); }
      else setTimeout(() => { A1.classList.remove('flip'); B1.classList.remove('flip'); open = []; lock = false; }, 900);
    }
  });
});

/* 8. 60-second speed round */
route('speed', scr => {
  const pool = allWords().filter(w => levelIndex(unitById(w.u).level) <= levelIndex(S.level) + 1); let score = 0, combo = 0, alive = true, end = 0;
  scr.innerHTML = topbar('⏱️ خێرایی ٦٠ چرکە') + `<div class="center" style="padding-top:40px"><div class="mascot">⏱️</div><h2>چەند وشە لە ٦٠ چرکەدا؟</h2><div class="muted">باشترین نمرەت: <b>${S.speedBest || 0}</b></div><button class="btn" id="st" style="margin-top:20px">▶ دەستپێبکە</button></div>`;
  $('#st').onclick = () => { end = Date.now() + 60000; next(); tick(); };
  function tick() { if (!alive) return; const l = Math.max(0, Math.ceil((end - Date.now()) / 1000)); const t = $('#tl'); if (t) t.textContent = l; if (l <= 0) return finish(); setTimeout(tick, 250); }
  function next() {
    if (!alive || Date.now() > end) return;
    const w = pick(pool), rev = Math.random() > .5; const opts = shuffle([rev ? w.ku : w.en, ...distractors(rev ? w.ku : w.en, pool, 3, rev ? 'ku' : 'en')]);
    scr.innerHTML = topbar('⏱️ خێرایی', `<span class="chip gold">${score}</span>`) + `<div class="center"><div class="speedt" id="tl">60</div>${combo >= 3 ? `<div class="chip fire">🔥 x${combo}</div>` : ''}</div><div class="card hero center" style="margin-top:10px"><div style="font-size:40px">${w.e}</div><div class="${rev ? 'en' : ''}" style="font-size:26px;font-weight:800">${esc(rev ? w.en : w.ku)}</div></div><div class="grid2">${opts.map(o => `<button class="choice ${rev ? '' : 'en'}" style="text-align:center">${esc(o)}</button>`).join('')}</div>`;
    $$('.choice').forEach(b => b.onclick = () => { const ok = b.textContent === (rev ? w.ku : w.en); if (ok) { combo++; score += combo >= 3 ? 2 : 1; sfx('ok'); } else { combo = 0; sfx('bad'); end -= 3000; toast('-3 چرکە'); } next(); });
  }
  function finish() { alive = false; const best = score > (S.speedBest || 0); if (best) S.speedBest = score; addXP(5 + score); S.stats.games++; questProgress('game'); save(); confetti(); scr.innerHTML = topbar('⏱️ خێرایی ٦٠ چرکە') + `<div class="center" style="padding-top:40px"><div class="mascot">${best ? '🏆' : '⏱️'}</div><h1>${score}</h1><div class="muted">${best ? 'ڕیکۆردی نوێ!' : 'باشترین: ' + S.speedBest}</div><button class="btn" id="ag" style="margin-top:20px">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('speed', {}, { replace: true }); }
  return () => { alive = false; };
});

/* 9. Sticker album */
route('stickers', scr => {
  const got = STICKERS.map(s => { let ok = false; try { ok = s[2](); } catch (e) {} return ok || (S.giftStickers || []).includes(s[0]); });
  scr.innerHTML = topbar('🏷️ ئەلبومی ستیکەر', `<span class="chip gold">${got.filter(Boolean).length}/${STICKERS.length}</span>`) + '<div class="tip small" style="margin-bottom:12px">بە ڕاهێنان، یاری، چالێنج و چەرخی بەخت ستیکەر کۆبکەرەوە!</div>' +
    `<div class="grid3">${STICKERS.map((s, k) => `<div class="stk ${got[k] ? 'got' : ''}"><div class="se">${got[k] ? s[0] : '🔒'}</div><div class="st">${s[1]}</div></div>`).join('')}</div>`;
});

/* 10. Weekly report + weak words */
route('report', scr => {
  const days = []; for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); days.push(S.xpByDay[today(d)] || 0); }
  const total = days.reduce((a, b) => a + b, 0), active = days.filter(x => x > 0).length;
  const weak = Object.values(S.srs).filter(c => c.lapses > 0).sort((a, b) => b.lapses - a.lapses).slice(0, 10);
  const mist = Object.entries(S.mistakesLog || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const sc = S.examScores || {}; const parts = Object.entries(sc).map(([k, v]) => [k, v[v.length - 1].p]).sort((a, b) => a[1] - b[1]);
  const tips = [];
  if (active < 4) tips.push('ئەم هەفتەیە ' + active + ' ڕۆژ ڕاهێنانت کرد. هەوڵبدە ڕۆژانە بێت، تەنانەت ٥ خولەکیش بێت.');
  if (S.stats.speaks < 30) tips.push('زیاتر بە دەنگ قسە بکە — «هاوڕێی گفتوگۆ» و «چاتی ئینگلیزی» تاقی بکەرەوە.');
  if (weak.length) tips.push(weak.length + ' وشەت هەیە کە زۆرجار لەبیرت دەچن. خوارەوە ڕاهێنانیان لەسەر بکە.');
  if (parts.length) tips.push('لاوازترین بەشی تاقیکردنەوەت: ' + parts[0][0].replace(':', ' · ') + ' (' + parts[0][1] + '%).');
  if (!tips.length) tips.push('نایابە! بەردەوام بە و ئاستی داهاتوو تاقی بکەرەوە.');
  scr.innerHTML = topbar('📊 ڕاپۆرتی هەفتانە') + `<div class="grid3"><div class="card center"><div class="en" style="font-size:24px;font-weight:800;color:var(--gold)">${total}</div><div class="small muted">XP ی هەفتە</div></div><div class="card center"><div class="en" style="font-size:24px;font-weight:800;color:var(--ok)">${active}/7</div><div class="small muted">ڕۆژی چالاک</div></div><div class="card center"><div class="en" style="font-size:24px;font-weight:800;color:var(--info)">${Object.keys(S.srs).length}</div><div class="small muted">وشە</div></div></div>
    <div class="card"><b>🧑‍🏫 ئامۆژگاری مامۆستا بۆ هەفتەی داهاتوو</b>${tips.map(t => `<div class="small" style="margin-top:8px">• ${esc(t)}</div>`).join('')}</div>
    ${mist.length ? `<div class="card"><b>🚫 هەڵە دووبارەکانت</b>${mist.map(m => `<div class="small" style="margin-top:6px">${esc(m[0])} — ${m[1]} جار</div>`).join('')}</div>` : ''}
    <div class="section-title">${ic('brain', 18)} ئەو وشانەی زۆرجار لەبیرت دەچن</div>
    ${weak.length ? weak.map(c => `<div class="list-item"><button class="iconbtn" data-say="${esc(c.en)}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(c.en)}</div><div class="ku">${esc(c.ku)}</div></div><span class="small" style="color:var(--bad)">×${c.lapses}</span></div>`).join('') + '<button class="btn" id="pr">ڕاهێنان لەسەر ئەم وشانە</button>' : '<div class="muted small center">هێشتا هیچ وشەیەکی لاوازت نییە 👏</div>'}
    <button class="btn ghost" id="sh" style="margin-top:10px">${ic('share-2', 18)} ناردنی ڕاپۆرت</button>`;
  $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  if ($('#pr')) $('#pr').onclick = () => { const it = weak.map(c => ({ en: c.en, ku: c.ku })); runSession(makeSet(it.filter(x => x.en.includes(' ')), it.filter(x => !x.en.includes(' ')), { sentences: 6, words: 6, noMatch: it.length < 4 }), { xp: 10 }); };
  $('#sh').onclick = shareReport;
});
