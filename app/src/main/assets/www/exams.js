/* ===================== EXAM CENTRE: IELTS, TOEFL, Duolingo, PTE, Cambridge, TOEIC ===================== */
const PART_INFO = {
  reading: ['book-open', 'Reading', 'خوێندنەوە'], listening: ['headphones', 'Listening', 'گوێگرتن'], writing: ['pen-line', 'Writing', 'نووسین'], speaking: ['mic', 'Speaking', 'قسەکردن'],
  toeflspeak: ['mic', 'Speaking (45s)', 'قسەکردنی کاتدار'], discussion: ['message-circle', 'Academic Discussion', 'نووسینی گفتوگۆ'],
  realword: ['check', 'Read and Select', 'وشەی ڕاستەقینە'], ctest: ['puzzle', 'Fill in the Blanks', 'پیتە ونبووەکان'], listentype: ['ear', 'Listen and Type', 'گوێبگرە و بنووسە'],
  readaloud: ['volume-2', 'Read Aloud', 'بە دەنگ خوێندنەوە'], photo: ['camera', 'Describe the Photo', 'وەسفی وێنە'], repeat: ['repeat', 'Repeat Sentence', 'دووبارەکردنەوەی ڕستە'],
  dictate: ['pen-line', 'Write from Dictation', 'نووسینی بیستراو'], cloze: ['layers', 'Multiple-choice Cloze', 'بۆشایی هەڵبژاردن'], wordform: ['refresh-cw', 'Word Formation', 'دروستکردنی وشە'],
  transform: ['shuffle', 'Key Word Transformation', 'گۆڕینی ڕستە'], response: ['message-circle', 'Question–Response', 'پرسیار و وەڵام'], incomplete: ['puzzle', 'Incomplete Sentences', 'ڕستەی ناتەواو']
};
function examScore(exam, pct) {
  pct = Math.max(0, Math.min(100, pct));
  switch (exam) {
    case 'ielts': { const t = [[98, 9], [94, 8.5], [88, 8], [82, 7.5], [75, 7], [65, 6.5], [55, 6], [45, 5.5], [35, 5], [25, 4.5], [15, 4], [0, 3.5]]; return 'Band ' + t.find(x => pct >= x[0])[1]; }
    case 'toefl': return Math.round(pct * 0.3) + ' / 30';
    case 'det': return Math.round(10 + pct * 1.5) + ' / 160';
    case 'pte': return Math.round(10 + pct * 0.8) + ' / 90';
    case 'cambridge': { const s = Math.round(140 + pct * 0.6); return s + (s >= 180 ? ' (C1)' : s >= 160 ? ' (B2)' : s >= 140 ? ' (B1)' : ''); }
    case 'toeic': return Math.round(10 + pct * 9.8) + ' / 990';
  }
  return pct + '%';
}
route('xres', (scr, q) => partResult(scr, q.exam, q.part, q.pct, '', q.p, q));
function recordScore(exam, part, pct) {
  S.examScores = S.examScores || {}; const k = exam + ':' + part;
  (S.examScores[k] = S.examScores[k] || []).push({ d: today(), p: pct });
  addXP(10 + Math.round(pct / 10)); save();
}
function partResult(scr, exam, part, pct, extra, p, holder) {
  if (!holder || !holder.recorded) { recordScore(exam, part, pct); if (holder) holder.recorded = true; } sfx(pct >= 60 ? 'win' : 'ok'); if (pct >= 70) confetti();
  const L = EXAMS.find(e => e.id === exam);
  scr.innerHTML = topbar(L.name + ' · ' + PART_INFO[part][1]) + `<div class="card hero center"><div class="small" style="opacity:.8">نمرەی تەخمینی</div><div class="disp" style="font-size:44px;font-weight:800">${examScore(exam, pct)}</div><div class="small en" style="opacity:.8">${pct}%</div></div>${extra || ''}
    <div class="row" style="gap:10px;margin-top:8px"><button class="btn ghost grow" id="ag">${ic('refresh-cw', 18)} دووبارە</button><button class="btn grow" id="nx">${p.mock && p.mock.length ? 'بەشی داهاتوو ' + ic('chevron-left', 18) : 'تەواو'}</button></div>
    <div class="small muted center" style="margin-top:12px">⚠️ ئەم نمرەیە تەخمینییە بۆ ڕاهێنان و نمرەی فەرمی نییە.</div>`;
  $('#ag').onclick = () => go('xpart', Object.assign({}, p, { mock: null }), { replace: true });
  $('#nx').onclick = () => {
    if (p.mock && p.mock.length) { const [n, ...rest] = p.mock; const res = Object.assign({}, p.results || {}, { [part]: pct }); go('xpart', { exam, part: n, mock: rest, results: res }, { replace: true }); }
    else if (p.results) { const res = Object.assign({}, p.results, { [part]: pct }); go('xmock', { exam, results: res }, { replace: true }); }
    else back();
  };
}

/* ---------- hub ---------- */
route('exams', scr => {
  const sc = S.examScores || {};
  scr.innerHTML = topbar(ic('award', 22) + ' ناوەندی تاقیکردنەوەکان') + `<div class="card hero"><div class="row"><div style="font-size:42px">🏆</div><div><b style="font-size:18px">ئامادەکاری بۆ تاقیکردنەوە نێودەوڵەتییەکان</b><div class="small" style="opacity:.85">ڕاهێنانی تەواو، کات، نمرەی تەخمینی و ئامۆژگاری بە کوردی</div></div></div></div>` +
    EXAMS.map(e => { const tries = Object.keys(sc).filter(k => k.startsWith(e.id + ':')).reduce((a, k) => a + sc[k].length, 0); return `<button class="examc" data-e="${e.id}" style="--ec:${e.color}"><div class="exl">${e.icon}</div><div class="grow" style="text-align:start"><div class="en" style="font-weight:800;font-size:18px">${e.name}</div><div class="small muted">${e.why.split('.')[0]}.</div>${tries ? `<div class="small" style="color:var(--gold);margin-top:2px">${tries} ڕاهێنان کراوە</div>` : ''}</div><span style="color:var(--gold)">${ic('chevron-left', 22)}</span></button>`; }).join('') +
    `<div class="section-title">${ic('book', 20)} وشەی ئەکادیمی (AWL)</div><button class="list-item tap" style="width:100%" id="awl"><div style="font-size:26px">🎓</div><div class="main" style="text-align:start"><b>${AWL.length} وشەی ئەکادیمی</b><div class="small muted">گرنگترین وشەکان بۆ IELTS و TOEFL</div></div><div>◀</div></button>`;
  $$('[data-e]').forEach(b => b.onclick = () => go('exam', { id: b.dataset.e }));
  $('#awl').onclick = () => go('awl');
});
route('awl', scr => {
  scr.innerHTML = topbar('🎓 Academic Word List', '<button class="btn sm" id="pr">ڕاهێنان ▶</button>') + AWL.map(w => `<div class="list-item"><button class="iconbtn" data-say="${w[0]}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${w[0]}</div><div class="ku">${w[1]}</div></div><button class="iconbtn" data-sv="${w[0]}|${w[1]}">${ic('bookmark', 18)}</button></div>`).join('');
  $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $$('[data-sv]').forEach(b => b.onclick = () => { const [e, k] = b.dataset.sv.split('|'); saveWord(e, k); });
  $('#pr').onclick = () => { const pool = AWL.map(w => ({ en: w[0], ku: w[1] })); runSession(shuffle(pool).slice(0, 10).map((w, k) => k % 2 ? EX.word(w, pool) : EX.wordRev(w, pool)), { xp: 10 }); };
});
route('exam', (scr, p) => {
  const e = EXAMS.find(x => x.id === p.id); const sc = S.examScores || {};
  scr.innerHTML = topbar(e.icon + ' <span class="en">' + e.name + '</span>') + `
    <div class="card" style="border-color:${e.color}66"><div class="small muted en">${e.full}</div><div style="margin-top:6px">${esc(e.why)}</div><div class="tip small" style="margin-top:10px">📊 ${esc(e.score)}</div></div>
    <button class="btn" id="mock">${ic('timer', 20)} تاقیکردنەوەی تەواو (Mock Test)</button>
    <div class="section-title">${ic('target', 20)} ڕاهێنان بەپێی بەش</div>
    <div class="grid2">${e.parts.map(pt => { const h = sc[e.id + ':' + pt]; const last = h && h[h.length - 1]; return `<button class="tile" data-p="${pt}" style="--c:${e.color}"><div class="ic">${ic(PART_INFO[pt][0], 24)}</div><div class="t en">${PART_INFO[pt][1]}</div><div class="s">${PART_INFO[pt][2]}${last ? ' · ' + examScore(e.id, last.p) : ''}</div></button>`; }).join('')}</div>
    <div class="section-title">${ic('list-checks', 20)} پێکهاتەی تاقیکردنەوەکە</div>
    <div class="card" style="padding:6px 14px">${e.format.map(f => `<div class="setting"><div class="grow"><b class="en">${f[0]}</b><div class="small muted">${esc(f[2])}</div></div><span class="small" style="color:var(--gold)">${f[1]}</span></div>`).join('')}</div>
    <div class="section-title">${ic('lightbulb', 20)} ئامۆژگارییەکانی مامۆستا</div>
    ${e.tips.map(t => `<div class="tip" style="margin-bottom:8px">💡 ${esc(t)}</div>`).join('')}`;
  $$('[data-p]').forEach(b => b.onclick = () => go('xpart', { exam: e.id, part: b.dataset.p }));
  $('#mock').onclick = () => { const [f, ...rest] = e.parts; go('xpart', { exam: e.id, part: f, mock: rest, results: {} }); };
});
route('xmock', (scr, p) => {
  const e = EXAMS.find(x => x.id === p.exam); const vals = Object.values(p.results); const avg = Math.round(vals.reduce((a, b) => a + b, 0) / Math.max(1, vals.length));
  confetti(150); sfx('win');
  scr.innerHTML = topbar('🏁 ئەنجامی ' + e.name) + `<div class="card hero center"><div class="small" style="opacity:.8">نمرەی گشتی (تەخمینی)</div><div class="disp" style="font-size:48px;font-weight:800">${examScore(e.id, avg)}</div></div>` +
    Object.entries(p.results).map(([k, v]) => `<div class="list-item"><div class="iconbtn">${ic(PART_INFO[k][0], 18)}</div><div class="main"><b class="en">${PART_INFO[k][1]}</b><div class="pbar" style="height:6px;margin-top:6px"><i style="width:${v}%"></i></div></div><b class="en" style="color:var(--gold)">${examScore(e.id, v)}</b></div>`).join('') +
    `<div class="tip" style="margin-top:10px">🧑‍🏫 ${avg >= 75 ? 'نایابە! ئامادەیت بۆ تاقیکردنەوەی ڕاستەقینە. هەفتانە تاقیکردنەوەیەکی تەواو بکە.' : avg >= 55 ? 'باشە! لاوازترین بەشەکەت دیاری بکە و ڕۆژانە ١٥ خولەک ڕاهێنانی لەسەر بکە.' : 'سەرەتاکەت باشە. یەکەکانی ئاستی B1 و B2 تەواو بکە پاشان دووبارە هەوڵبدەرەوە.'}</div>
    <button class="btn" style="margin-top:14px" onclick="back()">تەواو</button>`;
});

/* ---------- part runner ---------- */
route('xpart', (scr, p) => {
  const { exam, part } = p; let alive = true; const timers = [];
  const E = EXAMS.find(x => x.id === exam);
  const head = (sub = '') => topbar('<span class="en">' + E.name + ' · ' + PART_INFO[part][1] + '</span>', sub);
  const done = (pct, extra) => { if (alive) partResult(scr, exam, part, Math.round(pct), extra, p); };
  const timer = (secs, el, onEnd) => { let t = secs; const f = () => { if (!alive) return; const n = $(el); if (n) n.textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); if (t-- <= 0) { clearInterval(h); onEnd && onEnd(); } }; const h = setInterval(f, 1000); f(); timers.push(h); return h; };
  const levelOK = l => levelIndex(l) <= Math.max(levelIndex(S.level) + 2, 3);

  /* Reading: passage + T/F/NG + MCQ */
  function reading() {
    const r = pick(READINGS.filter(x => levelOK(x.level)));
    const ans = {};
    scr.innerHTML = head(`<span class="chip en" id="tm"></span>`) + `<div class="card"><div class="disp" style="font-size:22px;font-weight:800">${esc(r.title)}</div><div class="en readpassage">${r.text.split('\n\n').map(pa => '<p>' + tapWords(pa) + '</p>').join('')}</div></div>
      <div class="section-title">${ic('circle-help', 20)} پرسیارەکان</div>
      ${r.q.map((q, k) => `<div class="card"><div class="en" style="font-weight:600">${k + 1}. ${esc(q.s)}</div><div class="qopts" data-k="${k}">${(q.t === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : q.o).map((o, j) => `<button class="choice en" data-j="${j}" style="padding:10px 14px;font-size:15px">${esc(o)}</button>`).join('')}</div></div>`).join('')}
      <div class="tip small">💡 TRUE = تێکستەکە دەیڵێت · FALSE = تێکستەکە پێچەوانەکەی دەڵێت · NOT GIVEN = تێکستەکە باسی نەکردووە</div>
      <button class="btn" id="sub" style="margin-top:12px">ناردنی وەڵامەکان</button>`;
    timer(r.q.length * 120, '#tm');
    $$('.qopts').forEach(g => $$('button', g).forEach(b => b.onclick = () => { $$('button', g).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); ans[g.dataset.k] = +b.dataset.j; }));
    $('#sub').onclick = () => {
      let ok = 0;
      r.q.forEach((q, k) => { const right = q.t === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'].indexOf(q.a) : q.a; const g = $(`.qopts[data-k="${k}"]`); $$('button', g).forEach((b, j) => { if (j === right) b.classList.add('right'); else if (j === ans[k]) b.classList.add('wrong'); }); if (ans[k] === right) ok++; });
      $('#sub').outerHTML = `<button class="btn" id="fin">بینینی نمرە (${ok}/${r.q.length})</button>`;
      $('#fin').onclick = () => done(100 * ok / r.q.length);
      $('#screen').scrollTop = 0; toast(`${ok}/${r.q.length} ڕاست — وەڵامە ڕاستەکان سەوزن`);
    };
  }

  /* Listening: two voices, max two plays */
  function listening() {
    const L = pick(LISTENINGS.filter(x => levelOK(x.level))); let plays = 0, playing = false; const ans = {};
    const who = L.type === 'lecture' || L.type === 'announcement' ? ['Lecturer'] : ['Receptionist', 'Customer'];
    scr.innerHTML = head() + `<div class="card hero center"><div style="font-size:46px">🎧</div><b class="en" style="font-size:19px">${esc(L.title)}</b><div class="small" style="opacity:.85;margin-top:4px">لە تاقیکردنەوەی ڕاستەقینەدا تەنها یەک جار دەیبیستیت. لێرە دوو جار ڕێگەپێدراوە.</div><button class="btn" id="pl" style="margin-top:12px">${ic('play', 20)} لێدان (${2 - plays})</button></div>
      <div class="tip small" style="margin-bottom:10px">💡 پێش لێدان پرسیارەکان بخوێنەوە تا بزانیت گوێ لە چی بگریت.</div>
      ${L.q.map((q, k) => `<div class="card"><div class="en" style="font-weight:600">${k + 1}. ${esc(q.s)}</div>${q.t === 'gap' ? `<input class="en gapin" data-k="${k}" placeholder="..." autocomplete="off" style="margin-top:8px">` : `<div class="qopts" data-k="${k}">${q.o.map((o, j) => `<button class="choice en" data-j="${j}" style="padding:10px 14px;font-size:15px">${esc(o)}</button>`).join('')}</div>`}</div>`).join('')}
      <button class="btn" id="sub">ناردنی وەڵامەکان</button>`;
    $$('.qopts').forEach(g => $$('button', g).forEach(b => b.onclick = () => { $$('button', g).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); ans[g.dataset.k] = +b.dataset.j; }));
    $('#pl').onclick = async () => {
      if (playing || plays >= 2) return; playing = true; plays++; $('#pl').disabled = true; $('#pl').innerHTML = ic('headphones', 20) + ' گوێ بگرە...';
      for (const [w, line] of L.lines) { if (!alive) return; await speak(line, { gender: who.length === 1 ? 'm' : voiceFor(who, w) }); await sleep(350); }
      if (!alive) return; playing = false; $('#pl').disabled = plays >= 2; $('#pl').innerHTML = ic('play', 20) + ` لێدان (${2 - plays})`;
    };
    $('#sub').onclick = () => {
      let ok = 0;
      L.q.forEach((q, k) => {
        if (q.t === 'gap') { const inp = $(`.gapin[data-k="${k}"]`); const v = norm(inp.value); const good = q.a.some(a => norm(a) === v || v.replace(/ /g, '') === norm(a).replace(/ /g, '')); inp.style.borderColor = good ? 'var(--ok)' : 'var(--bad)'; if (!good) inp.insertAdjacentHTML('afterend', `<div class="small en" style="color:var(--ok)">✓ ${esc(q.a[0])}</div>`); if (good) ok++; }
        else { const g = $(`.qopts[data-k="${k}"]`); $$('button', g).forEach((b, j) => { if (j === q.a) b.classList.add('right'); else if (j === ans[k]) b.classList.add('wrong'); }); if (ans[k] === q.a) ok++; }
      });
      const script = `<div class="card"><div class="small" style="color:var(--gold);font-weight:700">📝 دەقی گوێگرتنەکە</div>${L.lines.map(l => `<div class="en small" style="margin-top:4px">${tapWords(l[1])}</div>`).join('')}</div>`;
      $('#sub').outerHTML = script + `<button class="btn" id="fin">بینینی نمرە (${ok}/${L.q.length})</button>`;
      $('#fin').onclick = () => done(100 * ok / L.q.length);
    };
  }

  /* Writing / Academic discussion: timer, word count, analysis + estimated band */
  function writing(disc) {
    const pool = WRITING.filter(w => disc ? w.exam.startsWith('TOEFL') : exam === 'cambridge' ? w.exam.startsWith('Cambridge') : w.exam.startsWith('IELTS'));
    const w = pick(pool.length ? pool : WRITING);
    scr.innerHTML = head(`<span class="chip en" id="tm"></span>`) + `<div class="card"><div class="small" style="color:var(--gold);font-weight:700">${esc(w.exam)} · ${w.time} min · ${w.min}+ words</div><div class="en" style="margin-top:6px;font-weight:500">${esc(w.prompt)}</div><div class="small muted" style="margin-top:6px">${esc(w.ku)}</div>
      ${w.chart ? `<div class="bars" style="height:150px;margin-top:12px;direction:ltr">${w.chart.values.map((v, k) => `<div class="b"><span class="en">${v}</span><i style="height:${120 * v / Math.max(...w.chart.values)}px"></i><span class="en">${w.chart.labels[k]}</span></div>`).join('')}</div><div class="small center en muted">${esc(w.chart.title)}</div>` : ''}</div>
      <details class="card" style="padding:12px 16px"><summary style="font-weight:700">🧭 پلانی نووسین</summary>${w.plan.map((x, k) => `<div class="small" style="margin-top:6px">${k + 1}. ${esc(x)}</div>`).join('')}<div class="small en muted" style="margin-top:8px">Useful: ${LINKERS.slice(0, 12).join(' · ')}</div></details>
      <textarea id="ta" class="en" rows="12" placeholder="Start writing here..." style="margin-top:4px"></textarea><div class="row between small muted" style="margin:6px 4px 12px"><span id="wc">0 words</span><span>کەمترین: ${w.min}</span></div>
      <button class="btn" id="sub">${ic('check', 20)} پشکنین و نمرە</button>`;
    timer(w.time * 60, '#tm', () => toast('⏰ کاتەکە تەواو بوو!'));
    const count = () => ($('#ta').value.trim().match(/[A-Za-z']+/g) || []).length;
    $('#ta').oninput = () => { const n = count(); $('#wc').textContent = n + ' words'; $('#wc').style.color = n >= w.min ? 'var(--ok)' : ''; };
    $('#sub').onclick = () => {
      const t = $('#ta').value; if (count() < 20) { toast('کەمێک زیاتر بنووسە ✍️'); return; }
      const a = analyseText(t, w.min, !w.chart && !disc && w.min >= 250);
      done(a.pct, a.html);
    };
  }

  /* Speaking (IELTS 3 parts or TOEFL timed) with continuous recognition */
  async function captureSpeech(secs, out) {
    let txt = '', end = Date.now() + secs * 1000; const parts = [];
    while (alive && Date.now() < end && !captureSpeech.stop) {
      const r = await listen(x => { const o = $(out); if (o) o.textContent = (txt + ' ' + x).trim(); });
      if (!alive) break;
      if (r.ok) { txt = (txt + ' ' + r.alts[0]).trim(); parts.push(r.alts[0]); const o = $(out); if (o) o.textContent = txt; }
      else if (r.err === 'permission' || r.err === 'unavailable') { toast(speechErrText(r.err)); break; }
    }
    captureSpeech.stop = false;
    return { text: txt, secs: secs - Math.max(0, Math.round((end - Date.now()) / 1000)) };
  }
  async function speakingTask(q, prep, secs, cue) {
    return new Promise(res => {
      scr.innerHTML = head(`<span class="chip en" id="tm"></span>`) + `<div class="card hero"><div class="row"><div class="tutor-head talk" id="ex">${charSVG('Ayla')}</div><div class="grow"><div class="small" style="opacity:.8">Examiner</div><div class="en" style="font-size:18px;font-weight:600">${esc(q)}</div></div></div>${cue ? `<div style="margin-top:10px" class="small en">You should say:<br>${cue.map(b => '• ' + esc(b)).join('<br>')}</div>` : ''}</div>
        <div class="center" id="st" style="font-weight:700;color:var(--gold)"></div><button class="mic" id="mic">${ic('mic', 40)}</button><div class="card en" id="tr" style="min-height:90px;font-size:16px"></div><button class="btn ghost" id="stop">${ic('check', 18)} تەواوم کرد</button>`;
      speak(q, { gender: 'f' }).then(async () => {
        if (!alive) return; $('#ex') && $('#ex').classList.remove('talk');
        if (prep) { $('#st').textContent = 'کاتی ئامادەکاری — تێبینی لە مێشکت بنووسە'; await new Promise(r => timer(prep, '#tm', r)); }
        if (!alive) return; $('#st').textContent = 'ئێستا قسە بکە! 🎙️'; sfx('tick'); $('#mic').classList.add('on');
        timer(secs, '#tm', () => { captureSpeech.stop = true; stopListen(); });
        const r = await captureSpeech(secs, '#tr');
        if (!alive) return; $('#mic') && $('#mic').classList.remove('on'); res(r);
      });
      $('#stop').onclick = () => { captureSpeech.stop = true; stopListen(); };
    });
  }
  async function speaking() {
    const results = [];
    if (exam === 'toefl') {
      const q = pick(SPEAKING.toefl); results.push(await speakingTask(q, 15, 45));
    } else {
      for (const q of shuffle(SPEAKING.p1).slice(0, 2)) { if (!alive) return; results.push(await speakingTask('Part 1. ' + q, 0, 30)); }
      const c = pick(SPEAKING.p2); if (!alive) return; results.push(await speakingTask('Part 2. ' + c.t, 60, 120, c.b));
      if (!alive) return; results.push(await speakingTask('Part 3. ' + pick(SPEAKING.p3), 0, 60));
    }
    if (!alive) return;
    const text = results.map(r => r.text).join(' '); const secs = results.reduce((a, r) => a + Math.max(5, r.secs), 0);
    const a = analyseSpeech(text, secs);
    done(a.pct, a.html);
  }

  /* Duolingo: real word vs fake word */
  function realword() {
    const real = shuffle(allWords().map(w => w.en).filter(w => /^[a-z]{4,10}$/.test(w)).concat(AWL.map(w => w[0]))).slice(0, 9);
    const fake = real.slice(0, 7).map(w => { const v = 'aeiou'; let s = w.split(''); const k = 1 + Math.floor(Math.random() * (s.length - 2)); s[k] = v.includes(s[k]) ? pick(v.replace(s[k], '').split('')) : pick('bcdfglmnprst'.split('')); return s.join('') + (Math.random() > .6 ? 'e' : ''); }).filter(f => !real.includes(f));
    const items = shuffle(real.map(w => ({ w, r: 1 })).concat(fake.map(w => ({ w, r: 0 }))));
    scr.innerHTML = head(`<span class="chip en" id="tm"></span>`) + `<div class="tip">تەنها ئەو وشانە هەڵبژێرە کە <b>وشەی ڕاستەقینەی ئینگلیزین</b>. وشەی ساختە هەڵمەبژێرە!</div><div class="grid3" style="margin:14px 0">${items.map((x, k) => `<button class="choice en" data-k="${k}" style="text-align:center;padding:12px 4px;font-size:15px">${x.w}</button>`).join('')}</div><button class="btn" id="sub">ناردن</button>`;
    timer(60, '#tm', () => $('#sub') && $('#sub').click());
    $$('.choice').forEach(b => b.onclick = () => b.classList.toggle('sel'));
    $('#sub').onclick = () => { let sc = 0; $$('.choice').forEach(b => { const it = items[+b.dataset.k], s = b.classList.contains('sel'); if (s === !!it.r) sc++; b.classList.add(it.r ? 'right' : (s ? 'wrong' : '')); }); setTimeout(() => done(100 * sc / items.length), 1600); };
  }
  /* Duolingo C-test: complete the missing letters */
  function ctest() {
    const src = pick(READINGS.filter(x => levelOK(x.level))).text.split('\n\n')[0].split(/(?<=[.!?])\s+/).slice(0, 3).join(' ');
    let n = 0; const blanks = [];
    const html = src.split(' ').map((w, k) => {
      const m = w.match(/^([A-Za-z]+)(.*)$/);
      if (k > 0 && k % 2 === 0 && m && m[1].length >= 3 && blanks.length < 12) { const word = m[1]; const keep = Math.ceil(word.length / 2); blanks.push(word.slice(keep).toLowerCase()); return `${word.slice(0, keep)}<input class="ct en" data-b="${n++}" style="width:${(word.length - keep) * 12 + 18}px">${esc(m[2])}`; }
      return esc(w);
    }).join(' ');
    scr.innerHTML = head(`<span class="chip en" id="tm"></span>`) + `<div class="tip">پیتە ونبووەکانی هەر وشەیەک بنووسە.</div><div class="card en ctest" style="font-size:17px;line-height:2.3">${html}</div><button class="btn" id="sub">ناردن</button>`;
    timer(180, '#tm');
    $('#sub').onclick = () => { let sc = 0; $$('.ct').forEach(inp => { const good = inp.value.trim().toLowerCase() === blanks[+inp.dataset.b]; inp.style.borderColor = good ? 'var(--ok)' : 'var(--bad)'; if (!good) inp.value = blanks[+inp.dataset.b]; if (good) sc++; }); setTimeout(() => done(100 * sc / blanks.length), 1800); };
  }
  /* sessions built from the exercise engine */
  function session(items, xp) {
    const scoreOf = r => r.acc;
    setTimeout(() => { if (alive) go('session', { items, opts: { xp, doneTitle: PART_INFO[part][1], onDone: r => go('xres', { exam, part, pct: scoreOf(r), p }, { replace: true }) } }, { replace: true }); }, 0);
  }
  const sents = shuffle(allSentences().filter(s => s.en.split(' ').length >= 5 && levelOK(unitById(s.u).level)));
  function photo() {
    const topics = ['busy market', 'family dinner', 'city street at night', 'people in a park', 'office meeting', 'mountain village', 'kitchen cooking', 'students in a classroom', 'airport terminal', 'football match'];
    const t = pick(topics); const speakMode = exam === 'pte' || Math.random() > .5;
    scr.innerHTML = head(`<span class="chip en" id="tm"></span>`) + `<div class="quizpic" id="ph" style="height:240px"><div class="spinner"></div></div><div class="tip small">${speakMode ? 'ئەم وێنەیە بە دەنگ وەسف بکە (٤٠–٩٠ چرکە)' : 'لە یەک خولەکدا لانیکەم ٥٠ وشە دەربارەی ئەم وێنەیە بنووسە'}. باسی کەسەکان، شوێن، ڕەنگ و ئەوەی ڕوودەدات بکە.</div>
      ${speakMode ? `<button class="mic" id="mic">${ic('mic', 40)}</button><div class="card en" id="tr" style="min-height:80px"></div><button class="btn ghost" id="stop">تەواوم کرد</button>` : `<textarea id="ta" class="en" rows="7" placeholder="In this picture, I can see..."></textarea><button class="btn" id="sub" style="margin-top:10px">ناردن</button>`}
      <div class="small muted" style="margin-top:8px">Useful: In the foreground... · In the background... · It looks like... · There seem to be...</div>`;
    wordImage(t).then(u => { const ph = $('#ph'); if (!ph) return; if (u) { ph.style.backgroundImage = `url('${u}')`; ph.innerHTML = ''; } else ph.innerHTML = `<div class="en" style="padding:20px;text-align:center">📷 (offline) Describe: <b>${t}</b></div>`; });
    if (speakMode) {
      $('#mic').onclick = async () => { $('#mic').classList.add('on'); timer(90, '#tm', () => { captureSpeech.stop = true; stopListen(); }); const r = await captureSpeech(90, '#tr'); if (!alive) return; const a = analyseSpeech(r.text, Math.max(10, r.secs)); done(a.pct, a.html); };
      $('#stop').onclick = () => { captureSpeech.stop = true; stopListen(); };
    } else {
      timer(60, '#tm', () => toast('⏰ کات تەواو بوو'));
      $('#sub').onclick = () => { const a = analyseText($('#ta').value, 50, false); done(a.pct, a.html); };
    }
  }
  function response() {
    const items = [];
    for (const u of shuffle(UNITS.filter(x => levelOK(x.level))).slice(0, 8)) {
      const k = Math.floor(Math.random() * (u.d.length - 1)); const qline = u.d[k][1], right = u.d[k + 1][1];
      const wrong = distractors(right, UNITS.flatMap(x => x.d.map(l => ({ en: l[1] }))), 2, 'en', { noVariants: true });
      items.push({ type: 'mcq', q: 'گوێ بگرە: باشترین وەڵام کامەیە؟', audio: qline, choices: shuffle([right, ...wrong]), answer: right, enChoices: true });
    }
    session(items, 12);
  }
  function cloze() {
    const c = pick(CLOZE);
    session(c.o.map((opts, k) => ({ type: 'mcq', q: c.title + ' — (' + (k + 1) + ')', en: c.text.replace(`(${k + 1}) ___`, '[ ? ]').replace(/\(\d\) ___/g, '___'), choices: shuffle(opts.slice()), answer: opts[c.a[k]], enChoices: true })), 12);
  }
  function typed(list, mk) {
    let i = 0, sc = 0; const items = shuffle(list).slice(0, 8);
    const show = () => {
      if (i >= items.length) return done(100 * sc / items.length);
      const it = mk(items[i]);
      scr.innerHTML = head(`<span class="chip en">${i + 1}/${items.length}</span>`) + `<div class="card"><div class="en" style="font-size:18px">${it.q}</div>${it.key ? `<div style="margin-top:10px"><span class="chip gold en">${it.key}</span></div>` : ''}${it.sub ? `<div class="en muted" style="margin-top:8px">${it.sub}</div>` : ''}</div><input id="in" class="en" placeholder="${it.ph || 'Type your answer'}" autocomplete="off" autocapitalize="off"><button class="btn" id="ok" style="margin-top:12px">پشکنین</button><div id="fb" style="margin-top:10px"></div>`;
      $('#in').focus();
      $('#ok').onclick = () => {
        const v = norm($('#in').value), good = it.a.some(a => norm(a) === v);
        if (good) sc++; sfx(good ? 'ok' : 'bad');
        $('#fb').innerHTML = `<div class="tip" style="border-color:${good ? 'var(--ok)' : 'var(--bad)'}">${good ? '✅ ڕاستە!' : '❌ وەڵامی ڕاست:'} <b class="en">${esc(it.a[0])}</b></div>`;
        $('#ok').textContent = 'داهاتوو'; $('#ok').onclick = () => { i++; show(); };
      };
    };
    show();
  }

  const run = {
    reading, listening, writing: () => writing(false), discussion: () => writing(true), speaking, toeflspeak: speaking,
    realword, ctest, photo, response, cloze,
    listentype: () => session(sents.slice(0, 8).map(EX.dictation), 12),
    dictate: () => session(sents.slice(0, 8).map(EX.dictation), 12),
    readaloud: () => session(sents.slice(0, 6).map(EX.speak), 12),
    repeat: () => session(sents.slice(0, 6).map(s => Object.assign(EX.speak(s), { q: 'گوێ بگرە و دووبارەی بکەرەوە (بەبێ بینینی دەق)', hideText: true })), 12),
    incomplete: () => session(shuffle(GRAMMAR.flatMap(g => g.q)).slice(0, 10).map(EX.fill), 12),
    wordform: () => typed(WORDFORM, x => ({ q: esc(x[0]).replace('___', '<b style="color:var(--gold)">_____</b>'), key: x[1], a: [x[2]], ph: 'word' })),
    transform: () => typed(TRANSFORM, x => ({ q: esc(x[0]), key: x[1], sub: esc(x[2]), a: x[3], ph: '2–5 words' }))
  };
  run[part]();
  return () => { alive = false; timers.forEach(clearInterval); captureSpeech.stop = true; stopListen(); };
});

/* ---------- analysis helpers ---------- */
function textStats(t) {
  const words = (t.toLowerCase().match(/[a-z']+/g) || []);
  const uniq = new Set(words).size;
  const sentences = t.split(/[.!?]+/).filter(s => s.trim().split(/\s+/).length > 2);
  const lower = ' ' + t.toLowerCase() + ' ';
  const linkers = LINKERS.filter(l => lower.includes(' ' + l + ' ') || lower.includes(' ' + l + ',') || lower.includes(l + ' '));
  const awl = AWL.map(a => a[0]).filter(a => words.some(w => w.startsWith(a.slice(0, Math.max(5, a.length - 2)))));
  const errors = checkText(t).filter(x => x.w !== 'i');
  return { n: words.length, uniq, ttr: uniq / Math.max(1, words.length), sents: sentences.length, avg: words.length / Math.max(1, sentences.length), linkers, awl, errors, paras: t.split(/\n\s*\n/).filter(x => x.trim()).length };
}
function analyseText(t, min, essay) {
  if (typeof logWriting === "function") try { logWriting(t, "exam"); } catch (e) {}
  const s = textStats(t);
  let band = 4;
  if (s.n >= min) band += 1; else if (s.n >= min * .7) band += .5;
  if (s.linkers.length >= 3) band += .5; if (s.linkers.length >= 6) band += .5;
  if (s.ttr > .45) band += .5; if (s.awl.length >= 3) band += .5; if (s.awl.length >= 6) band += .5;
  if (s.avg >= 11 && s.avg <= 26) band += .5;
  if (essay && s.paras >= 4) band += .5;
  band -= Math.min(2, Math.floor(s.errors.length / 2) * .5);
  if (s.n < min * .5) band = Math.min(band, 4.5); else if (s.n < min * .8) band = Math.min(band, 5.5); // too short = capped, like real examiners
  band = Math.max(3, Math.min(8.5, Math.round(band * 2) / 2));
  const pct = Math.round(Math.max(0, (band - 3) / 6 * 100));
  const row = (ok, txt) => `<div class="row" style="margin:6px 0"><span style="color:${ok ? 'var(--ok)' : 'var(--bad)'}">${ok ? '✔' : '✘'}</span><span class="small">${txt}</span></div>`;
  const html = `<div class="card"><b>📊 شیکردنەوەی نووسینەکەت</b>
    ${row(s.n >= min, `ژمارەی وشە: <b class="en">${s.n}</b> (کەمترین ${min})`)}
    ${row(s.linkers.length >= 4, `وشەی پەیوەندیدار: <span class="en">${s.linkers.slice(0, 8).join(', ') || '—'}</span>`)}
    ${row(s.awl.length >= 3, `وشەی ئەکادیمی: <span class="en">${s.awl.slice(0, 8).join(', ') || '—'}</span>`)}
    ${row(s.ttr > .45, `هەمەجۆری وشە: <b class="en">${Math.round(s.ttr * 100)}%</b>`)}
    ${row(s.avg >= 11 && s.avg <= 26, `درێژی ڕستە: <b class="en">${Math.round(s.avg)}</b> وشە بە تێکڕا`)}
    ${essay ? row(s.paras >= 4, `بڕگەکان: <b class="en">${s.paras}</b> (پێشنیار: ٤)`) : ''}
    ${row(!s.errors.length, `هەڵەی باو: <b class="en">${s.errors.length}</b>`)}</div>` +
    s.errors.slice(0, 5).map(x => `<div class="tip small" style="margin-bottom:6px"><span class="en"><s>${esc(x.found)}</s> → <b>${esc(x.r)}</b></span> · ${esc(x.k)}</div>`).join('');
  return { pct, html };
}
function analyseSpeech(t, secs) {
  const s = textStats(t); const wpm = Math.round(s.n / Math.max(.2, secs / 60));
  let band = 4;
  if (s.n >= 40) band += .5; if (s.n >= 100) band += .5; if (s.n >= 180) band += .5;
  if (wpm >= 90) band += .5; if (wpm >= 115 && wpm <= 175) band += .5;
  if (s.linkers.length >= 2) band += .5; if (s.linkers.length >= 5) band += .5;
  if (s.ttr > .5) band += .5; if (s.awl.length >= 2) band += .5;
  band -= Math.min(1.5, s.errors.length * .5);
  band = Math.max(3, Math.min(8.5, Math.round(band * 2) / 2));
  const pct = Math.round(Math.max(0, (band - 3) / 6 * 100));
  const html = `<div class="card"><b>🎙️ شیکردنەوەی قسەکردنەکەت</b>
    <div class="grid3" style="margin-top:10px"><div class="center"><div class="en" style="font-size:22px;font-weight:800;color:var(--gold)">${s.n}</div><div class="small muted">وشە</div></div><div class="center"><div class="en" style="font-size:22px;font-weight:800;color:var(--gold)">${wpm}</div><div class="small muted">وشە/خولەک</div></div><div class="center"><div class="en" style="font-size:22px;font-weight:800;color:var(--gold)">${s.linkers.length}</div><div class="small muted">وشەی پەیوەندی</div></div></div>
    <div class="small" style="margin-top:10px">${wpm < 90 ? '🐢 خێرایی قسەکردنت کەمە — هەوڵبدە بەبێ وەستان قسە بکەیت.' : wpm > 180 ? '⚡ زۆر خێرایت، کەمێک هێواشتر بە بۆ ڕوونی.' : '👍 خێرایی قسەکردنت گونجاوە.'} ${s.linkers.length < 3 ? 'زیاتر وشەی وەک because, however, for example بەکاربهێنە.' : ''}</div>
    <div class="en small muted" style="margin-top:10px">“${esc(t.slice(0, 400))}${t.length > 400 ? '…' : ''}”</div></div>` +
    s.errors.slice(0, 4).map(x => `<div class="tip small" style="margin-bottom:6px"><span class="en"><s>${esc(x.found)}</s> → <b>${esc(x.r)}</b></span> · ${esc(x.k)}</div>`).join('');
  return { pct, html };
}
