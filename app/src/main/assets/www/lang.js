/* ===================== LANGUAGE SWITCH: English ⇄ Iraqi Arabic =====================
   The whole app (lessons, video dialogues, exercises, review, speaking, games) runs on the same engine;
   this file swaps the course data, voice, speech recognition, text matching and screens for Iraqi Arabic.
   Each language keeps its own progress (XP, units, review cards). */
const LANGS = {
  en: { id: 'en', flag: '🇺🇸', name: 'ئینگلیزی', native: 'English', tts: 'en-US', stt: 'en-US', tr: 'en', hello: 'Hello! How are you today?' },
  ar: { id: 'ar', flag: '🇮🇶', name: 'عەرەبی (عێراقی)', native: 'عراقي', tts: 'ar-IQ', stt: 'ar-IQ', tr: 'ar', hello: 'هلو! شلونك اليوم؟' }
};
window.APP_LANG = (() => { try { const v = A && A.loadStateKey ? A.loadStateKey('lang') : localStorage.getItem('ea_lang'); return v === 'ar' ? 'ar' : 'en'; } catch (e) { return 'en'; } })();
const IS_AR = APP_LANG === 'ar';
function LNAME() { return LANGS[APP_LANG].name; }

function setLang(l) {
  if (l === APP_LANG) return;
  // keep the person's profile settings, but each language has its own progress
  const keep = { name: S.name, theme: S.theme, rate: S.rate, goal: S.goal, reminder: S.reminder, calls: S.calls, showKu: S.showKu };
  const s = JSON.stringify(S);
  try { if (A && A.saveStateKey) { A.saveStateKey(APP_LANG === 'ar' ? 'state_ar' : 'state', s); A.saveStateKey('lang', l); A.saveStateKey('carry', JSON.stringify(keep)); } else { localStorage.setItem(APP_LANG === 'ar' ? 'ea_state_ar' : 'ea_state', s); localStorage.setItem('ea_lang', l); localStorage.setItem('ea_carry', JSON.stringify(keep)); } } catch (e) {}
  try { localStorage.removeItem('ea_tr'); } catch (e) {}
  location.reload();
}
// load/save the state of the current language
(function () {
  const key = IS_AR ? 'state_ar' : 'state';
  loadState = function () {
    let raw = '', carry = '';
    try {
      if (A && A.loadStateKey) { carry = A.loadStateKey('carry'); raw = A.loadStateKey(key); if (!raw && !IS_AR) raw = A.loadState(); }
      else if (A && !IS_AR) raw = A.loadState();
      if (!raw) raw = localStorage.getItem(IS_AR ? 'ea_state_ar' : 'ea_state') || '';
      if (!carry) carry = localStorage.getItem('ea_carry') || '';
    } catch (e) {}
    try { S = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), raw ? JSON.parse(raw) : {}); } catch (e) { S = JSON.parse(JSON.stringify(DEFAULT_STATE)); }
    S.stats = Object.assign({}, DEFAULT_STATE.stats, S.stats || {});
    if (carry) { try { Object.assign(S, JSON.parse(carry)); if (A && A.saveStateKey) A.saveStateKey('carry', ''); localStorage.removeItem('ea_carry'); } catch (e) {} }
    if (IS_AR) S.accent = 'ar-IQ'; else if (!/^en/.test(S.accent)) S.accent = 'en-US';
    S.lang = APP_LANG;
  };
  let t = 0;
  save = function () {
    clearTimeout(t);
    t = setTimeout(() => { const s = JSON.stringify(S); try { if (A && A.saveStateKey) A.saveStateKey(key, s); else if (A && !IS_AR) A.saveState(s); else localStorage.setItem(IS_AR ? 'ea_state_ar' : 'ea_state', s); } catch (e) {} }, 250);
  };
})();

/* ---------------- everything below only runs in Iraqi Arabic mode ---------------- */
if (IS_AR) {
  document.documentElement.classList.add('lang-ar');
  // course data
  window.UNITS = AR_UNITS; window.LEVELS = AR_LEVELS; window.PHRASEBOOK = AR_PHRASEBOOK;
  ['IDIOMS', 'PHRASAL', 'AMERICAN', 'IRREGULAR', 'STORIES', 'SCENARIOS'].forEach(k => { window[k] = []; });
  window.CAMERA_KU = {};
  try { AR_FEMALE.forEach(n => FEMALE.add(n)); } catch (e) {}
  academyVideos._c = null; _dict = null; window.GRAMMAR = [];
  try { YT_WEB.client.hl = 'ar'; YT_WEB.client.gl = 'IQ'; } catch (e) {}

  // common mistakes Kurds make in Iraqi Arabic: [regex, wrong, right, Kurdish note] (also used by the daily tip)
  window.MISTAKES = [
    [/(^|\s)آني (ي|ت)(\S+)/, 'آني يروح', 'آني أروح', 'لەگەڵ «آني» (من) کار بە «أ» دەست پێدەکات: أروح، أشرب، أكتب.'],
    [/(^|\s)(هي|هيّ) ي(\S+)/, 'هي يروح', 'هي تروح', 'بۆ ئافرەت (هي) کار بە «ت» دەست پێدەکات: تروح، تشتغل.'],
    [/(^|\s)(احنا|إحنا) (ي|أ)(\S+)/, 'احنا يروح', 'احنا نروح', 'لەگەڵ «احنا» (ئێمە) کار بە «ن» دەست پێدەکات.'],
    [/(^|\s)ما (زين|حلو|صح|غالي|رخيص|بعيد|قريب)/, 'ما زين', 'مو زين', 'بۆ ئاوەڵناو و ناو «مو» بەکاربهێنە؛ «ما» بۆ کارە: ما أعرف.'],
    [/(^|\s)مو (أ|ي|ت|ن)(عرف|حب|ريد|كدر|روح)/, 'مو أعرف', 'ما أعرف', 'بۆ کار «ما» بەکاربهێنە: ما أعرف، ما أريد.'],
    [/(^|\s)انتي شلونك/, 'انتي شلونك', 'انتي شلونج', 'بۆ ئافرەت «ـچ / ـج» بەکاردێت نەک «ـك»: شلونج، اسمچ.'],
    [/(^|\s)(سوف|سأ)/, 'سوف أذهب', 'راح أروح', 'لە عێراقیدا داهاتوو بە «راح» دروست دەکرێت، «سوف» ستانداردە.'],
    [/(^|\s)ماذا/, 'ماذا', 'شنو', '«ماذا» عەرەبی ستانداردە؛ لە عێراق «شنو» دەڵێن.'],
    [/(^|\s)(أين|اين)/, 'أين', 'وين', 'لە عێراقیدا «وين» دەڵێن.'],
    [/كيف حالك/, 'كيف حالك', 'شلونك', 'لە عێراق «شلونك؟» زۆر باوترە.'],
    [/(^|\s)(لا يوجد)/, 'لا يوجد', 'ماكو', '«ماكو» = نییە، زۆر عێراقییە.'],
    [/(^|\s)يوجد/, 'يوجد', 'اكو', '«اكو» = هەیە.'],
    [/(^|\s)(الآن|الان)/, 'الآن', 'هسه', 'لە عێراق «هسه» دەڵێن.'],
    [/(^|\s)(غداً|غدا|بكرة)(\s|$)/, 'غداً', 'باچر', '«باچر» = سبەینێ.'],
    [/(^|\s)لماذا/, 'لماذا', 'ليش', '«ليش» = بۆچی.'],
    [/(^|\s)متى/, 'متى', 'شوكت', '«شوكت» = کەی.'],
    [/أريد أن|اريد ان/, 'أريد أن أذهب', 'اريد أروح', 'لە عێراقیدا «أن» لادەبرێت: اريد أروح.'],
    [/(^|\s)(كثيراً|كثير جداً)/, 'كثيراً', 'هواية', '«هواية» = زۆر.']
  ];
  checkText = function (t) { const out = []; MISTAKES.forEach(([re, w, r, k]) => { const m = String(t).match(re); if (m) out.push({ found: m[0].trim(), w, r, k }); }); return out; };
  l1Weakness = function () { return []; };
  if (typeof personalSentences === 'function') personalSentences = function () { return []; };

  // Arabic text matching for speech/typing: drop harakat, unify letters, Iraqi letters ↔ standard
  const AR_DIGITS = { 0: 'صفر', 1: 'واحد', 2: 'اثنين', 3: 'ثلاثة', 4: 'اربعة', 5: 'خمسة', 6: 'ستة', 7: 'سبعة', 8: 'ثمانية', 9: 'تسعة', 10: 'عشرة', 100: 'مية', 1000: 'الف' };
  norm = function (s) {
    s = String(s).replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    s = s.replace(/\d+/g, d => AR_DIGITS[d] || d);
    s = s.replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/گ/g, 'ك').replace(/ک/g, 'ك').replace(/چ/g, 'ج').replace(/ی/g, 'ي').replace(/ڤ/g, 'ف').replace(/پ/g, 'ب');
    s = s.replace(/(^|\s)و(?=\S{2})/g, '$1و ').replace(/(^|\s)ال(?=\S{2})/g, '$1'); // "w-" and "al-" don't decide a match
    return s.toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim();
  };
  // Kurdish ↔ Arabic translation by default
  const _tr = translate;
  translate = function (text, from, to) { return _tr(text, from || 'ar', to || 'ckb'); };
  // voice: an Arabic voice; men/women by pitch. گ چ ڤ are read like their nearest standard letters
  const _speak = speak;
  speak = function (text, o = {}) {
    const g = o.gender || '', pitch = g === 'f' ? 1.18 : g === 'f2' ? 1.32 : g === 'm' ? 0.9 : g === 'm2' ? 0.78 : (o.pitch || 1);
    const t = String(text).replace(/گ/g, 'ك').replace(/چ/g, 'تش').replace(/ڤ/g, 'ف');
    return _speak(t, Object.assign({}, o, { gender: '', pitch, accent: 'ar-IQ' }));
  };
  window.__ttsReady = ok => { if (!ok) toast('دەنگی عەرەبی ئامادە نییە: Settings › Text-to-speech › Google › Install voice data › العربية'); };
  // tap an Arabic word anywhere → popup (the English handler only keeps a-z)
  document.addEventListener('click', e => { const t = e.target.closest('.tapw'); if (!t) return; e.stopImmediatePropagation(); e.stopPropagation(); wordPopup(t.dataset.w.replace(/[^\p{L}'-]/gu, '')); }, true);
  // offline dictionary from the Arabic course
  DICT_INDEX = function () {
    if (_dict) return _dict; const d = [], seen = new Set();
    const add = (en, ku, src) => { const k = norm(en); if (seen.has(k)) return; seen.add(k); d.push({ en, ku, src }); };
    for (const u of UNITS) { for (const w of u.w) add(w[0], w[1], u.title); }
    for (const u of UNITS) { for (const l of u.d) add(l[1], l[2], 'ڕستە: ' + u.title); for (const p of u.p) add(p[0], p[1], 'ڕستە: ' + u.title); }
    for (const c of AR_PHRASEBOOK) for (const p of c[2]) add(p[0], p[1], c[1]);
    for (const g of AR_GRAMMAR) for (const p of g[3]) add(p[0], p[1], g[1]);
    return (_dict = d);
  };
}

/* which screens exist in each language (the Iraqi course uses the shared engine; English-only tools are hidden) */
const AR_ROUTES = new Set(['daily', 'course', 'unit', 'review', 'saved', 'dict', 'translator', 'dictation', 'shadow', 'speakquiz', 'memory', 'speed', 'rain', 'duel',
  'phrasebook', 'wordfind', 'argrammar', 'league', 'me', 'settings', 'spin', 'stickers', 'report', 'notebook', 'challenge', 'scramble', 'spelling', 'inbox', 'videos', 'hardtalk_ar']);
window.featureOk = r => !IS_AR || AR_ROUTES.has(r);

if (IS_AR) {
  /* ---- a word's page (offline: the course's own examples; online: translation) ---- */
  route('word', (scr, p) => {
    const w = p.en || '', hit = DICT_INDEX().find(d => norm(d.en) === norm(w));
    const ex = allSentences().filter(s => s.en !== w && norm(' ' + s.en + ' ').includes(norm(w))).slice(0, 8);
    scr.innerHTML = topbar('📖 وشە') + `<div class="card hero center"><div class="en" style="font-size:40px;font-weight:800">${esc(w)}</div><div id="wk" style="font-size:20px;margin-top:6px">${esc(p.ku || (hit && hit.ku) || '...')}</div>
      <div class="row" style="justify-content:center;margin-top:12px"><button class="btn sm" id="ws" style="width:auto">${ic('volume-2', 18)} گوێ بگرە</button><button class="btn sm ghost" id="wsl" style="width:auto">🐢</button><button class="btn sm ghost" id="wsv" style="width:auto">⭐</button></div></div>
      <button class="btn royal" id="wv">🎬 بیبیستە لە ڤیدیۆی عێراقیدا</button>
      ${ex.length ? `<div class="section-title">💬 لە وانەکاندا</div>` + ex.map(s => `<div class="list-item"><button class="iconbtn" data-say="${esc(s.en)}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${tapWords(s.en)}</div><div class="ku small">${esc(s.ku)}</div></div></div>`).join('') : ''}`;
    $('#ws').onclick = () => speak(w); $('#wsl').onclick = () => speak(w, { slow: true }); speak(w);
    $('#wsv').onclick = () => saveWord(w, $('#wk').textContent);
    $('#wv').onclick = () => go('wordfind', { q: w });
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    if (!p.ku && !hit && online()) translate(w).then(k => { if ($('#wk')) $('#wk').textContent = k || ''; });
  });
  /* ---- Iraqi grammar notes ---- */
  route('argrammar', scr => {
    scr.innerHTML = topbar('📐 ڕێزمانی عێراقی بە کوردی') + `<div class="tip small">ڕێزمانی شێوەزاری بەغدادی بە زمانێکی سادە. دەست لە هەر نموونەیەک بدە بۆ گوێگرتن.</div>` +
      AR_GRAMMAR.map((g, i) => `<div class="card"><div class="row"><div style="font-size:30px">${g[0]}</div><b style="font-size:18px">${esc(g[1])}</b></div><div style="margin-top:8px;line-height:1.9">${esc(g[2])}</div>${g[3].map(x => `<div class="list-item" style="margin-top:8px"><button class="iconbtn" data-say="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en" style="font-size:18px">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')}<button class="btn sm ghost" data-pr="${i}" style="margin-top:8px">ڕاهێنان ▶</button></div>`).join('');
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    $$('[data-pr]').forEach(b => b.onclick = () => { const g = AR_GRAMMAR[+b.dataset.pr]; const pool = AR_GRAMMAR.flatMap(x => x[3]).map(x => ({ en: x[0], ku: x[1] })); runSession(makeSet(g[3].map(x => ({ en: x[0], ku: x[1] })).concat(shuffle(pool).slice(0, 3)), [], { sentences: 6, noMatch: true }), { xp: 8 }); });
  });

  /* ---- videos tab: the course's dialogue videos + real Iraqi videos from YouTube ---- */
  const AR_VQ = ['تعلم اللهجة العراقية', 'حوار باللهجة العراقية', 'كلمات عراقية ومعناها', 'مسلسل عراقي كوميدي', 'برنامج عراقي', 'العراقيين يتكلمون', 'سوالف عراقية'];
  route('videos', scr => {
    const acv = academyVideos(); let alive = true;
    scr.innerHTML = `<div class="row between"><h2 style="margin:0">🎬 ڤیدیۆ</h2><button class="btn sm ghost" id="wf" style="width:auto">🔎 وشە لە ڤیدیۆدا</button></div>
      <div class="section-title">🎭 ڤیدیۆی دیالۆگی وانەکان</div><div class="vrow">${videoThumbs(acv.slice(0, 18))}</div>
      <div class="section-title">🇮🇶 ڤیدیۆی ڕاستەقینەی عێراقی</div><div class="chips" id="vq">${AR_VQ.map((q, k) => `<button class="pchip ${k ? '' : 'on'}" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div><div id="vl" style="margin-top:10px"></div>`;
    $('#wf').onclick = () => go('wordfind');
    $$('.vthumb[data-v]').forEach(b => b.onclick = () => go('vplay', { id: b.dataset.v }));
    const load = async q => {
      const vl = $('#vl'); if (!vl) return;
      if (!online()) { vl.innerHTML = '<div class="card small">📡 بۆ ڤیدیۆی یوتیوب ئینتەرنێت پێویستە.</div>'; return; }
      vl.innerHTML = '<div class="spinner"></div>';
      let r = { vids: [] }; try { r = await ytSearch(q); } catch (e) {}
      if (!alive || !$('#vl')) return;
      vl.innerHTML = r.vids.length ? r.vids.slice(0, 20).map(v => `<button class="list-item tap" style="width:100%" data-yt="${v.id}" data-t="${esc(v.title)}"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" style="width:120px;height:68px;object-fit:cover;border-radius:12px;flex:none" loading="lazy"><div class="main" style="text-align:start"><div style="font-weight:700;font-size:14px">${esc(v.title)}</div><div class="small muted">${esc(v.ch || '')} ${v.len ? '· ' + esc(v.len) : ''}</div></div></button>`).join('') : '<div class="card small">هیچ ڤیدیۆیەک نەهات. دواتر هەوڵبدەرەوە.</div>';
      $$('[data-yt]', vl).forEach(b => b.onclick = () => go('ytwatch', { id: b.dataset.yt, title: b.dataset.t }));
    };
    $$('#vq [data-q]').forEach(b => b.onclick = () => { $$('#vq [data-q]').forEach(x => x.classList.toggle('on', x === b)); load(b.dataset.q); });
    load(AR_VQ[0]);
    return () => { alive = false; };
  });
  route('ytwatch', (scr, p) => {
    let player = null, alive = true;
    scr.innerHTML = topbar('🎬 ڤیدیۆ') + `<div class="wf-stage"><div class="wf-video" id="yv"><div class="wf-wait"><div class="spinner"></div></div></div></div><div style="font-weight:700;margin:10px 4px">${esc(p.title || '')}</div><div class="tip small">💡 دەست لە هەر وشەیەک بدە کە دەیبیستیت لە بەشی «🔎 وشە لە ڤیدیۆدا» بیدۆزەرەوە، یان لە فەرهەنگ وەریبگێڕە.</div>`;
    loadYTApi().then(ok => { if (!ok || !alive || !$('#yv')) return; $('#yv').innerHTML = '<div id="ytw"></div>'; player = new YT.Player('ytw', { videoId: p.id, width: '100%', height: '100%', playerVars: { autoplay: 1, playsinline: 1, rel: 0, cc_load_policy: 1, cc_lang_pref: 'ar', hl: 'ar', origin: location.origin } }); });
    return () => { alive = false; try { player && player.destroy(); } catch (e) {} };
  });

  /* ---- home for the Iraqi course ---- */
  route('home', scr => {
    streakAlive(); ensureQuests();
    const u = nextUnit(), todayXP = S.xpByDay[today()] || 0, due = srsDue().length;
    const dailyDone = S.daily.day === today() && S.daily.steps.length >= 4 && S.daily.steps.every(Boolean);
    const wod = wordOfDay(), acv = academyVideos();
    const picks = [acv.find(v => v.unit === u.id)].concat(shuffle(acv).slice(0, 6)).filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 6);
    const initial = (S.name || 'E').trim().charAt(0).toUpperCase();
    scr.innerHTML = `
    <div class="hhead"><div class="avatar-ring"><div>${esc(initial)}</div></div><div class="grow"><div class="muted small">${greeting()}</div><div style="font-size:20px;font-weight:800;line-height:1.3">${esc(S.name || 'فێرخوازی ئازیز')}</div></div>
      <button class="stat-pill" id="lng" title="زمان">🇮🇶</button><div class="stat-pill" style="color:#FB923C">${ic('flame', 18)}${S.streak}</div><div class="stat-pill" style="color:var(--gold)">${ic('star', 18)}${S.xp}</div></div>
    <div class="card hero daily-card tap" id="daily"><div class="row" style="gap:14px;align-items:center"><div class="tutor-head talk">${charSVG('Zainab')}</div>
      <div class="grow"><div class="kick">${ic('crown', 15)} مامۆستای عێراقی تۆ · زەینەب</div><div class="ttl">${dailyDone ? 'ئەمڕۆ نایاب بوویت! 🌟' : 'وانەی ئەمڕۆی عێراقی ئامادەیە'}</div><div class="small" style="opacity:.85">${dailyDone ? 'دەتوانیت ڕاهێنانی زیاتر بکەیت' : '١٠ خولەک · دیالۆگ، ڕستە، قسەکردن'}</div></div>
      <div style="position:relative">${ringSVG(todayXP / S.goal, '#E9C46A')}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1.1"><b style="font-size:18px">${todayXP}</b><span class="small" style="opacity:.7">/${S.goal} XP</span></div></div></div>
      <button class="btn" style="margin-top:16px">${ic(dailyDone ? 'refresh-cw' : 'play', 20)} ${dailyDone ? 'وانەیەکی تر' : 'دەستپێبکە'}</button></div>
    <div class="section-title">${ic('clapperboard', 20)} ڤیدیۆی دیالۆگەکان <button class="cnt" id="allv">هەمووی ◀</button></div><div class="vrow">${videoThumbs(picks)}</div>
    <div class="card tap" id="cont" style="margin-top:6px"><div class="row"><div style="width:58px;height:58px;border-radius:19px;display:grid;place-items:center;font-size:30px;background:${levelColor(u.level)}2e;border:1px solid ${levelColor(u.level)}66">${u.icon}</div>
      <div class="grow"><div class="small muted">بەردەوامبە · <span style="color:${levelColor(u.level)};font-weight:700">${u.level}</span></div><div style="font-weight:800;font-size:17px">${u.title}</div><div class="pbar" style="margin-top:7px;height:7px"><i style="width:${unitProgress(u) * 20}%"></i></div></div><span style="color:var(--gold)">${ic('chevron-left', 24)}</span></div></div>
    <div class="grid2" style="margin-bottom:14px">
      <button class="spot" id="gw" style="--c1:#7F1D1D;--c2:#C8102E"><span class="sk">${ic('search', 16)} وشە لە ڤیدیۆدا</span><b>بیستنی عێراقییەکان</b><span class="ss">هەر وشەیەک لە ڤیدیۆی ڕاستەقینەدا</span></button>
      <button class="spot" id="gg" style="--c1:#1E3A8A;--c2:#2563EB"><span class="sk">${ic('book', 16)} ڕێزمان</span><b>ڕێزمانی عێراقی</b><span class="ss">${AR_GRAMMAR.length} وانەی کورت بە کوردی</span></button></div>
    ${due ? `<div class="card tap row" id="rev" style="border-color:rgba(56,189,248,.4)"><div class="iconbtn" style="color:var(--info)">${ic('brain', 22)}</div><div class="grow"><b>${due} وشە و ڕستە چاوەڕێی دووبارەکردنەوەن</b><div class="small muted">ئێستا کاتی گونجاوە</div></div></div>` : ''}
    <div class="section-title">${ic('sparkles', 20)} ئامرازەکانی فێربوون</div><div class="card" style="padding:8px 10px 14px">${featureGrid()}</div>
    <div class="section-title">${ic('list-checks', 20)} ئەرکەکانی ئەمڕۆ</div>
    <div class="card">${S.quests.list.map(q => { const def = QUEST_POOL.find(x => x.id === q.id); return `<div class="row" style="margin:8px 0"><div class="iconbtn" style="width:38px;height:38px;${q.done ? 'background:var(--emer);color:#fff' : ''}">${q.done ? ic('check', 18) : def.icon}</div><div class="grow"><div style="font-size:14.5px;font-weight:700">${def.t.replace('{n}', q.n)}</div><div class="pbar" style="height:6px;margin-top:5px"><i style="width:${100 * q.p / q.n}%"></i></div></div><div class="small muted">${q.p}/${q.n}</div></div>`; }).join('')}</div>
    <div class="section-title">${ic('lightbulb', 20)} وشەی ئەمڕۆ</div>
    <div class="card row tap" id="wod"><div style="font-size:44px">${wod.e || '💡'}</div><div class="grow"><div class="disp en" style="font-size:28px;font-weight:800">${esc(wod.en)}</div><div class="muted">${esc(wod.ku)}</div></div><button class="iconbtn" id="wods">${ic('volume-2', 20)}</button></div>
    <div class="section-title">${ic('graduation-cap', 20)} ئاستەکان</div>
    ${LEVELS.map(L => { const us = UNITS.filter(x => x.level === L.id); const pr = us.reduce((a, x) => a + unitProgress(x), 0) / (us.length * 5); return `<div class="list-item tap" data-lv="${L.id}"><span class="level-badge" style="background:${L.color}">${L.id}</span><div class="main"><div style="font-weight:700">${L.name} <span class="small muted">· ${us.length} یەکە</span></div><div class="pbar" style="height:6px;margin-top:6px"><i style="width:${pr * 100}%"></i></div></div><div class="small muted">${Math.round(pr * 100)}%</div></div>`; }).join('')}
    <div class="center small muted" style="margin:28px 0 6px">${ic('crown', 14)} دروستکراوە لەلایەن گەشتیار یوسف و تیمی پرۆفیسۆر</div>`;
    $('#daily').onclick = () => go('daily');
    $('#cont').onclick = () => go('unit', { id: u.id });
    if ($('#rev')) $('#rev').onclick = () => go('review');
    $('#wod').onclick = () => wordPopup(wod.en);
    $('#wods').onclick = e => { e.stopPropagation(); speak(wod.en); };
    $('#allv').onclick = () => go('videos', {}, { root: true });
    $('#gw').onclick = () => go('wordfind'); $('#gg').onclick = () => go('argrammar');
    $('#lng').onclick = () => go('settings');
    $$('.vthumb[data-v]').forEach(b => b.onclick = () => go('vplay', { id: b.dataset.v }));
    $$('[data-lv]').forEach(b => b.onclick = () => go('course', { level: b.dataset.lv }));
    bindFeatures(scr);
  });
}

/* ---- the Iraqi course's own feature grid ---- */
if (IS_AR) {
  FEATURES.length = 0;
  FEATURES.push(
    ['فێربوون 📘', [['daily', 'play', 'وانەی ئەمڕۆ', '#D4AF37'], ['course', 'graduation-cap', 'هەموو یەکەکان', '#2563EB'], ['argrammar', 'book', 'ڕێزمانی عێراقی', '#7C3AED'], ['phrasebook', 'map-pin', 'ڕستەی گەشت', '#0891B2'], ['dict', 'search', 'فەرهەنگ', '#16A34A'], ['translator', 'globe', 'وەرگێڕ', '#0EA5E9'], ['wordfind', 'circle-play', 'وشە لە ڤیدیۆدا', '#DC2626'], ['inbox', 'share-2', 'فێربوون لە مۆبایلەکەت', '#059669']]],
    ['قسەکردن و گوێگرتن 🎙️', [['speakquiz', 'mic', 'پرسیاری دەنگی', '#E11D48'], ['shadow', 'audio-lines', 'لاسایکردنەوە', '#9333EA'], ['dictation', 'headphones', 'گوێ بگرە و بنووسە', '#0F766E'], ['review', 'brain', 'پێداچوونەوە', '#38BDF8'], ['saved', 'star', 'وشە پاشەکەوتکراوەکان', '#F59E0B']]],
    ['یاری 🎮', [['memory', 'layers', 'یاری یادەوەری', '#DB2777'], ['speed', 'zap', 'خێرایی', '#F97316'], ['rain', 'sparkles', 'بارانی وشە', '#06B6D4'], ['duel', 'target', 'ململانێ', '#B91C1C'], ['scramble', 'puzzle', 'ڕێکخستنی پیت', '#65A30D'], ['spin', 'sparkles', 'چەرخی بەخت', '#D4AF37'], ['challenge', 'target', 'چالێنجی ڕۆژانە', '#E11D48']]]
  );
}
