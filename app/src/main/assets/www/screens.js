/* ===================== MAIN SCREENS ===================== */
const AV = ['👩', '🧑', '👨‍💼', '👩‍⚕️', '🧔', '👱‍♀️'];
function avatarFor(name, side) { const n = String(name); const code = [...n].reduce((a, c) => a + c.charCodeAt(0), 0); return side ? ['🧑', '🧔', '👨‍🦱', '👦'][code % 4] : ['👩', '👱‍♀️', '👩‍🦰', '👩‍💼'][code % 4]; }
function unitProgress(u) { const s = S.unitSteps[u.id] || {}; return ['dlg', 'sent', 'words', 'role', 'test'].filter(k => s[k]).length; }
function nextUnit() { const i = UNITS.findIndex(u => u.id === S.current); return UNITS[Math.max(0, i)]; }
function markStep(uid, k, v = 1) {
  S.unitSteps[uid] = S.unitSteps[uid] || {}; S.unitSteps[uid][k] = v;
  if (unitProgress(unitById(uid)) >= 5 && S.current === uid) { const i = UNITS.findIndex(u => u.id === uid); if (UNITS[i + 1]) { S.current = UNITS[i + 1].id; S.level = UNITS[i + 1].level; toast('🎉 یەکەی نوێ کرایەوە!'); } }
  save();
}
function ringSVG(p, col = '#FBBF24') {
  const r = 38, c = 2 * Math.PI * r;
  return '<svg class="ring" viewBox="0 0 86 86"><circle cx="43" cy="43" r="' + r + '" stroke="rgba(255,255,255,.2)"/><circle cx="43" cy="43" r="' + r + '" stroke="' + col + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - Math.min(1, p))) + '" transform="rotate(-90 43 43)" style="transition:stroke-dashoffset .8s"/></svg>';
}
function greeting() { const h = new Date().getHours(); return h < 12 ? 'بەیانیت باش' : h < 18 ? 'ڕۆژت باش' : 'ئێوارەت باش'; }

/* ---------------- HOME ---------------- */
route('home', scr => {
  streakAlive(); ensureQuests();
  const u = nextUnit(), todayXP = S.xpByDay[today()] || 0, due = srsDue().length;
  const dailyDone = S.daily.day === today() && S.daily.steps.length >= 4 && S.daily.steps.every(Boolean);
  const wod = wordOfDay();
  scr.innerHTML = `
  <div>
    <div class="row between" style="margin-bottom:16px">
      <div><div class="muted small">${greeting()} 👋</div><div style="font-size:21px;font-weight:800">${esc(S.name || 'فێرخوازی ئازیز')}</div></div>
      <div class="row" style="gap:6px"><span class="chip fire">🔥 ${kuNum(S.streak)}</span><span class="chip gold">⭐ ${kuNum(S.xp)}</span></div>
    </div>

    <div class="card hero tap" id="daily">
      <div class="row" style="gap:14px">
        <div style="position:relative">${ringSVG(todayXP / S.goal)}<div style="position:absolute;inset:0;display:grid;place-items:center;font-size:28px">${dailyDone ? '✅' : '🎯'}</div></div>
        <div class="grow">
          <div style="font-size:13px;opacity:.85">مامۆستای تایبەتی تۆ</div>
          <div style="font-size:21px;font-weight:800;line-height:1.3">${dailyDone ? 'وانەی ئەمڕۆ تەواو بوو!' : 'وانەی ئەمڕۆ'}</div>
          <div style="font-size:13px;opacity:.9">${dailyDone ? 'دەتوانیت ڕاهێنانی زیاتر بکەیت 💪' : '١٠ خولەک: دووبارەکردنەوە، دیالۆگ، قسەکردن'}</div>
          <div style="font-size:12.5px;margin-top:4px;opacity:.85">${kuNum(todayXP)} / ${kuNum(S.goal)} XP ی ئامانجی ڕۆژانە</div>
        </div>
      </div>
      <button class="btn" style="margin-top:14px;background:#fff;color:#4F46E5">${dailyDone ? 'وانەیەکی تر ▶' : 'دەستپێبکە ▶'}</button>
    </div>

    <div class="card tap" id="cont">
      <div class="row">
        <div class="uic" style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;font-size:30px;background:${levelColor(u.level)}33">${u.icon}</div>
        <div class="grow"><div class="small muted">بەردەوامبە · <span class="en">${u.level}</span></div><div style="font-weight:800;font-size:17px">${u.title}</div>
        <div class="pbar" style="margin-top:6px;height:8px"><i style="width:${unitProgress(u) * 20}%"></i></div></div>
        <div style="font-size:22px">◀</div>
      </div>
    </div>

    ${due ? `<div class="card tap row" id="rev" style="border-color:var(--info)"><div style="font-size:32px">🔁</div><div class="grow"><b>${kuNum(due)} وشە و ڕستە چاوەڕێی دووبارەکردنەوەن</b><div class="small muted">ئێستا کاتی گونجاوە بۆ ئەوەی لەبیرت نەچن</div></div></div>` : ''}

    <div class="section-title">🎯 ئەرکەکانی ئەمڕۆ</div>
    <div class="card">${S.quests.list.map(q => { const def = QUEST_POOL.find(x => x.id === q.id); return `<div class="row" style="margin:6px 0"><div style="font-size:22px">${q.done ? '✅' : def.icon}</div><div class="grow"><div style="font-size:14.5px;font-weight:700">${def.t.replace('{n}', kuNum(q.n))}</div><div class="pbar" style="height:7px;margin-top:4px"><i style="width:${100 * q.p / q.n}%"></i></div></div><div class="small muted">${kuNum(q.p)}/${kuNum(q.n)}</div></div>`; }).join('')}</div>

    <div class="section-title">⚡ خێرا</div>
    <div class="grid2">
      ${tileHTML('reels', '🎬', 'ڕیلزی فێربوون', 'وەک تیکتۆک', '#EC4899')}
      ${tileHTML('partner', '🗣️', 'هاوڕێی گفتوگۆ', 'بە دەنگ قسە بکە', '#8B5CF6')}
      ${tileHTML('rain', '🌧️', 'بارانی وشە', 'یاری دەنگی', '#06B6D4')}
      ${tileHTML('calls', '📞', 'پەیوەندی ڕاهێنان', 'وەڵامی تەلەفۆن', '#22C55E')}
    </div>

    <div class="section-title">📌 وشەی ئەمڕۆ</div>
    <div class="card row tap" id="wod"><div style="font-size:40px">${wod.e || '💡'}</div><div class="grow"><div class="en" style="font-size:22px;font-weight:800">${esc(wod.en)}</div><div class="muted">${esc(wod.ku)}</div></div><button class="iconbtn" id="wods">🔊</button></div>

    <div class="row between"><div class="section-title">🗺️ ڕێگای فێربوون</div><button class="small" style="color:var(--accent)" id="allc">هەمووی ◀</button></div>
    ${LEVELS.map(L => { const us = UNITS.filter(x => x.level === L.id); const p = us.reduce((a, x) => a + unitProgress(x), 0) / (us.length * 5); return `<div class="list-item tap" data-lv="${L.id}"><span class="level-badge" style="background:${L.color}">${L.id}</span><div class="main"><div style="font-weight:700">${L.name}</div><div class="pbar" style="height:7px;margin-top:5px"><i style="width:${p * 100}%"></i></div></div><div class="small muted">${Math.round(p * 100)}%</div></div>`; }).join('')}
    <div class="center small muted" style="margin:26px 0 6px">دروستکراوە لەلایەن گەشتیار یوسف و تیمی پرۆفیسۆر 💙</div>
  </div>`;
  $('#daily').onclick = () => go('daily');
  $('#cont').onclick = () => go('unit', { id: u.id });
  if ($('#rev')) $('#rev').onclick = () => go('review');
  $('#wod').onclick = () => go('word', { en: wod.en, ku: wod.ku });
  $('#wods').onclick = e => { e.stopPropagation(); speak(wod.en); };
  $('#allc').onclick = () => go('course');
  $$('[data-lv]').forEach(x => x.onclick = () => go('course', { level: x.dataset.lv }));
  bindTiles(scr);
});
function tileHTML(to, ic, t, s, col, badge) {
  return `<button class="tile" data-to="${to}">${badge ? `<span class="badge ${badge === 'نوێ' ? 'new' : ''}">${badge}</span>` : ''}<div class="ic" style="background:${col}26">${ic}</div><div class="t">${t}</div><div class="s">${s}</div></button>`;
}
function bindTiles(scr) { $$('[data-to]', scr).forEach(b => b.onclick = () => go(b.dataset.to)); }
function wordOfDay() { const w = allWords(); const d = Math.floor(Date.now() / 864e5); return w[d % w.length]; }

/* ---------------- DAILY LESSON (personal teacher) ---------------- */
route('daily', scr => {
  if (S.daily.day !== today()) { S.daily = { day: today(), steps: [0, 0, 0, 0] }; save(); }
  const u = nextUnit(), due = srsDue();
  const tipPool = [...MISTAKES.map(m => ({ t: 'هەڵەی باوی کورد', a: m[1], b: m[2], k: m[3] })), ...AMERICAN.map(a => ({ t: 'ئینگلیزی ئەمریکی', a: a[0], b: a[2], k: a[3] }))];
  const tip = tipPool[Math.floor(Date.now() / 864e5) % tipPool.length];
  const steps = [
    { ic: '🔁', t: 'گەرمکردنەوە', s: due.length ? kuNum(Math.min(8, due.length)) + ' دووبارەکردنەوە' : 'ڕستەکانی دوێنێ' },
    { ic: '🎬', t: 'ڤیدیۆی دیالۆگی نوێ', s: u.title },
    { ic: '✍️', t: 'ڕاهێنان لەسەر ڕستە', s: '٨ ڕاهێنانی جۆراوجۆر' },
    { ic: '🎙️', t: 'قسەکردن و ئامۆژگاری', s: 'ڕستەکان بە دەنگ بڵێ' }
  ];
  scr.innerHTML = topbar('وانەی ئەمڕۆ') + `
    <div class="card hero"><div class="row"><div class="tutor-head talk">${charSVG('Ayla')}</div><div><b style="font-size:18px">${esc(S.name || 'هاوڕێ')}، ئامادەیت؟</b><div class="small" style="opacity:.9">من پلانێکی ١٠ خولەکیم بۆ ئامادە کردوویت بەپێی ئاست و هەڵەکانت.</div></div></div>
      ${steps.map((st, k) => `<div class="plan-step ${S.daily.steps[k] ? 'done' : ''}"><div class="n">${S.daily.steps[k] ? '✓' : kuNum(k + 1)}</div><div class="grow"><b>${st.ic} ${st.t}</b><div class="small" style="opacity:.85">${esc(st.s)}</div></div></div>`).join('')}
    </div>
    <div class="card"><div class="small muted">💡 ئامۆژگاری ئەمڕۆ · ${tip.t}</div><div class="en" style="font-size:18px;font-weight:700;margin-top:6px">${esc(tip.a)} ${tip.t === 'هەڵەی باوی کورد' ? '❌ → ✅ ' + esc(tip.b) : '— ' + esc(tip.b)}</div><div class="small" style="margin-top:4px">${esc(tip.k)}</div></div>
    <button class="btn" id="go">${S.daily.steps.every(Boolean) ? 'دووبارە بیکەرەوە ▶' : 'دەستپێبکە ▶'}</button>`;
  $('#go').onclick = () => runDaily(0);
});
function runDaily(k) {
  const st = S.daily.steps; const u = nextUnit();
  if (st.every(Boolean) && k === 0) { S.daily.steps = [0, 0, 0, 0]; }
  while (k < 4 && S.daily.steps[k]) k++;
  const doneStep = () => { S.daily.steps[k] = 1; save(); if (k < 3) runDaily(k + 1); else { addXP(10); toast('🏆 وانەی ئەمڕۆ تەواو بوو! +١٠ XP بۆنەس'); confetti(120); go('home', {}, { root: true }); } };
  if (k >= 4) return go('home', {}, { root: true });
  if (k === 0) {
    const due = srsDue().slice(0, 8);
    const sp = allSentences(), wp = allWords();
    let items = due.map(c => c.en.includes(' ') ? (Math.random() > .5 ? EX.translate(c, sp) : EX.listen(c, sp)) : EX.wordRev({ en: c.en, ku: c.ku }, wp));
    if (items.length < 4) { const prev = UNITS.slice(0, Math.max(1, UNITS.indexOf(u) + 1)).flatMap(x => x.p.map(p => ({ en: p[0], ku: p[1] }))); items = items.concat(makeSet(shuffle(prev).slice(0, 4), [], { sentences: 4, noMatch: true })); }
    if (typeof l1Weakness === 'function') { const wk = l1Weakness()[0]; if (wk && L1DRILLS[wk.k]) items = items.concat(shuffle(L1DRILLS[wk.k].slice()).slice(0, 2).map(d => drillItem(wk.k, d))); }
    if (typeof personalSentences === 'function') { const ps = personalSentences(); if (ps.length) items = items.concat(makeSet(shuffle(ps).slice(0, 2), [], { sentences: 2, noMatch: true })); }
    stack.pop(); go('session', { items, opts: { xp: 5, doneTitle: 'گەرمبوویتەوە!', onDone: doneStep } });
  } else if (k === 1) {
    stack.pop(); go('vplay', { id: 'dlg-' + u.id, onDone: () => { markStep(u.id, 'dlg'); doneStep(); } });
  } else if (k === 2) {
    const sents = u.d.map(l => ({ en: l[1], ku: l[2] })).concat(u.p.map(p => ({ en: p[0], ku: p[1] })));
    const words = u.w.map(w => ({ en: w[0], ku: w[1], e: w[2] }));
    stack.pop(); go('session', { items: makeSet(sents, words, { sentences: 7, words: 3, noMatch: true }), opts: { xp: 10, onDone: () => { markStep(u.id, 'sent'); doneStep(); } } });
  } else {
    const sents = shuffle(u.d.map(l => ({ en: l[1], ku: l[2] }))).slice(0, 3);
    const tipM = pick(MISTAKES);
    const items = [{ type: 'info', html: `<div class="ex-q">🧑‍🏫 ئامۆژگاری مامۆستا</div><div class="tip" style="font-size:16px;margin-top:10px">${esc(u.tip)}</div><div class="card" style="margin-top:16px"><div class="small muted">هەڵەیەکی باوی کورد</div><div class="en" style="font-size:18px"><s style="color:var(--bad)">${esc(tipM[1])}</s> → <b style="color:var(--ok)">${esc(tipM[2])}</b></div><div class="small">${esc(tipM[3])}</div></div>`, btn: 'تێگەیشتم' }].concat(sents.map(s => EX.speak(s)));
    stack.pop(); go('session', { items, opts: { xp: 10, onDone: doneStep } });
  }
}

/* ---------------- COURSE ---------------- */
route('course', (scr, p) => {
  scr.innerHTML = topbar('هەموو ئاستەکان', '<button class="btn sm ghost" id="plc">🧭 تاقیکردنەوەی ئاست</button>') + LEVELS.map(L => `
    <div class="level-head" id="lv-${L.id}"><span class="level-badge" style="background:${L.color}">${L.id}</span><div><b>${L.name}</b><div class="small muted">${L.desc}</div></div></div>
    ${UNITS.filter(u => u.level === L.id).map(u => { const pr = unitProgress(u); return `<div class="unit tap ${pr >= 5 ? 'done' : ''} ${u.id === S.current ? 'current' : ''}" data-u="${u.id}"><div class="uic" style="background:${L.color}26">${u.icon}</div><div class="grow"><b>${u.title}</b><div class="small muted">${kuNum(u.d.length)} ڕستەی دیالۆگ · ${kuNum(u.p.length + u.w.length)} وشە و دەستەواژە</div><div class="pbar" style="height:6px;margin-top:6px"><i style="width:${pr * 20}%"></i></div></div></div>`; }).join('')}
    <button class="list-item tap" style="width:100%" data-exam="${L.id}"><div style="font-size:26px">${S.certs[L.id] ? '🎓' : '📝'}</div><div class="main" style="text-align:start"><b>تاقیکردنەوەی کۆتایی ئاستی <span class="en">${L.id}</span></b><div class="small muted">${S.certs[L.id] ? 'بڕوانامەکەت وەرگرتووە · ' + S.certs[L.id] + '%' : '٢٠ پرسیار · ٨٠٪ = بڕوانامە'}</div></div></button>`).join('');
  $$('[data-u]').forEach(x => x.onclick = () => go('unit', { id: x.dataset.u }));
  $$('[data-exam]').forEach(x => x.onclick = () => startExam(x.dataset.exam));
  $('#plc').onclick = () => go('placement');
  if (p.level) setTimeout(() => { const el = $('#lv-' + p.level); el && el.scrollIntoView({ behavior: 'smooth' }); }, 80);
});

/* ---------------- UNIT ---------------- */
route('unit', (scr, p) => {
  const u = unitById(p.id), s = S.unitSteps[u.id] || {}, col = levelColor(u.level);
  const step = (k, ic, t, sub) => `<button class="list-item tap" style="width:100%;text-align:start" data-s="${k}"><div style="width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:24px;background:${s[k] ? 'var(--ok)' : col + '26'}">${s[k] ? '✓' : ic}</div><div class="main"><b>${t}</b><div class="small muted">${sub}</div></div><div>◀</div></button>`;
  scr.innerHTML = topbar('<span class="en">' + u.level + '</span> · ' + u.title) + `
    <div class="card" style="background:linear-gradient(135deg, ${col}, ${col}99);color:#fff;border:0"><div class="row"><div style="font-size:52px">${u.icon}</div><div><b style="font-size:20px">${u.title}</b><div class="small" style="opacity:.9">${kuNum(unitProgress(u))} لە ٥ هەنگاو تەواوە</div></div></div></div>
    <div class="tip" style="margin-bottom:14px">🧑‍🏫 ${esc(u.tip)}</div>
    ${step('dlg', '🎬', '١. ڤیدیۆی دیالۆگ', 'کارەکتەرەکان قسە دەکەن، ژێرنووس و نۆرەی تۆ')}
    <button class="list-item tap" style="width:100%;text-align:start" data-s="read"><div style="width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:22px;background:${col}26">📖</div><div class="main"><b>دیالۆگەکە وەک چات</b><div class="small muted">خوێندنەوە و گوێگرتنی ڕستە بە ڕستە</div></div><div>◀</div></button>
    ${step('sent', '✍️', '٢. ڕاهێنان لەسەر ڕستەکان', 'دروستکردن، گوێگرتن، وەرگێڕان، نووسین')}
    ${step('words', '🔤', '٣. وشە و دەستەواژەکان', 'وشە گرنگەکانی ئەم دیالۆگە')}
    ${step('role', '🎭', '٤. ڕۆڵبینین: تۆ قسە بکە', 'لە جیاتی ' + esc(u.who[1]) + ' بە دەنگ قسە بکە')}
    ${step('test', '📝', '٥. تاقیکردنەوەی یەکە', s.test ? 'نمرەت: ' + s.test + '%' : '١٠ پرسیار')}
    <div class="section-title">📋 ڕستە سەرەکییەکان</div>
    ${u.p.map(x => `<div class="list-item"><button class="iconbtn" data-say="${esc(x[0])}">🔊</button><div class="main"><div class="en">${tapWords(x[0])}</div><div class="ku">${esc(x[1])}</div></div><button class="iconbtn" data-sv="${esc(x[0])}|${esc(x[1])}">⭐</button></div>`).join('')}`;
  $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $$('[data-sv]').forEach(b => b.onclick = () => { const [e, k] = b.dataset.sv.split('|'); saveWord(e, k); });
  const sents = u.d.map(l => ({ en: l[1], ku: l[2] })).concat(u.p.map(x => ({ en: x[0], ku: x[1] })));
  const words = u.w.map(w => ({ en: w[0], ku: w[1], e: w[2] }));
  $$('[data-s]').forEach(b => b.onclick = () => {
    const k = b.dataset.s;
    if (k === 'dlg') go('vplay', { id: 'dlg-' + u.id, onDone: () => { markStep(u.id, 'dlg'); back(); } });
    if (k === 'read') go('dialogue', { id: u.id });
    if (k === 'sent') runSession(makeSet(sents, [], { sentences: 10, noMatch: true }), { xp: 12, onDone: () => { markStep(u.id, 'sent'); back(); } });
    if (k === 'words') runSession(makeSet([], words, { words: 8 }).concat(u.p.slice(0, 3).map(x => EX.speak({ en: x[0], ku: x[1] }))), { xp: 10, onDone: () => { markStep(u.id, 'words'); back(); } });
    if (k === 'role') go('roleplay', { id: u.id });
    if (k === 'test') {
      const sp = allSentences(), items = shuffle([...sents.slice(0, 6).map(x => pick([EX.translate, EX.listen, EX.meaning])(x, sp)), ...words.slice(0, 4).map(w => EX.wordRev(w, allWords()))]).slice(0, 10);
      runSession(items, { xp: 15, doneTitle: 'تاقیکردنەوە تەواو بوو', onDone: r => { if (r.acc >= 60) markStep(u.id, 'test', Math.max(r.acc, s.test || 0)); else toast('نمرەت ' + r.acc + '% بوو — بۆ تێپەڕین ٦٠٪ پێویستە. دووبارە هەوڵبدەرەوە 💪', 3500); back(); } });
    }
  });
});

/* ---------------- DIALOGUE PLAYER (animated, two voices, karaoke) ---------------- */
route('dialogue', (scr, p) => {
  const u = unitById(p.id); let alive = true, idx = 0, playing = false, showKu = S.showKu, slow = false;
  scr.innerHTML = topbar('🎧 ' + u.title, '<button class="iconbtn" id="kut" title="Kurdish">' + (showKu ? 'کو' : 'EN') + '</button><button class="iconbtn" id="slw">🐢</button>') +
    `<div class="row" style="justify-content:center;gap:24px;margin:4px 0 16px"><div class="center"><div class="tutor-head" style="width:66px;height:66px;margin:auto">${charSVG(u.who[0])}</div><div class="en small">${esc(u.who[0])}</div></div><div style="font-size:24px;opacity:.5">💬</div><div class="center"><div class="tutor-head" style="width:66px;height:66px;margin:auto">${charSVG(u.who[1])}</div><div class="en small">${esc(u.who[1])}</div></div></div>
     <div class="dlg" id="dlg"></div><div style="height:90px"></div>`;
  const foot = document.createElement('div'); foot.className = 'ex-foot'; foot.innerHTML = '<div class="row"><button class="btn ghost sm" id="rp">⏮</button><button class="btn grow" id="pl">▶ لێدان</button></div>'; scr.appendChild(foot);
  $('#kut').onclick = () => { showKu = !showKu; S.showKu = showKu; save(); $('#kut').textContent = showKu ? 'کو' : 'EN'; $$('.msg .k').forEach(k => k.classList.toggle('hide', !showKu)); };
  $('#slw').onclick = () => { slow = !slow; $('#slw').style.background = slow ? 'var(--accent)' : ''; toast(slow ? '🐢 خێرایی هێواش' : 'خێرایی ئاسایی'); };
  function addMsg(k) {
    const l = u.d[k], side = l[0];
    const words = l[1].split(' ').map((w, j) => '<span class="kw" data-j="' + j + '">' + esc(w) + '</span>').join(' ');
    const el = document.createElement('div'); el.className = 'msg ' + (side ? 'b' : 'a'); el.dataset.k = k;
    el.innerHTML = `<div class="av">${charSVG(u.who[side])}</div><div class="bub"><div class="who">${esc(u.who[side])}</div><div class="t en">${words}</div><div class="k ${showKu ? '' : 'hide'}">${esc(l[2])}</div></div>`;
    el.onclick = () => sayLine(k, el);
    $('#dlg').appendChild(el); el.scrollIntoView({ behavior: 'smooth', block: 'end' });
    return el;
  }
  async function sayLine(k, el) {
    const l = u.d[k]; $$('.msg').forEach(m => m.classList.remove('speaking')); el.classList.add('speaking');
    const ws = $$('.kw', el); const per = (slow ? 520 : 330);
    let j = 0; const tick = setInterval(() => { ws.forEach(w => w.classList.remove('lit')); if (ws[j]) ws[j].classList.add('lit'); j++; if (j > ws.length) clearInterval(tick); }, per);
    await speak(l[1], { slow, gender: voiceFor(u.who, l[0]) });
    clearInterval(tick); ws.forEach(w => w.classList.remove('lit')); el.classList.remove('speaking');
  }
  async function play() {
    if (playing) { playing = false; stopSpeak(); $('#pl').textContent = '▶ لێدان'; return; }
    playing = true; $('#pl').textContent = '⏸ ڕاگرتن';
    while (alive && playing && idx < u.d.length) {
      const el = $('.msg[data-k="' + idx + '"]') || addMsg(idx);
      await sleep(250); if (!alive || !playing) break;
      await sayLine(idx, el); idx++; await sleep(450);
    }
    if (!alive) return;
    playing = false;
    if (idx >= u.d.length) {
      $('#pl').textContent = '✓ تەواو';
      $('#pl').onclick = () => { addXP(5); S.stats.lessons++; save(); if (p.onDone) p.onDone(); else back(); };
    } else $('#pl').textContent = '▶ لێدان';
  }
  $('#pl').onclick = play;
  $('#rp').onclick = () => { playing = false; stopSpeak(); idx = 0; $('#dlg').innerHTML = ''; $('#pl').onclick = play; setTimeout(play, 200); };
  if (p.auto) setTimeout(play, 500);
  return () => { alive = false; playing = false; };
});

/* ---------------- ROLE-PLAY (you speak one character) ---------------- */
route('roleplay', (scr, p) => {
  const u = unitById(p.id); let alive = true, idx = 0, scores = [], hideText = false;
  scr.innerHTML = topbar('🎭 ڕۆڵبینین', '<button class="btn sm ghost" id="hid">👁 شاردنەوە</button>') +
    `<div class="tip">تۆ <b class="en">${esc(u.who[1])}</b>یت. کاتێک نۆرەی تۆیە، دەست لە 🎙️ بدە و ڕستەکە بڵێ.</div><div class="dlg" id="dlg" style="margin-top:14px"></div><div id="ctl"></div><div style="height:40px"></div>`;
  $('#hid').onclick = () => { hideText = !hideText; $('#hid').textContent = hideText ? '👁 پیشاندان' : '👁 شاردنەوە'; toast(hideText ? 'ئاستی سەخت: ڕستەکەت لە یاد بێت!' : 'ڕستەکان پیشان دەدرێن'); };
  function bubble(k, mine, html) {
    const el = document.createElement('div'); el.className = 'msg ' + (mine ? 'b' : 'a');
    el.innerHTML = `<div class="av">${mine ? '🫵' : charSVG(u.who[0])}</div><div class="bub">${html}</div>`;
    $('#dlg').appendChild(el); el.scrollIntoView({ behavior: 'smooth', block: 'end' }); return el;
  }
  async function step() {
    if (!alive) return;
    if (idx >= u.d.length) return end();
    const l = u.d[idx];
    if (l[0] === 0) {
      bubble(idx, false, `<div class="who">${esc(u.who[0])}</div><div class="t en">${tapWords(l[1])}</div><div class="k">${esc(l[2])}</div>`);
      await speak(l[1], { gender: genderOf(u.who[0]) }); idx++; await sleep(300); step();
    } else {
      $('#ctl').innerHTML = `<div class="card center"><div class="small muted">نۆرەی تۆیە 🎤</div><div class="en ${hideText ? 'hide' : ''}" style="font-size:19px;font-weight:700;margin:6px 0">${esc(l[1])}</div><div class="small">${esc(l[2])}</div><button class="mic" id="mic">🎙️</button><div class="heard" id="hd"></div><div class="row" style="justify-content:center;gap:8px"><button class="btn sm ghost" id="hear">🔊 گوێگرتن</button><button class="btn sm ghost" id="skp">⏭ تێپەڕاندن</button></div></div>`;
      $('#ctl').scrollIntoView({ behavior: 'smooth', block: 'end' });
      $('#hear').onclick = () => speak(l[1]);
      $('#skp').onclick = () => { scores.push(0); bubble(idx, true, `<div class="t en">${esc(l[1])}</div>`); $('#ctl').innerHTML = ''; idx++; step(); };
      $('#mic').onclick = async () => {
        const m = $('#mic'); m.classList.add('on'); $('#hd').textContent = '...';
        const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; });
        if (!alive || !$('#mic')) return; m.classList.remove('on');
        if (!r.ok) { $('#hd').innerHTML = '<span class="small muted">' + speechErrText(r.err) + '</span>'; return; }
        const b = bestSim(l[1], r.alts), pct = Math.round(b.score * 100);
        S.stats.speaks++; questProgress('speak'); if (pct >= 90) S.stats.goodSpeaks++;
        if (pct >= 60) {
          sfx('ok'); scores.push(pct);
          bubble(idx, true, `<div class="t en">${markWords(l[1], b.text)}</div><div class="k">${pct}% ${pct >= 90 ? '🌟' : '👍'}</div>`);
          $('#ctl').innerHTML = ''; idx++; await sleep(400); step();
        } else { sfx('bad'); $('#hd').innerHTML = markWords(l[1], b.text) + '<div class="small muted">' + pct + '% — دووبارە هەوڵبدەرەوە 💪</div>'; }
      };
    }
  }
  function end() {
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length));
    addXP(15); S.stats.lessons++; markStep(u.id, 'role'); confetti(); sfx('win');
    $('#ctl').innerHTML = `<div class="card center"><div class="mascot">🎭</div><h3>ڕۆڵەکەت تەواو کرد!</h3><div class="score" style="color:var(--gold)">${avg}%</div><div class="muted small">تێکڕای دەربڕین · +١٥ XP</div><button class="btn" id="fin" style="margin-top:12px">تەواو</button></div>`;
    $('#fin').onclick = back;
  }
  setTimeout(step, 400);
  return () => { alive = false; };
});

/* ---------------- LEVEL EXAM + CERTIFICATE ---------------- */
function startExam(level) {
  const sp = allSentences(level), wp = allWords(level);
  const g = GRAMMAR.filter(x => x.level === level).flatMap(x => x.q);
  const items = shuffle([
    ...shuffle(sp).slice(0, 8).map(s => pick([EX.translate, EX.listen, EX.meaning])(s, sp)),
    ...shuffle(wp).slice(0, 6).map(w => EX.wordRev(w, wp)),
    ...shuffle(g).slice(0, 4).map(EX.fill),
    ...shuffle(sp).slice(0, 2).map(s => EX.build(s))
  ]).slice(0, 20);
  runSession(items, { xp: 30, doneTitle: 'تاقیکردنەوەی ئاست تەواو بوو', onDone: r => {
    if (r.acc >= 80) { S.certs[level] = Math.max(S.certs[level] || 0, r.acc); checkAchievements(); save(); stack.pop(); go('cert', { level, score: r.acc }); }
    else { toast('نمرەت ' + r.acc + '% بوو. بۆ بڕوانامە ٨٠٪ پێویستە — دووبارە هەوڵبدەرەوە 💪', 3500); back(); }
  } });
}
route('cert', (scr, p) => {
  scr.innerHTML = topbar('🎓 بڕوانامە') + '<canvas id="cv" width="1080" height="760" style="width:100%;border-radius:16px;box-shadow:var(--shadow)"></canvas><div class="row" style="margin-top:16px"><button class="btn" id="sh">📤 ناردن</button></div>';
  const cv = $('#cv'), c = cv.getContext('2d'), L = LEVELS.find(x => x.id === p.level);
  const g = c.createLinearGradient(0, 0, 1080, 760); g.addColorStop(0, '#0B1120'); g.addColorStop(1, '#1E1B4B'); c.fillStyle = g; c.fillRect(0, 0, 1080, 760);
  c.strokeStyle = '#FBBF24'; c.lineWidth = 10; c.strokeRect(30, 30, 1020, 700); c.lineWidth = 2; c.strokeRect(50, 50, 980, 660);
  c.fillStyle = '#FBBF24'; c.textAlign = 'center'; c.font = 'bold 64px Roboto, sans-serif'; c.fillText('CERTIFICATE', 540, 160);
  c.fillStyle = '#CBD5E1'; c.font = '30px Roboto, sans-serif'; c.fillText('of English Achievement', 540, 210);
  c.fillStyle = '#fff'; c.font = 'bold 58px NotoKu, Roboto, sans-serif'; c.fillText(S.name || 'English Learner', 540, 320);
  c.fillStyle = '#CBD5E1'; c.font = '30px Roboto, sans-serif'; c.fillText('has successfully completed level', 540, 390);
  c.fillStyle = L.color; c.font = 'bold 110px Roboto, sans-serif'; c.fillText(p.level, 540, 510);
  c.fillStyle = '#fff'; c.font = '30px Roboto, sans-serif'; c.fillText('Score: ' + (p.score || S.certs[p.level]) + '%   ·   ' + today(), 540, 575);
  c.fillStyle = '#94A3B8'; c.font = '26px NotoKu, Roboto, sans-serif'; c.fillText('ProfessorAcademy · گەشتیار یوسف و تیمی پرۆفیسۆر', 540, 665);
  confetti(140); sfx('win');
  $('#sh').onclick = () => { const d = cv.toDataURL('image/png'); if (A) A.shareImage(d, 'بڕوانامەی ئاستی ' + p.level + ' لە ProfessorAcademy 🎓'); else window.open(d); };
});

/* ---------------- PLACEMENT ---------------- */
route('placement', scr => {
  const items = [];
  for (const L of LEVELS) {
    const sp = allSentences(L.id), g = GRAMMAR.filter(x => x.level === L.id).flatMap(x => x.q);
    const qs = [EX.translate(pick(sp), sp), EX.meaning(pick(sp), sp)]; if (g.length) qs.push(EX.fill(pick(g))); else qs.push(EX.listen(pick(sp), sp));
    qs.forEach(q => { q.lv = L.id; items.push(q); });
  }
  let i = 0; const score = {};
  function show() {
    if (i >= items.length) return done();
    const it = items[i];
    scr.innerHTML = topbar('🧭 دیاریکردنی ئاست') + `<div class="pbar"><i style="width:${100 * i / items.length}%"></i></div><div class="ex-q" style="margin-top:20px">${it.q}</div>${it.sub ? `<div class="ex-sub" style="font-size:19px">${esc(it.sub)}</div>` : ''}${it.en ? `<div class="en" style="font-size:21px;font-weight:700;margin:10px 0 18px">${esc(it.en)}</div>` : ''}${it.audio ? '<button class="speaker-big" id="sp">🔊</button>' : ''}` +
      it.choices.map((c, k) => `<button class="choice ${it.enChoices ? 'en' : ''}" data-k="${k}">${esc(c)}</button>`).join('') + '<button class="btn ghost" id="idk" style="margin-top:8px">نازانم 🤷</button>';
    if (it.audio) { $('#sp').onclick = () => speak(it.audio); setTimeout(() => speak(it.audio), 300); }
    $$('.choice').forEach(b => b.onclick = () => { if (it.choices[+b.dataset.k] === it.answer) score[it.lv] = (score[it.lv] || 0) + 1; i++; show(); });
    $('#idk').onclick = () => { i++; show(); };
  }
  function done() {
    let lvl = 'A1';
    for (const L of LEVELS) { if ((score[L.id] || 0) >= 2) lvl = L.id; else break; }
    const first = UNITS.find(u => u.level === lvl);
    scr.innerHTML = topbar('🧭 ئەنجام') + `<div class="card center hero"><div class="mascot">🎯</div><div>ئاستی تۆ</div><div class="en" style="font-size:64px;font-weight:900">${lvl}</div><div>${LEVELS.find(x => x.id === lvl).name}</div></div><div class="tip">لە یەکەمی ئەم ئاستەوە دەست پێدەکەیت. هەموو یەکەکانی تریش کراوەن و دەتوانیت هەر کاتێک بیانبینیت.</div><button class="btn" id="ok" style="margin-top:16px">دەستپێبکە ▶</button>`;
    S.level = lvl; S.current = first.id; save(); confetti();
    $('#ok').onclick = () => go('home', {}, { root: true });
  }
  show();
});

/* ---------------- ONBOARDING ---------------- */
route('welcome', scr => {
  $('#nav').classList.add('hide');
  scr.innerHTML = `<div class="center" style="padding-top:40px"><div class="mascot" style="font-size:80px">🎓</div>
    <h1 style="margin:10px 0 4px">ProfessorAcademy</h1><div class="muted">مامۆستای تایبەتی خۆت، هەموو ڕۆژێک ١٠ خولەک</div>
    <div class="small muted" style="margin:22px 0 8px;font-weight:700">دەتەوێت فێری کام زمان ببیت؟</div>
    <div class="grid2" id="lp">${Object.values(LANGS).map(L => `<button class="card tap langc ${L.id === APP_LANG ? 'on' : ''}" data-l="${L.id}" style="margin:0"><div style="font-size:42px">${L.flag}</div><b style="font-size:17px">${L.name}</b><div class="small muted">${L.native}</div></button>`).join('')}</div>
    <div class="card" style="margin-top:24px;text-align:start">
      <div class="row" style="margin:6px 0">🎧<span>دیالۆگی ڕاستەقینە بە دەنگی ${LNAME()}</span></div>
      <div class="row" style="margin:6px 0">🎙️<span>بە دەنگی خۆت قسە بکە و نمرە وەربگرە</span></div>
      <div class="row" style="margin:6px 0">🎬<span>${IS_AR ? "بیستنی هەر وشەیەک لە ڤیدیۆی ڕاستەقینەی عێراقیدا" : "ڕیلزی فێربوون وەک تیکتۆک"}</span></div>
      <div class="row" style="margin:6px 0">${IS_AR ? "📐<span>ڕێزمانی عێراقی بە زمانی کوردی</span>" : "📞<span>پەیوەندی تەلەفۆنی ڕاهێنان</span>"}</div>
      <div class="row" style="margin:6px 0">🏆<span>${IS_AR ? 'ئاستەکانی A1 تا B1 بە شێوەزاری بەغدادی' : 'ئاستەکانی A1 تا C2 و بڕوانامە'}</span></div>
    </div>
    <input id="nm" placeholder="ناوت چییە؟" style="margin:10px 0 14px;text-align:center;font-size:18px">
    <div class="small muted" style="margin-bottom:8px">ئامانجی ڕۆژانە</div>
    <div class="seg" style="justify-content:center;margin-bottom:22px" id="gl"><button data-g="20">٥ خولەک</button><button data-g="30" class="on">١٠ خولەک</button><button data-g="50">١٥ خولەک</button><button data-g="80">٢٠+ خولەک</button></div>
    ${IS_AR ? '' : '<button class="btn" id="st">🧭 تاقیکردنەوەی ئاست بکە</button>'}
    <button class="btn ${IS_AR ? '' : 'ghost'}" id="beg" style="margin-top:10px">لە سەرەتاوە دەست پێدەکەم</button></div>`;
  $$('#lp [data-l]').forEach(b => b.onclick = () => { if (b.dataset.l !== APP_LANG) { S.name = $('#nm').value.trim() || S.name; setLang(b.dataset.l); } });
  let goal = 30;
  $$('#gl button').forEach(b => b.onclick = () => { $$('#gl button').forEach(x => x.classList.remove('on')); b.classList.add('on'); goal = +b.dataset.g; });
  const fin = () => { S.name = $('#nm').value.trim(); S.goal = goal; S.onboarded = true; save(); try { A && A.requestNotifications(); A && A.setReminder(true, 20, 0); } catch (e) {} };
  if ($('#st')) $('#st').onclick = () => { fin(); go('placement', {}, { root: true }); };
  $('#beg').onclick = () => { fin(); go('home', {}, { root: true }); };
});
