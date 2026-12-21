/* ===================== PRACTICE HUB, REELS, REVIEW, DICTIONARY, READING ===================== */
route('practice', scr => {
  const grp = (t, tiles) => `<div class="section-title">${t}</div><div class="grid2">${tiles.join('')}</div>`;
  scr.innerHTML = `<h2 style="margin:4px 0 4px">🎯 ڕاهێنان</h2><div class="muted small">زیاتر لە ٣٠ ئامراز بۆ فێربوونی ڕاستەقینە</div>` +
    grp('🎙️ قسەکردن و دەربڕین', [
      tileHTML('partner', '🗣️', 'هاوڕێی گفتوگۆ', '٧ سیناریۆی ڕاستەقینە', '#8B5CF6'),
      tileHTML('calls', '📞', 'پەیوەندی ڕاهێنان', 'وەڵامی تەلەفۆن بدەرەوە', '#22C55E'),
      tileHTML('sounds', '👄', 'ڕاهێنەری دەربڕین', 'دەنگە سەختەکان بۆ کورد', '#F59E0B'),
      tileHTML('shadow', '🪞', 'سێبەر (Shadowing)', 'گوێبگرە و دووبارەی بکەرەوە', '#06B6D4'),
      tileHTML('speakquiz', '🎤', 'پێشبڕکێی دەنگی', 'پرسیار بە دەنگ، وەڵام بە دەنگ', '#EC4899', 'نوێ'),
      tileHTML('rain', '🌧️', 'بارانی وشە', 'وشەکان بڵێ پێش کەوتن', '#3B82F6', 'یاری')]) +
    grp('🎮 یاری و پێشبڕکێ', [
      tileHTML('duel', '⚔️', 'جەنگی دوو کەسی', 'لەسەر یەک مۆبایل', '#EF4444'),
      tileHTML('league', '🏆', 'لیگی هەفتانە', 'دژی شارە کوردییەکان', '#FBBF24'),
      tileHTML('verbs', '🔁', 'فرمانە نائاساییەکان', '٥٦ فرمان + یاری', '#14B8A6'),
      tileHTML('review', '🧠', 'دووبارەکردنەوەی زیرەک', 'کارتی فلاش (SRS)', '#6366F1')]) +
    grp('📚 خوێندنەوە و گوێگرتن', [
      tileHTML('stories', '📖', 'چیرۆکی دوو زمانی', 'دەست لە وشە بدە', '#8B5CF6'),
      tileHTML('dictation', '✍️', 'دیکتە', 'گوێبگرە و بینووسە', '#06B6D4'),
      tileHTML('wiki', '🌐', 'خوێندنەوەی ڕاستەقینە', 'وتاری ویکیپیدیا (ئۆنلاین)', '#22C55E', 'ئۆنلاین'),
      tileHTML('trivia', '❓', 'پرسیاری گشتی', 'زانیاری بە ئینگلیزی (ئۆنلاین)', '#F97316', 'ئۆنلاین')]) +
    grp('🧩 ڕێزمان و زمانی سروشتی', [
      tileHTML('grammar', '🧩', 'ڕێزمان بە کوردی', kuNum(GRAMMAR.length) + ' وانە + تاقیکردنەوە', '#3B82F6'),
      tileHTML('mistakes', '🚫', 'هەڵەی کوردانە', 'هەڵە باوەکانی کورد', '#EF4444'),
      tileHTML('american', '🇺🇸', 'وەک ئەمریکی قسە بکە', 'gonna، wanna، slang', '#6366F1'),
      tileHTML('phrasal', '🔗', 'Phrasal Verbs', kuNum(PHRASAL.length) + ' فرمانی لێکدراو', '#14B8A6'),
      tileHTML('idioms', '🎭', 'Idioms', kuNum(IDIOMS.length) + ' دەستەواژەی ناوازە', '#EC4899'),
      tileHTML('write', '📝', 'نووسین و پشکنین', 'هەڵەکانت ڕاست دەکاتەوە', '#F59E0B')]) +
    grp('🛠️ ئامرازەکان', [
      tileHTML('camera', '📷', 'کامێرای جادوویی', 'وێنە بگرە، ناوەکەی فێربە', '#8B5CF6'),
      tileHTML('translator', '🔄', 'وەرگێڕ', 'کوردی ⇄ ئینگلیزی (ئۆنلاین)', '#06B6D4', 'ئۆنلاین'),
      tileHTML('saved', '⭐', 'وشەکانی من', 'پاشەکەوتکراوەکان', '#FBBF24'),
      tileHTML('lock', '🔒', 'کاتی تیکتۆک بەدەستبهێنە', 'ئەپەکان بە پرسیار بکەرەوە', '#EF4444')]);
  bindTiles(scr);
});

/* ---------------- REELS (TikTok-style learning feed) ---------------- */
const REEL_BG = [['#6366F1', '#EC4899'], ['#0EA5E9', '#22C55E'], ['#F97316', '#DB2777'], ['#8B5CF6', '#06B6D4'], ['#14B8A6', '#3B82F6'], ['#E11D48', '#7C3AED'], ['#F59E0B', '#EF4444'], ['#10B981', '#6366F1']];
function makeReel() {
  const kinds = ['dialogue', 'phrase', 'idiom', 'american', 'mistake', 'quiz', 'say', 'story', 'quote', 'verb', 'phrasal', 'listen'];
  if (online()) kinds.push('wiki', 'joke', 'trivia', 'joke');
  const k = pick(kinds);
  const u = pick(UNITS.filter(x => levelIndex(x.level) <= levelIndex(S.level) + 1));
  switch (k) {
    case 'dialogue': { const s = Math.floor(Math.random() * (u.d.length - 2)); const ls = u.d.slice(s, s + 3); return { k, tag: '💬 دیالۆگ · ' + u.title, lines: ls, who: u.who, say: ls.map(l => [l[1], l[0]]) }; }
    case 'phrase': { const p = pick(u.p); return { k, tag: '✨ ڕستەی ڕۆژانە', en: p[0], ku: p[1], icon: u.icon, say: [[p[0], 0]] }; }
    case 'idiom': { const p = pick(IDIOMS); return { k, tag: '🎭 Idiom', en: p[0], ku: p[1], ex: p[2], icon: '🎭', say: [[p[0], 0], [p[2], 1]] }; }
    case 'american': { const p = pick(AMERICAN); return { k, tag: '🇺🇸 وەک ئەمریکی قسە بکە', en: p[0], ku: p[3], ex: p[2], note: '= ' + p[1], icon: '🗽', say: [[p[2], 0]] }; }
    case 'mistake': { const m = pick(MISTAKES); return { k, tag: '🚫 هەڵەی باوی کورد', wrong: m[1], right: m[2], ku: m[3], say: [[m[2], 0]] }; }
    case 'quiz': { const sp = allSentences(u.level); const s = pick(sp); return { k, tag: '❓ پرسیاری خێرا', q: s.ku, choices: shuffle([s.en, ...distractors(s.en, sp, 2)]), answer: s.en }; }
    case 'say': { const p = pick(u.d); return { k, tag: '🎙️ بیڵێ!', en: p[1], ku: p[2], say: [[p[1], 0]] }; }
    case 'story': { const st = pick(STORIES); const l = pick(st.lines); return { k, tag: '📖 ' + st.title, en: l[0], ku: l[1], icon: st.icon, say: [[l[0], 0]] }; }
    case 'quote': { const q = pick(QUOTES); return { k, tag: '💡 وتەی ڕۆژ', en: q[0], ku: q[1], icon: '💡', say: [[q[0], 0]] }; }
    case 'verb': { const v = pick(IRREGULAR); return { k, tag: '🔁 فرمانی نائاسایی', en: v[0] + ' → ' + v[1] + ' → ' + v[2], ku: v[3], icon: '🔁', say: [[v[0] + ', ' + v[1] + ', ' + v[2], 0]] }; }
    case 'phrasal': { const p = pick(PHRASAL); return { k, tag: '🔗 Phrasal Verb', en: p[0], ku: p[1], ex: p[2], icon: '🔗', say: [[p[0], 0], [p[2], 1]] }; }
    case 'listen': { const sp = allSentences(u.level); const s = pick(sp); return { k, tag: '🎧 گوێ بگرە: چی گوت؟', choices: shuffle([s.ku, ...distractors(s.ku, sp, 2, 'ku')]), answer: s.ku, en: s.en, say: [[s.en, 0]] }; }
    case 'wiki': return { k, tag: '🌐 زانیاری ڕاستەقینە', loading: true };
    case 'joke': return { k, tag: '😂 نوکتەی ئینگلیزی', loading: true };
    case 'trivia': return { k, tag: '🧠 پرسیاری جیهانی', loading: true };
  }
}
function reelHTML(r, n) {
  const [c1, c2] = REEL_BG[n % REEL_BG.length];
  let body = '';
  if (r.k === 'dialogue') body = r.lines.map(l => `<div class="line" style="margin:12px 0;${l[0] ? 'text-align:left' : ''}"><div class="small" style="opacity:.75">${avatarFor(r.who[l[0]], l[0])} <span class="en">${esc(r.who[l[0]])}</span></div><div class="mid en">${tapWords(l[1])}</div><div class="kur" style="font-size:15px">${esc(l[2])}</div></div>`).join('');
  else if (r.k === 'mistake') body = `<div class="line emoji-big">🚫</div><div class="line big en"><s style="opacity:.75">${esc(r.wrong)}</s></div><div class="line big en" style="color:#BBF7D0">✓ ${esc(r.right)}</div><div class="line kur">${esc(r.ku)}</div>`;
  else if (r.k === 'quiz') body = `<div class="line mid">${esc(r.q)}</div><div class="line">${r.choices.map(c => `<button class="opt en">${esc(c)}</button>`).join('')}</div>`;
  else if (r.k === 'listen') body = `<div class="line emoji-big">🎧</div><button class="line opt center" data-replay="1" style="text-align:center">🔊 دووبارە گوێ بگرە</button><div class="line">${r.choices.map(c => `<button class="opt">${esc(c)}</button>`).join('')}</div>`;
  else if (r.k === 'say') body = `<div class="line emoji-big">🎙️</div><div class="line big en">${tapWords(r.en)}</div><div class="line kur">${esc(r.ku)}</div><button class="line opt center" data-mic="1" style="text-align:center">🎙️ دەست لێبدە و بیڵێ</button><div class="line heard" style="margin-top:8px"></div>`;
  else if (r.loading) body = `<div class="spinner" style="border-top-color:#fff"></div>`;
  else body = `<div class="line emoji-big">${r.icon || '✨'}</div><div class="line big en">${tapWords(r.en)}</div>${r.note ? `<div class="line en" style="opacity:.8">${esc(r.note)}</div>` : ''}<div class="line kur">${esc(r.ku)}</div>${r.ex ? `<div class="line en" style="margin-top:14px;font-size:17px;opacity:.9">“${tapWords(r.ex)}”</div>` : ''}`;
  return `<div class="reel" data-n="${n}"><div class="bgx" style="background:conic-gradient(from 0deg, ${c1}, ${c2}, ${c1})"></div><div class="cnt"><span class="tag">${r.tag}</span><div class="body">${body}</div></div>
   <div class="side"><button data-a="like">🤍</button><small>${kuNum(10 + Math.floor(Math.random() * 990))}</small><button data-a="save">⭐</button><small>پاشەکەوت</small><button data-a="say">🔊</button><small>گوێگرتن</small><button data-a="share">📤</button><small>ناردن</small></div>
   <div class="hint">⬆ بۆ ڕیلی داهاتوو بخلیسکێنە</div></div>`;
}
async function fillOnlineReel(r, el) {
  const body = $('.body', el); if (!body) return;
  if (r.k === 'wiki') {
    const j = await httpJSON('https://simple.wikipedia.org/api/rest_v1/page/random/summary');
    if (!j || !j.extract) { body.innerHTML = '<div class="mid">ئینتەرنێت نییە 📡</div>'; return; }
    const txt = j.extract.split('. ').slice(0, 2).join('. ').slice(0, 260);
    r.en = txt; r.say = [[txt, 0]];
    body.innerHTML = `<div class="mid en" style="font-size:24px;margin-bottom:8px">${esc(j.title)}</div><div class="en" style="font-size:18px;line-height:1.6">${tapWords(txt)}</div><button class="opt center" data-tr="1" style="text-align:center;margin-top:14px">🔄 وەرگێڕان بۆ کوردی</button><div class="kur" data-out></div>`;
  } else if (r.k === 'joke') {
    const j = await httpJSON('https://icanhazdadjoke.com/', 'application/json');
    if (!j || !j.joke) { body.innerHTML = '<div class="mid">ئینتەرنێت نییە 📡</div>'; return; }
    r.en = j.joke; r.say = [[j.joke, 0]];
    body.innerHTML = `<div class="emoji-big">😂</div><div class="mid en">${tapWords(j.joke)}</div><button class="opt center" data-tr="1" style="text-align:center;margin-top:14px">🔄 وەرگێڕان بۆ کوردی</button><div class="kur" data-out></div>`;
  } else if (r.k === 'trivia') {
    const j = await httpJSON('https://opentdb.com/api.php?amount=1&type=multiple&difficulty=easy');
    const q = j && j.results && j.results[0];
    if (!q) { body.innerHTML = '<div class="mid">ئینتەرنێت نییە 📡</div>'; return; }
    const dec = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
    r.q = dec(q.question); r.answer = dec(q.correct_answer); r.choices = shuffle([r.answer, ...q.incorrect_answers.map(dec)]); r.say = [[r.q, 0]];
    body.innerHTML = `<div class="small" style="opacity:.8">${esc(dec(q.category))}</div><div class="mid en">${tapWords(r.q)}</div>${r.choices.map(c => `<button class="opt en">${esc(c)}</button>`).join('')}<button class="opt center" data-tr="1" style="text-align:center;background:rgba(0,0,0,.25)">🔄 وەرگێڕانی پرسیار</button><div class="kur" data-out></div>`;
    bindReelOpts(r, el);
  }
  const tr = $('[data-tr]', el);
  if (tr) tr.onclick = async e => { e.stopPropagation(); tr.textContent = '...'; const out = await translate(r.q || r.en); $('[data-out]', el).textContent = out || 'وەرگێڕان سەرکەوتوو نەبوو'; tr.remove(); };
}
function bindReelOpts(r, el) {
  $$('.opt:not([data-mic]):not([data-replay]):not([data-tr])', el).forEach(b => b.onclick = () => {
    if (el.dataset.answered) return; el.dataset.answered = 1;
    const ok = b.textContent === r.answer;
    b.classList.add(ok ? 'right' : 'wrong'); sfx(ok ? 'ok' : 'bad');
    if (!ok) $$('.opt', el).forEach(x => { if (x.textContent === r.answer) x.classList.add('right'); });
    if (ok) addXP(2);
    if (r.k === 'quiz') speak(r.answer); else if (r.k === 'listen') speak(r.en);
  });
}
route('reels', scr => {
  scr.className = 'full';
  scr.innerHTML = '<div id="reels"></div>';
  const box = $('#reels'); let n = 0, alive = true, current = null;
  const data = {};
  const add = cnt => { for (let i = 0; i < cnt; i++) { const r = makeReel(); data[n] = r; box.insertAdjacentHTML('beforeend', reelHTML(r, n)); const el = box.lastElementChild; bind(r, el); if (r.loading) fillOnlineReel(r, el); n++; } };
  function bind(r, el) {
    bindReelOpts(r, el);
    const mic = $('[data-mic]', el);
    if (mic) mic.onclick = async () => { mic.textContent = '👂 گوێ دەگرم...'; const res = await listen(); if (!alive) return; mic.textContent = '🎙️ دووبارە'; if (!res.ok) { $('.heard', el).textContent = speechErrText(res.err); return; } const b = bestSim(r.en, res.alts), pct = Math.round(b.score * 100); $('.heard', el).innerHTML = markWords(r.en, b.text) + ' · <b>' + pct + '%</b>'; sfx(pct >= 70 ? 'ok' : 'bad'); S.stats.speaks++; questProgress('speak'); if (pct >= 70) addXP(3); };
    const rp = $('[data-replay]', el); if (rp) rp.onclick = () => speak(r.en);
    $$('.side button', el).forEach(b => b.onclick = () => {
      const a = b.dataset.a;
      if (a === 'like') { b.textContent = b.textContent === '❤️' ? '🤍' : '❤️'; b.animate([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], 300); }
      if (a === 'say') playReel(r);
      if (a === 'save') { const en = r.en || (r.lines && r.lines[0][1]) || r.right || r.answer; const ku = r.ku || (r.lines && r.lines[0][2]) || ''; if (en) saveWord(en, ku); }
      if (a === 'share') { const t = (r.en || r.right || r.q || (r.lines || []).map(l => l[1]).join('\n')) + '\n' + (r.ku || '') + '\n\n📲 ProfessorAcademy'; A ? A.shareText(t) : toast(t); }
    });
  }
  async function playReel(r) { if (!r.say) return; for (const [t, v] of r.say) { if (!alive || current !== r) break; await speak(t, { gender: r.who ? voiceFor(r.who, v) : (v ? 'm' : 'f') }); await sleep(250); } }
  add(4);
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting && e.intersectionRatio > .6) {
      const el = e.target; el.classList.add('vis'); const k = +el.dataset.n; const r = data[k];
      if (current !== r) { current = r; stopSpeak(); S.stats.reels++; questProgress('reels'); save(); setTimeout(() => { if (current === r && r.k !== 'quiz' && r.k !== 'trivia') playReel(r); }, 700); }
      if (k >= n - 2) { add(3); $$('.reel', box).forEach(x => io.observe(x)); }
    }
  }, { root: box, threshold: [.6] });
  $$('.reel', box).forEach(x => io.observe(x));
  return () => { alive = false; io.disconnect(); };
});

/* ---------------- REVIEW (flashcards + SRS) ---------------- */
route('review', scr => {
  let cards = srsDue().slice(0, 20), i = 0, flipped = false, mode = 'due';
  if (!cards.length) { cards = shuffle(Object.values(S.srs)).slice(0, 15); mode = 'free'; }
  if (!cards.length) { cards = shuffle(allSentences(S.level)).slice(0, 10).map(s => ({ en: s.en, ku: s.ku })); mode = 'new'; }
  function show() {
    if (i >= cards.length) { addXP(8); confetti(); scr.innerHTML = topbar('🧠 دووبارەکردنەوە') + '<div class="center" style="padding-top:40px"><div class="mascot">🧠</div><h2>تەواو بوو!</h2><div class="muted">مێشکت بەهێزتر بوو 💪 · +٨ XP</div><button class="btn" style="margin-top:24px" onclick="back()">گەڕانەوە</button></div>'; return; }
    const c = cards[i]; flipped = false;
    scr.innerHTML = topbar('🧠 دووبارەکردنەوە', `<span class="chip">${kuNum(i + 1)}/${kuNum(cards.length)}</span>`) +
      `${mode !== 'due' ? '<div class="tip small">هیچ شتێک لە کاتی دووبارەکردنەوەدا نییە — ڕاهێنانی ئازاد</div>' : ''}
       <div class="flash" id="fl"><div class="in"><div class="face front"><div class="small" style="opacity:.8">ماناکەی چییە؟</div><div class="en" style="font-size:${c.en.length > 30 ? 22 : 30}px;font-weight:800;margin:10px 0">${esc(c.en)}</div><div style="font-size:13px;opacity:.8">👆 دەست لێبدە بۆ وەرگێڕان</div></div>
       <div class="face back"><div style="font-size:22px;font-weight:700">${esc(c.ku)}</div><div class="en muted" style="margin-top:10px">${esc(c.en)}</div></div></div></div>
       <div id="gr" class="hide"><div class="small muted center" style="margin-bottom:8px">چەندت لەبیر بوو؟</div><div class="grid3"><button class="btn bad sm" data-g="0" style="width:100%">😵 لەبیرم نەبوو</button><button class="btn ghost sm" data-g="1" style="width:100%">🤔 بە زەحمەت</button><button class="btn ok sm" data-g="2" style="width:100%">😎 ئاسان</button></div></div>
       <div class="row" style="justify-content:center;margin-top:14px"><button class="btn sm ghost" id="sp">🔊 گوێگرتن</button><button class="btn sm ghost" id="sk">🎙️ بیڵێ</button></div><div class="heard" id="hd"></div>`;
    speak(c.en);
    $('#fl').onclick = () => { flipped = !flipped; $('#fl').classList.toggle('flip', flipped); $('#gr').classList.remove('hide'); };
    $('#sp').onclick = () => speak(c.en);
    $('#sk').onclick = async () => { const r = await listen(); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const b = bestSim(c.en, r.alts); $('#hd').innerHTML = markWords(c.en, b.text) + ' · ' + Math.round(b.score * 100) + '%'; S.stats.speaks++; questProgress('speak'); };
    $$('[data-g]').forEach(b => b.onclick = () => { const g = +b.dataset.g; if (S.srs[srsKey(c.en)]) { srsGrade(c.en, g > 0); if (g === 2) { const x = S.srs[srsKey(c.en)]; x.due += x.ivl * 864e5 * .3; } } else srsAdd(c.en, c.ku); save(); sfx(g ? 'ok' : 'bad'); i++; show(); });
  }
  show();
});

/* ---------------- DICTIONARY ---------------- */
route('dict', scr => {
  scr.innerHTML = `<h2 style="margin:4px 0 12px">📖 فەرهەنگ</h2><input id="q" placeholder="بە ${window.LNAME ? LNAME() : "ئینگلیزی"} یان کوردی بگەڕێ..." autocomplete="off">
    <div class="row" style="margin:10px 0"><button class="btn sm ghost grow" id="tr">🔄 وەرگێڕ</button><button class="btn sm ghost grow" id="sv">⭐ وشەکانم (${kuNum(S.saved.length)})</button><button class="btn sm ghost grow" id="cam">📷 کامێرا</button></div><div id="res"></div>`;
  const res = $('#res');
  const showList = list => { res.innerHTML = list.slice(0, 60).map(d => `<div class="list-item tap" data-en="${esc(d.en)}" data-ku="${esc(d.ku)}"><button class="iconbtn" data-say="${esc(d.en)}">🔊</button><div class="main"><div class="en">${esc(d.en)}</div><div class="ku">${esc(d.ku)}</div></div><span class="small muted">${esc(d.src || '')}</span></div>`).join('') || '<div class="center muted" style="margin-top:20px">نەدۆزرایەوە</div>'; bind(); };
  const bind = () => { $$('[data-say]', res).forEach(b => b.onclick = e => { e.stopPropagation(); speak(b.dataset.say); }); $$('[data-en]', res).forEach(x => x.onclick = () => go('word', { en: x.dataset.en, ku: x.dataset.ku })); };
  const run = () => {
    const q = $('#q').value.trim().toLowerCase();
    if (!q) { res.innerHTML = '<div class="section-title">🔤 وشەکانی ئاستەکەت</div>'; const l = allWords(S.level).map(w => ({ en: w.en, ku: w.ku, src: w.e })); res.insertAdjacentHTML('beforeend', l.map(d => `<div class="list-item tap" data-en="${esc(d.en)}" data-ku="${esc(d.ku)}"><button class="iconbtn" data-say="${esc(d.en)}">🔊</button><div class="main"><div class="en">${esc(d.en)}</div><div class="ku">${esc(d.ku)}</div></div><span style="font-size:22px">${d.src}</span></div>`).join('')); bind(); return; }
    const hits = DICT_INDEX().filter(d => d.en.toLowerCase().includes(q) || d.ku.includes(q)).sort((a, b) => (a.en.toLowerCase().indexOf(q) - b.en.toLowerCase().indexOf(q)) || a.en.length - b.en.length);
    showList(hits);
    if (/^[a-z' -]+$/i.test(q) && online()) res.insertAdjacentHTML('afterbegin', `<button class="list-item tap" style="width:100%" id="onl"><div style="font-size:24px">🌐</div><div class="main" style="text-align:start"><b class="en">${esc(q)}</b><div class="small muted">گەڕان لە فەرهەنگی ئۆنلاین (پێناسە + دەنگی ڕاستەقینە)</div></div></button>`);
    const o = $('#onl'); if (o) o.onclick = () => go('word', { en: q });
  };
  $('#q').oninput = run; run();
  $('#tr').onclick = () => go('translator'); $('#sv').onclick = () => go('saved'); $('#cam').onclick = () => go('camera');
});

route('word', (scr, p) => {
  const w = p.en; let alive = true;
  const off = DICT_INDEX().find(d => d.en.toLowerCase() === w.toLowerCase());
  scr.innerHTML = topbar('📖 وشە') + `<div class="wordpic hide" id="wpic"></div><div class="card hero"><div class="row between"><div class="en" style="font-size:34px;font-weight:900">${esc(w)}</div><button class="iconbtn" id="sp" style="background:rgba(255,255,255,.2)">🔊</button></div><div id="ph" class="en" style="opacity:.85"></div><div id="ku" style="font-size:20px;margin-top:6px">${esc(p.ku || (off && off.ku) || '')}</div></div>
    <div class="row"><button class="btn sm ghost grow" id="slow">🐢 هێواش</button><button class="btn sm ghost grow" id="mic">🎙️ بیڵێ</button><button class="btn sm grow" id="sv">⭐ پاشەکەوت</button></div><div class="heard" id="hd" style="margin:8px 0"></div>
    ${off && off.ex ? `<div class="card"><div class="small muted">نموونە</div><div class="en" style="font-size:17px">${tapWords(off.ex)}</div></div>` : ''}
    <div id="online">${online() ? '<div class="spinner"></div>' : '<div class="tip small">📡 بۆ پێناسەی تەواو، دەنگی ڕاستەقینە و هاومانا، ئینتەرنێت پێویستە.</div>'}</div>`;
  $('#sp').onclick = () => speak(w); $('#slow').onclick = () => speak(w, { slow: true }); speak(w);
  if (w.split(' ').length <= 2) wordImage(w).then(u => { const el = $('#wpic'); if (u && el && alive) { el.style.backgroundImage = `url('${u}')`; el.classList.remove('hide'); } });
  $('#sv').onclick = () => saveWord(w, $('#ku').textContent);
  $('#mic').onclick = async () => { const r = await listen(); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const b = bestSim(w, r.alts); const pct = Math.round(b.score * 100); $('#hd').innerHTML = markWords(w, b.text) + ' · <b>' + pct + '%</b>'; sfx(pct >= 70 ? 'ok' : 'bad'); };
  if (online()) (async () => {
    const isWord = /^[a-z'-]+$/i.test(w.trim());
    const [dj, syn, ku] = await Promise.all([
      isWord ? httpJSON('https://api.dictionaryapi.dev/api/v2/entries/en/' + encodeURIComponent(w.toLowerCase())) : null,
      isWord ? httpJSON('https://api.datamuse.com/words?rel_syn=' + encodeURIComponent(w.toLowerCase()) + '&max=8') : null,
      (!p.ku && !off) ? translate(w) : null
    ]);
    if (!alive) return;
    if (ku) $('#ku').textContent = ku;
    let html = '';
    const e = Array.isArray(dj) && dj[0];
    if (e) {
      const ph = (e.phonetics || []).find(x => x.text) || {}; if (ph.text) $('#ph').textContent = ph.text;
      const au = (e.phonetics || []).find(x => x.audio && x.audio.includes('-us')) || (e.phonetics || []).find(x => x.audio);
      if (au) html += `<button class="btn sm" id="nat" style="margin-bottom:12px">🎧 دەنگی خاوەن زمان (${au.audio.includes('-uk') ? 'UK' : 'US'})</button>`;
      for (const m of (e.meanings || []).slice(0, 3)) {
        html += `<div class="card"><span class="chip en">${esc(m.partOfSpeech)}</span>` + m.definitions.slice(0, 2).map(d => `<div class="en" style="margin-top:8px">• ${tapWords(d.definition)}</div>${d.example ? `<div class="en muted small" style="margin-inline-start:14px">“${esc(d.example)}”</div>` : ''}`).join('') + `<button class="btn sm ghost" data-trd="${esc(m.definitions[0].definition)}" style="margin-top:8px">🔄 وەرگێڕانی پێناسە</button><div class="small" data-o></div></div>`;
      }
      if (au) setTimeout(() => { const b = $('#nat'); if (b) b.onclick = () => A ? A.playUrl(au.audio) : new Audio(au.audio).play(); }, 0);
    }
    if (Array.isArray(syn) && syn.length) html += `<div class="card"><div class="small muted">هاومانا (Synonyms)</div><div class="row wrap" style="margin-top:8px">${syn.map(s => `<button class="chip en" data-w="${esc(s.word)}">${esc(s.word)}</button>`).join('')}</div></div>`;
    $('#online').innerHTML = html || '<div class="muted small center">زانیاری زیاتر نەدۆزرایەوە</div>';
    $$('[data-w]', scr).forEach(b => b.onclick = () => go('word', { en: b.dataset.w }));
    $$('[data-trd]', scr).forEach(b => b.onclick = async () => { b.textContent = '...'; const o = await translate(b.dataset.trd); b.nextElementSibling.textContent = o || '—'; b.remove(); });
    S.stats.online++; save();
  })();
  return () => { alive = false; };
});

route('saved', scr => {
  const draw = () => {
    scr.innerHTML = topbar('⭐ وشەکانی من', S.saved.length ? '<button class="btn sm" id="pr">ڕاهێنان ▶</button>' : '') +
      (S.saved.length ? S.saved.map((w, k) => `<div class="list-item"><button class="iconbtn" data-say="${esc(w.en)}">🔊</button><div class="main"><div class="en">${esc(w.en)}</div><div class="ku">${esc(w.ku)}</div></div><button class="iconbtn" data-del="${k}">🗑</button></div>`).join('') : '<div class="center muted" style="margin-top:40px"><div style="font-size:50px">⭐</div>هێشتا هیچ وشەیەکت پاشەکەوت نەکردووە.<br>لە هەر شوێنێک دەست لە ⭐ بدە.</div>');
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    $$('[data-del]').forEach(b => b.onclick = () => { S.saved.splice(+b.dataset.del, 1); save(); draw(); });
    if ($('#pr')) $('#pr').onclick = () => { const items = S.saved.slice(0, 12).map(w => ({ en: w.en, ku: w.ku })); runSession(makeSet(items.filter(x => x.en.includes(' ')), items.filter(x => !x.en.includes(' ')), { sentences: 6, words: 6 }), { xp: 10 }); };
  };
  draw();
});

/* ---------------- TRANSLATOR (online) ---------------- */
route('translator', scr => {
  let dir = 'ku-en';
  scr.innerHTML = topbar('🔄 وەرگێڕ') + `<div class="seg" style="margin-bottom:12px" id="dir"><button data-d="ku-en" class="on">کوردی ← ${window.LNAME ? LNAME() : "ئینگلیزی"}</button><button data-d="en-ku">${window.APP_LANG === "ar" ? "عراقي" : "English"} → کوردی</button></div>
    <textarea id="in" rows="4" placeholder="دەقەکە لێرە بنووسە..."></textarea><div class="row" style="margin:10px 0"><button class="btn grow" id="go">وەرگێڕان</button><button class="iconbtn" id="mic">🎙️</button></div><div id="out"></div>
    ${!online() ? '<div class="tip small">📡 وەرگێڕ پێویستی بە ئینتەرنێتە. بەبێ ئینتەرنێت دەتوانیت فەرهەنگی ئۆفلاین بەکاربهێنیت.</div>' : ''}`;
  $$('#dir button').forEach(b => b.onclick = () => { $$('#dir button').forEach(x => x.classList.remove('on')); b.classList.add('on'); dir = b.dataset.d; $('#in').classList.toggle('en', dir === 'en-ku'); });
  $('#mic').onclick = async () => { if (dir !== 'en-ku') { toast('بۆ دەنگ، ئاراستەی دووەم هەڵبژێرە'); return; } const r = await listen(); if (r.ok) $('#in').value = r.alts[0]; else toast(speechErrText(r.err)); };
  $('#go').onclick = async () => {
    const t = $('#in').value.trim(); if (!t) return;
    if (!online()) { toast('ئینتەرنێت نییە 📡'); return; }
    $('#out').innerHTML = '<div class="spinner"></div>';
    const TL = window.APP_LANG === 'ar' ? 'ar' : 'en'; const [f, to] = dir === 'ku-en' ? ['ckb', TL] : [TL, 'ckb'];
    const o = await translate(t, f, to);
    if (!o) { $('#out').innerHTML = '<div class="tip">وەرگێڕان سەرکەوتوو نەبوو، دواتر هەوڵبدەرەوە.</div>'; return; }
    const en = to !== 'ckb' ? o : t, ku = to !== 'ckb' ? t : o;
    $('#out').innerHTML = `<div class="card"><div class="${to !== 'ckb' ? 'en' : ''}" style="font-size:20px;font-weight:700">${to !== 'ckb' ? tapWords(o) : esc(o)}</div><div class="row" style="margin-top:12px"><button class="btn sm ghost" id="s1">🔊</button><button class="btn sm ghost" id="s2">🎙️ بیڵێ</button><button class="btn sm" id="s3">⭐ پاشەکەوت</button></div><div class="heard" id="hd"></div></div>`;
    $('#s1').onclick = () => speak(en); speak(en);
    $('#s3').onclick = () => saveWord(en, ku);
    $('#s2').onclick = async () => { const r = await listen(); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const b = bestSim(en, r.alts); $('#hd').innerHTML = markWords(en, b.text) + ' · ' + Math.round(b.score * 100) + '%'; };
  };
});

/* ---------------- WRITING + MISTAKE CHECKER ---------------- */
function checkText(t) {
  const out = [];
  for (const [re, w, r, k] of MISTAKES) { const m = t.match(new RegExp(re, 'i')); if (m) out.push({ found: m[0], w, r, k }); }
  if (/^[a-z]/.test(t.trim())) out.push({ found: t.trim().split(' ')[0], w: 'پیتی گەورە', r: 'Capital letter', k: 'ڕستە بە پیتی گەورە دەست پێدەکات.' });
  if (/\bi\b/.test(t)) out.push({ found: 'i', w: 'i', r: 'I', k: 'I (من) هەمیشە بە گەورە دەنووسرێت.' });
  return out;
}
route('write', scr => {
  const prompts = ['Write about your day.', 'Describe your family.', 'What did you do last weekend?', 'What are your plans for next year?', 'Describe your city.', 'What is your dream job and why?'];
  const pr = pick(prompts);
  scr.innerHTML = topbar('📝 نووسین') + `<div class="tip"><b>بابەتی ئەمڕۆ:</b> <span class="en">${pr}</span><div class="small">بە ئینگلیزی بنووسە. هەڵە باوەکانی کورد ئۆفلاین دەدۆزرێنەوە. ئەگەر ئینتەرنێت هەبێت، دەتوانیت بە کوردی بنووسیت و وەرگێڕانەکەی ببینیت.</div></div>
    <textarea id="t" rows="7" class="en" placeholder="I woke up at..."></textarea><div class="row" style="margin:10px 0"><button class="btn grow" id="ck">✅ پشکنینی هەڵە</button><button class="btn ghost grow" id="tr">🔄 کوردی ← ئینگلیزی</button></div><button class="btn royal" id="tn" style="margin-bottom:10px">🎭 تۆنەکەم گونجاوە؟</button><div id="out"></div>`;
  $('#tn').onclick = () => { const t = $('#t').value.trim(); if (!t) return; if (typeof toneAnalyze !== 'function') return; sheet(`<b>بۆ کێ دەینووسیت؟</b><div class="chips" style="margin-top:10px">${Object.entries(TONE_CTX).map(([k, v]) => `<button class="pchip" data-tc="${k}">${v[0]} ${v[1]}</button>`).join('')}</div>`, sh => $$('[data-tc]', sh).forEach(b => b.onclick = () => { closeSheet(); $('#out').innerHTML = toneHTML(toneAnalyze(t, b.dataset.tc)); $$('#out [data-say]').forEach(x => x.onclick = () => speak(x.dataset.say)); })); };
  $('#ck').onclick = () => {
    const t = $('#t').value; if (!t.trim()) return;
    const r = checkText(t);
    if (typeof logWriting === 'function') { const m = logWriting(t, 'write'); if (m) setTimeout(() => toast('📈 ئاستی شێوازی نووسینت: ' + m.lvl), 800); }
    for (const x of r) S.mistakesLog[x.w] = (S.mistakesLog[x.w] || 0) + 1;
    addXP(5);
    $('#out').innerHTML = r.length ? r.map(x => `<div class="card"><div class="en"><s style="color:var(--bad)">${esc(x.found)}</s> → <b style="color:var(--ok)">${esc(x.r)}</b></div><div class="small">${esc(x.k)}</div></div>`).join('') : '<div class="card center"><div style="font-size:40px">🎉</div><b>هیچ هەڵەیەکی باو نەدۆزرایەوە!</b><div class="small muted">نایابە. دەتوانیت بە دەنگیش بیخوێنیتەوە.</div><button class="btn sm" id="rd" style="margin-top:10px">🔊 خوێندنەوە</button></div>';
    if ($('#rd')) $('#rd').onclick = () => speak(t);
  };
  $('#tr').onclick = async () => {
    const t = $('#t').value.trim(); if (!t) return; if (!online()) { toast('📡 ئینتەرنێت نییە'); return; }
    $('#out').innerHTML = '<div class="spinner"></div>';
    const o = await translate(t, 'ckb', 'en');
    $('#out').innerHTML = o ? `<div class="card"><div class="small muted">بە ئینگلیزی:</div><div class="en" style="font-size:18px">${tapWords(o)}</div><div class="row" style="margin-top:10px"><button class="btn sm ghost" id="sp">🔊</button><button class="btn sm" id="sv">⭐ بۆ دووبارەکردنەوە</button></div></div>` : '<div class="tip">وەرگێڕان سەرکەوتوو نەبوو</div>';
    if (o) { $('#sp').onclick = () => speak(o); $('#sv').onclick = () => saveWord(o, t); speak(o); }
  };
});

/* ---------------- GRAMMAR ---------------- */
route('grammar', scr => {
  scr.innerHTML = topbar('🧩 ڕێزمان بە کوردی') + LEVELS.map(L => { const gs = GRAMMAR.filter(g => g.level === L.id); if (!gs.length) return ''; return `<div class="level-head"><span class="level-badge" style="background:${L.color}">${L.id}</span><b>${L.name}</b></div>` + gs.map(g => `<div class="list-item tap" data-g="${g.id}"><div style="font-size:26px">${S.grammarDone[g.id] ? '✅' : g.icon}</div><div class="main"><b>${esc(g.title)}</b></div><div>◀</div></div>`).join(''); }).join('');
  $$('[data-g]').forEach(x => x.onclick = () => go('grammarItem', { id: x.dataset.g }));
});
route('grammarItem', (scr, p) => {
  const g = GRAMMAR.find(x => x.id === p.id);
  scr.innerHTML = topbar(g.icon + ' ' + esc(g.title)) + `<div class="card" style="white-space:pre-line;font-size:16.5px">${esc(g.body)}</div><div class="section-title">📌 نموونەکان</div>` +
    g.ex.map(e => `<div class="list-item"><button class="iconbtn" data-say="${esc(e[0])}">🔊</button><div class="main"><div class="en">${tapWords(e[0])}</div><div class="ku">${esc(e[1])}</div></div></div>`).join('') +
    '<button class="btn" id="q" style="margin-top:16px">📝 تاقیکردنەوە</button>';
  $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $('#q').onclick = () => runSession(g.q.map(EX.fill).concat(g.ex.slice(0, 2).map(e => EX.build({ en: e[0], ku: e[1] }))), { xp: 10, onDone: r => { if (r.acc >= 60) S.grammarDone[g.id] = 1; save(); back(); } });
});

/* ---------------- SIMPLE LISTS: mistakes, american, phrasal, idioms ---------------- */
function listScreen(scr, title, rows, practice) {
  scr.innerHTML = topbar(title, practice ? '<button class="btn sm" id="pr">ڕاهێنان ▶</button>' : '') + rows.join('');
  $$('[data-say]', scr).forEach(b => b.onclick = () => speak(b.dataset.say));
  if (practice) $('#pr').onclick = practice;
}
route('mistakes', scr => listScreen(scr, '🚫 هەڵەی کوردانە', [`<div class="tip" style="margin-bottom:12px">ئەمانە ئەو هەڵانەن کە کورد زۆرتر دەیانکات، چونکە ڕاستەوخۆ لە کوردییەوە وەریدەگێڕێت. فێربوونیان ئینگلیزییەکەت بە خێرایی باشتر دەکات.</div>`].concat(MISTAKES.map(m => `<div class="card"><div class="row"><div class="grow"><div class="en"><s style="color:var(--bad)">${esc(m[1])}</s></div><div class="en" style="color:var(--ok);font-weight:700">✓ ${esc(m[2])}</div></div><button class="iconbtn" data-say="${esc(m[2])}">🔊</button></div><div class="small" style="margin-top:6px">${esc(m[3])}</div></div>`)),
  () => runSession(shuffle(MISTAKES).slice(0, 8).map(m => ({ type: 'mcq', q: 'کامیان دروستە؟', choices: shuffle([m[2], m[1]]), answer: m[2], enChoices: true, ku: m[3] })), { xp: 10 })));
route('american', scr => listScreen(scr, '🇺🇸 ئینگلیزی ئەمریکی', [`<div class="tip" style="margin-bottom:12px">ئەمریکییەکان وەک کتێب قسە ناکەن! ئەمانە ئەو دەستەواژانەن کە لە فیلم و ژیانی ڕۆژانەدا دەیانبیستیت.</div>`].concat(AMERICAN.map(a => `<div class="list-item"><button class="iconbtn" data-say="${esc(a[2])}">🔊</button><div class="main"><div class="en">${esc(a[0])} <span class="muted small">= ${esc(a[1])}</span></div><div class="en small">${esc(a[2])}</div><div class="ku">${esc(a[3])}</div></div></div>`)),
  () => runSession(shuffle(AMERICAN).slice(0, 8).map(a => pick([EX.meaning, EX.speak, EX.listen])({ en: a[2], ku: a[3] }, AMERICAN.map(x => ({ en: x[2], ku: x[3] })))), { xp: 10 })));
route('phrasal', scr => listScreen(scr, '🔗 Phrasal Verbs', PHRASAL.map(p => `<div class="list-item"><button class="iconbtn" data-say="${esc(p[2])}">🔊</button><div class="main"><div class="en" style="font-weight:800">${esc(p[0])}</div><div class="ku">${esc(p[1])}</div><div class="en small muted">${esc(p[2])}</div></div></div>`),
  () => { const pool = PHRASAL.map(p => ({ en: p[0], ku: p[1] })); runSession(shuffle(PHRASAL).slice(0, 8).map((p, k) => k % 2 ? EX.word({ en: p[0], ku: p[1] }, pool) : EX.speak({ en: p[2], ku: p[1] })), { xp: 10 }); }));
route('idioms', scr => listScreen(scr, '🎭 Idioms', IDIOMS.map(p => `<div class="card"><div class="row"><div class="grow"><div class="en" style="font-weight:800;font-size:17px">${esc(p[0])}</div><div style="color:var(--gold)">${esc(p[1])}</div></div><button class="iconbtn" data-say="${esc(p[0])}">🔊</button></div><div class="en small muted" style="margin-top:6px">“${esc(p[2])}”</div></div>`),
  () => { const pool = IDIOMS.map(p => ({ en: p[0], ku: p[1] })); runSession(shuffle(pool).slice(0, 8).map(x => EX.word(x, pool)), { xp: 10 }); }));

/* ---------------- IRREGULAR VERBS ---------------- */
route('verbs', scr => {
  listScreen(scr, '🔁 فرمانە نائاساییەکان', [`<div class="row" style="font-weight:700;padding:0 12px 6px;color:var(--muted)"><span class="grow en">Base</span><span class="grow en">Past</span><span class="grow en">Participle</span></div>`].concat(IRREGULAR.map(v => `<div class="list-item tap" data-say="${esc(v[0] + ', ' + v[1] + ', ' + v[2])}"><div class="grow"><div class="row en" style="font-weight:700"><span class="grow">${v[0]}</span><span class="grow" style="color:var(--info)">${v[1]}</span><span class="grow" style="color:var(--pink)">${v[2]}</span></div><div class="ku small">${esc(v[3])}</div></div></div>`)),
  () => runSession(shuffle(IRREGULAR).slice(0, 10).map(v => { const wrong = [v[0] + 'ed', v[2] === v[1] ? v[0] + 's' : v[2], pick(IRREGULAR)[1]].filter(x => x !== v[1]); return { type: 'mcq', q: 'ڕابردووی «' + v[0] + '» (' + v[3] + ') چییە؟', choices: shuffle([v[1], ...shuffle([...new Set(wrong)]).slice(0, 3)]), answer: v[1], enChoices: true, say: v[0] }; }), { xp: 10 }));
});

/* ---------------- STORIES ---------------- */
route('stories', scr => {
  scr.innerHTML = topbar('📖 چیرۆکەکان') + STORIES.map(s => `<div class="card tap row" data-s="${s.id}"><div style="font-size:42px">${s.icon}</div><div class="grow"><b>${s.title}</b><div class="en small muted">${s.en}</div><span class="level-badge small" style="background:${levelColor(s.level)};font-size:11px;padding:1px 8px">${s.level}</span></div>${S.storiesRead[s.id] ? '✅' : '◀'}</div>`).join('');
  $$('[data-s]').forEach(x => x.onclick = () => go('story', { id: x.dataset.s }));
});
route('story', (scr, p) => {
  const st = STORIES.find(x => x.id === p.id); let alive = true, playing = false, showKu = true;
  scr.innerHTML = topbar(st.icon + ' ' + st.title, '<button class="iconbtn" id="kt">کو</button>') + `<div class="tip small">👆 دەست لە هەر وشەیەک بدە بۆ مانا. دەست لە ڕستە بدە بۆ گوێگرتن.</div>` +
    st.lines.map((l, k) => `<div class="card" data-l="${k}" style="padding:12px 14px;margin-bottom:10px"><div class="en" style="font-size:18px">${tapWords(l[0])}</div><div class="ku muted small kuL">${esc(l[1])}</div></div>`).join('') +
    '<div style="height:80px"></div>';
  const f = document.createElement('div'); f.className = 'ex-foot'; f.innerHTML = '<div class="row"><button class="btn grow" id="pl">▶ خوێندنەوەی هەمووی</button><button class="btn ghost sm" id="qz">📝 پرسیار</button></div>'; scr.appendChild(f);
  $('#kt').onclick = () => { showKu = !showKu; $$('.kuL').forEach(x => x.classList.toggle('hide', !showKu)); $('#kt').textContent = showKu ? 'کو' : 'EN'; };
  $$('[data-l]').forEach(c => c.onclick = e => { if (e.target.closest('.tapw')) return; const l = st.lines[+c.dataset.l]; hl(c); speak(l[0]); });
  const hl = c => { $$('[data-l]').forEach(x => x.style.borderColor = ''); c.style.borderColor = 'var(--gold)'; c.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('#pl').onclick = async () => {
    if (playing) { playing = false; stopSpeak(); $('#pl').textContent = '▶ خوێندنەوەی هەمووی'; return; }
    playing = true; $('#pl').textContent = '⏸ ڕاگرتن';
    for (let k = 0; k < st.lines.length && alive && playing; k++) { hl($('[data-l="' + k + '"]')); await speak(st.lines[k][0]); await sleep(350); }
    if (!alive) return; playing = false; $('#pl').textContent = '▶ خوێندنەوەی هەمووی';
    if (!S.storiesRead[st.id]) { S.storiesRead[st.id] = 1; addXP(10); toast('📖 چیرۆکەکە خوێندرایەوە! +١٠ XP'); }
  };
  $('#qz').onclick = () => { const ss = st.lines.map(l => ({ en: l[0], ku: l[1] })); S.storiesRead[st.id] = 1; runSession(makeSet(ss, [], { sentences: 6, noMatch: true }), { xp: 12 }); };
  return () => { alive = false; playing = false; };
});

/* ---------------- DICTATION ---------------- */
route('dictation', scr => { const sp = shuffle(allSentences(S.level)).slice(0, 8); setTimeout(() => { stack.pop(); go('session', { items: sp.map(EX.dictation), opts: { xp: 12, doneTitle: 'دیکتە تەواو بوو!' } }); }, 0); });

/* ---------------- WIKIPEDIA READER (online) ---------------- */
route('wiki', scr => {
  let alive = true;
  const load = async () => {
    scr.innerHTML = topbar('🌐 خوێندنەوەی ڕاستەقینە', '<button class="iconbtn" id="nx">🔀</button>') + '<div class="spinner"></div>';
    $('#nx').onclick = load;
    if (!online()) { scr.innerHTML = topbar('🌐 خوێندنەوە') + '<div class="center muted" style="margin-top:40px"><div style="font-size:50px">📡</div>ئەم بەشە پێویستی بە ئینتەرنێتە.<br>لەم کاتەدا چیرۆکە ئۆفلاینەکان بخوێنەوە 📖</div><button class="btn" style="margin-top:20px" onclick="go(\'stories\')">چیرۆکەکان</button>'; return; }
    const j = await httpJSON('https://simple.wikipedia.org/api/rest_v1/page/random/summary');
    if (!alive) return;
    if (!j || !j.extract) { scr.innerHTML = topbar('🌐 خوێندنەوە') + '<div class="tip">نەتوانرا بار بکرێت. دووبارە هەوڵبدەرەوە.</div>'; return; }
    S.stats.online++; save();
    const sents = j.extract.match(/[^.!?]+[.!?]+/g) || [j.extract];
    scr.innerHTML = topbar('🌐 خوێندنەوەی ڕاستەقینە', '<button class="iconbtn" id="nx">🔀</button>') +
      `${j.thumbnail ? `<img src="${esc(j.thumbnail.source)}" style="width:100%;max-height:200px;object-fit:cover;border-radius:18px;margin-bottom:12px">` : ''}<h2 class="en" style="margin:0 0 4px">${esc(j.title)}</h2><div class="small muted en">Simple English Wikipedia</div>` +
      sents.map((s, k) => `<div class="card" style="padding:12px" data-k="${k}"><div class="en" style="font-size:17.5px">${tapWords(s.trim())}</div><div class="row" style="margin-top:8px"><button class="btn sm ghost" data-sp="${k}">🔊</button><button class="btn sm ghost" data-tr="${k}">🔄 کوردی</button></div><div class="small" data-o="${k}"></div></div>`).join('') +
      '<button class="btn" id="nx2">وتارێکی تر 🔀</button>';
    $('#nx').onclick = load; $('#nx2').onclick = load;
    $$('[data-sp]').forEach(b => b.onclick = () => speak(sents[+b.dataset.sp]));
    $$('[data-tr]').forEach(b => b.onclick = async () => { b.textContent = '...'; const o = await translate(sents[+b.dataset.tr]); $('[data-o="' + b.dataset.tr + '"]').textContent = o || '—'; b.remove(); });
    addXP(3);
  };
  load();
  return () => { alive = false; };
});

/* ---------------- TRIVIA (online) ---------------- */
route('trivia', scr => {
  let alive = true;
  (async () => {
    scr.innerHTML = topbar('❓ پرسیاری گشتی') + '<div class="spinner"></div>';
    if (!online()) { scr.innerHTML = topbar('❓ پرسیاری گشتی') + '<div class="center muted" style="margin-top:40px"><div style="font-size:50px">📡</div>ئەم بەشە پێویستی بە ئینتەرنێتە.</div>'; return; }
    const j = await httpJSON('https://opentdb.com/api.php?amount=10&type=multiple&difficulty=easy');
    if (!alive) return;
    if (!j || !j.results || !j.results.length) { scr.innerHTML = topbar('❓ پرسیاری گشتی') + '<div class="tip">نەتوانرا بار بکرێت، دواتر هەوڵبدەرەوە.</div>'; return; }
    const dec = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
    const items = j.results.map(q => ({ type: 'mcq', q: '🧠 ' + dec(q.category), en: dec(q.question), say: dec(q.question), choices: shuffle([dec(q.correct_answer), ...q.incorrect_answers.map(dec)]), answer: dec(q.correct_answer), enChoices: true }));
    S.stats.online++; stack.pop(); go('session', { items, opts: { xp: 15, doneTitle: 'پرسیارەکان تەواو بوون!' } });
  })();
  return () => { alive = false; };
});
