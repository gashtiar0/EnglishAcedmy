/* ===================== LIBRARY: books, illustrated stories, daily reading ===================== */
const ASP_IMG = (id, n) => `https://raw.githubusercontent.com/global-asp/asp-imagebank/master/medium/${id}/${String(n).padStart(2, '0')}.jpg`;
const CLASSIC_SHELVES = [
  ['children', 'کتێبی منداڵان (ئاسان)', 'B1'], ['fairy tales', 'چیرۆکی ئەفسانەیی', 'B1'], ['short stories', 'چیرۆکی کورت', 'B2'],
  ['adventure', 'سەرکێشی', 'B2'], ['science fiction', 'خەیاڵی زانستی', 'C1'], ['detective', 'پۆلیسی و نهێنی', 'C1'], ['love', 'ئەوین و ڕۆمان', 'C1'], ['philosophy', 'فەلسەفە', 'C2']
];

route('library', (scr, p) => {
  let tab = p.tab || 'stories', lvl = p.lvl || 'all', q = '';
  const draw = () => {
    scr.innerHTML = topbar(ic('book-open', 22) + ' کتێبخانە') + `
      <div class="card hero" style="padding:16px"><div class="row"><div style="font-size:40px">📚</div><div><b style="font-size:18px">${ASP_BOOKS.length} کتێبی وێنەدار + ٧٠٬٠٠٠ کتێبی کلاسیک</b><div class="small" style="opacity:.85">سەرچاوەی کراوە و بەخۆڕایی · دەست لە هەر وشەیەک بدە بۆ مانا</div></div></div></div>
      <div class="pill-tabs" id="tabs">${[['stories', 'چیرۆکی وێنەدار'], ['classics', 'کتێبی کلاسیک'], ['daily', 'خوێندنەوەی ئەمڕۆ'], ['mine', 'کتێبەکانم']].map(([k, t]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div id="lb"></div>`;
    $$('#tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    ({ stories, classics, daily, mine })[tab]();
  };
  function stories() {
    const lb = $('#lb');
    lb.innerHTML = `<input id="bq" placeholder="گەڕان بە ناوی چیرۆک..." value="${esc(q)}" class="en" style="margin-bottom:10px">
      <div class="pill-tabs" id="lv">${['all', 'A1', 'A2', 'B1', 'B2'].map(l => `<button data-l="${l}" class="${lvl === l ? 'on' : ''}">${l === 'all' ? 'هەموو ئاستەکان' : l}</button>`).join('')}</div><div id="bl" class="grid2"></div>`;
    const list = () => {
      const items = ASP_BOOKS.filter(b => (lvl === 'all' || b.l === lvl) && (!q || b.t.toLowerCase().includes(q.toLowerCase())));
      $('#bl').innerHTML = items.slice(0, 120).map(b => { const pr = (S.books || {})['asp' + b.id]; return `<button class="bookc" data-b="${b.id}"><div class="bimg" ${b.img && online() ? `style="background-image:url('${ASP_IMG(b.id, 1)}')"` : ''}>${b.img && online() ? '' : '📖'}</div><span class="vp-badge en">${b.l}</span>${pr && pr.done ? `<span class="lib-done">${ic('check', 14)}</span>` : ''}<div class="bt en">${esc(b.t)}</div><div class="bm small">${b.p.length} لاپەڕە · ${b.w} وشە</div></button>`; }).join('') || '<div class="muted">نەدۆزرایەوە</div>';
      $$('[data-b]', $('#bl')).forEach(x => x.onclick = () => go('aspread', { id: x.dataset.b }));
    };
    $('#bq').oninput = e => { q = e.target.value; list(); };
    $$('#lv button').forEach(b => b.onclick = () => { lvl = b.dataset.l; $$('#lv button').forEach(x => x.classList.toggle('on', x === b)); list(); });
    list();
  }
  async function classics() {
    const lb = $('#lb');
    if (!online()) { lb.innerHTML = '<div class="tip">📡 کتێبە کلاسیکەکان (Project Gutenberg) لە ئینتەرنێتەوە دێن. چیرۆکە وێنەدارەکان بەبێ ئینتەرنێت کار دەکەن.</div>'; return; }
    lb.innerHTML = `<input id="gq" placeholder="Search: Sherlock, Alice, Dickens..." class="en" style="margin-bottom:10px"><div class="pill-tabs" id="sh">${CLASSIC_SHELVES.map(([k, t, l], i) => `<button data-s="${i}" class="${i === (S._shelf || 0) ? 'on' : ''}">${t} <span class="en small">${l}</span></button>`).join('')}</div><div id="gl"><div class="spinner"></div></div>`;
    const load = async url => {
      $('#gl').innerHTML = '<div class="spinner"></div>';
      const j = await httpJSON(url);
      if (!j || !j.results) { $('#gl').innerHTML = '<div class="tip">نەتوانرا کتێبەکان بار بکرێن. دواتر هەوڵبدەرەوە.</div>'; return; }
      const res = j.results.filter(b => b.formats && Object.keys(b.formats).some(k => k.startsWith('text/plain')));
      $('#gl').innerHTML = '<div class="grid2">' + res.map(b => `<button class="bookc" data-g="${b.id}"><div class="bimg" style="background-image:url('${esc(b.formats['image/jpeg'] || '')}')"></div><div class="bt en">${esc(b.title.slice(0, 60))}</div><div class="bm small en">${esc((b.authors[0] || {}).name || '')}</div></button>`).join('') + '</div>';
      $$('[data-g]', $('#gl')).forEach(x => x.onclick = () => { const b = res.find(r => r.id == x.dataset.g); go('gutread', { book: { id: b.id, title: b.title, author: (b.authors[0] || {}).name || '', cover: b.formats['image/jpeg'] || '', txt: b.formats['text/plain; charset=utf-8'] || b.formats['text/plain; charset=us-ascii'] || b.formats['text/plain'] || Object.entries(b.formats).find(([k]) => k.startsWith('text/plain'))[1] } }); });
      S.stats.online++; save();
    };
    const shelf = i => load('https://gutendex.com/books/?languages=en&topic=' + encodeURIComponent(CLASSIC_SHELVES[i][0]));
    $$('#sh button').forEach(b => b.onclick = () => { S._shelf = +b.dataset.s; $$('#sh button').forEach(x => x.classList.toggle('on', x === b)); shelf(+b.dataset.s); });
    $('#gq').onchange = e => { const v = e.target.value.trim(); if (v) load('https://gutendex.com/books/?languages=en&search=' + encodeURIComponent(v)); };
    shelf(S._shelf || 0);
  }
  async function daily() {
    const lb = $('#lb');
    if (!online()) { lb.innerHTML = '<div class="tip">📡 خوێندنەوەی ئەمڕۆ هەموو ڕۆژێک نوێ دەبێتەوە لە ویکیپیدیاوە و پێویستی بە ئینتەرنێتە.</div>'; return; }
    lb.innerHTML = '<div class="spinner"></div>';
    const d = new Date(); const y = d.getUTCFullYear(), m = String(d.getUTCMonth() + 1).padStart(2, '0'), dd = String(d.getUTCDate()).padStart(2, '0');
    const j = await httpJSON(`https://en.wikipedia.org/api/rest_v1/feed/featured/${y}/${m}/${dd}`);
    if (!j) { lb.innerHTML = '<div class="tip">نەتوانرا بار بکرێت.</div>'; return; }
    const strip = h => { const t = document.createElement('div'); t.innerHTML = h; return t.textContent; };
    const blocks = [];
    if (j.tfa) blocks.push({ k: '⭐ وتاری هەڵبژێردراوی ئەمڕۆ', t: j.tfa.normalizedtitle || j.tfa.title, x: j.tfa.extract, img: j.tfa.thumbnail && j.tfa.thumbnail.source });
    (j.news || []).slice(0, 5).forEach(n => blocks.push({ k: '📰 هەواڵی جیهان', t: '', x: strip(n.story), img: n.links && n.links[0] && n.links[0].thumbnail && n.links[0].thumbnail.source }));
    (j.onthisday || []).slice(0, 4).forEach(o => blocks.push({ k: '📅 لەم ڕۆژەدا · ' + o.year, t: '', x: o.text, img: o.pages && o.pages[0] && o.pages[0].thumbnail && o.pages[0].thumbnail.source }));
    lb.innerHTML = blocks.map((b, i) => `<div class="card" style="padding:0;overflow:hidden">${b.img ? `<img src="${esc(b.img)}" style="width:100%;max-height:190px;object-fit:cover;display:block">` : ''}<div style="padding:14px 16px"><div class="small" style="color:var(--gold);font-weight:700">${b.k}</div>${b.t ? `<div class="disp" style="font-size:21px;font-weight:800">${esc(b.t)}</div>` : ''}<div class="en" style="font-size:16.5px;margin-top:6px">${tapWords(b.x)}</div><div class="row" style="margin-top:10px"><button class="btn sm ghost" data-sp="${i}">${ic('volume-2', 16)} گوێگرتن</button><button class="btn sm ghost" data-tr="${i}">${ic('languages', 16)} کوردی</button></div><div class="small" data-o="${i}" style="margin-top:6px;color:var(--gold)"></div></div></div>`).join('');
    $$('[data-sp]', lb).forEach(b => b.onclick = () => speak(blocks[+b.dataset.sp].x));
    $$('[data-tr]', lb).forEach(b => b.onclick = async () => { b.textContent = '...'; const o = await translate(blocks[+b.dataset.tr].x); $('[data-o="' + b.dataset.tr + '"]', lb).textContent = o || '—'; b.remove(); });
    addXP(2); S.stats.online++; save();
  }
  function mine() {
    const bs = Object.entries(S.books || {}).sort((a, b) => (b[1].t || 0) - (a[1].t || 0));
    $('#lb').innerHTML = bs.length ? bs.map(([k, v]) => `<div class="list-item tap" data-k="${k}"><div style="font-size:28px">${v.done ? '✅' : '📖'}</div><div class="main"><div class="en" style="font-weight:700">${esc(v.title)}</div><div class="pbar" style="height:6px;margin-top:6px"><i style="width:${Math.round(100 * (v.page + 1) / Math.max(1, v.pages))}%"></i></div></div><div class="small muted en">${v.page + 1}/${v.pages}</div></div>`).join('') : '<div class="center muted" style="margin-top:30px">هێشتا هیچ کتێبێکت نەخوێندووەتەوە 📚</div>';
    $$('[data-k]').forEach(x => x.onclick = () => { const k = x.dataset.k, v = S.books[k]; if (k.startsWith('asp')) go('aspread', { id: k.slice(3) }); else go('gutread', { book: v.book }); });
  }
  draw();
});

/* ---------- illustrated story reader ---------- */
route('aspread', (scr, p) => {
  const b = ASP_BOOKS.find(x => x.id === p.id); const key = 'asp' + b.id;
  S.books = S.books || {}; const st = S.books[key] || (S.books[key] = { title: b.t, page: 0, pages: b.p.length, done: 0 });
  let i = Math.min(st.page, b.p.length - 1), alive = true, reading = false;
  const show = () => {
    st.page = i; st.t = Date.now(); save();
    const img = b.img > i + 1 ? ASP_IMG(b.id, i + 2) : '';
    scr.innerHTML = topbar(esc(b.t), `<span class="chip en">${i + 1}/${b.p.length}</span>`) +
      `<div class="pbar" style="height:5px;margin:-6px 0 14px"><i style="width:${100 * (i + 1) / b.p.length}%"></i></div>
       <div class="readpic">${img && online() ? `<img src="${img}" alt="" onerror="this.parentNode.innerHTML='<div style=&quot;font-size:70px&quot;>📖</div>'">` : `<div style="font-size:70px">📖</div>`}</div>
       <div class="card readtxt"><div class="en" id="rt" style="font-size:21px;line-height:1.75">${b.p[i].split(/(?<=[.!?])\s+/).map((s, k) => `<span class="rs" data-s="${k}">${tapWords(s)}</span>`).join(' ')}</div><div class="small" id="rk" style="margin-top:10px;color:var(--gold)"></div></div>
       <div class="row" style="gap:8px"><button class="btn ghost sm grow" id="pv" ${i === 0 ? 'disabled' : ''}>${ic('chevron-right', 18)} پێشوو</button><button class="btn sm" id="rd" style="flex:1.3">${ic('volume-2', 18)} خوێندنەوە</button><button class="btn ghost sm grow" id="tk">${ic('languages', 18)}</button><button class="btn royal sm grow" id="nx">${i === b.p.length - 1 ? 'تەواو ✓' : 'دواتر'} ${ic('chevron-left', 18)}</button></div>
       <div class="small muted center" style="margin-top:16px">${esc(b.t)} · ${b.a ? 'Text: ' + esc(b.a) + ' · ' : ''}${b.il ? 'Illustration: ' + esc(b.il) + ' · ' : ''}${esc(b.lic)} · African Storybook</div>`;
    $('#pv').onclick = () => { if (i > 0) { stopSpeak(); i--; show(); } };
    $('#nx').onclick = () => { stopSpeak(); if (i < b.p.length - 1) { i++; show(); } else finish(); };
    $('#rd').onclick = readPage;
    $('#tk').onclick = async () => { if (!online()) { toast('📡 بۆ وەرگێڕانی لاپەڕە ئینتەرنێت پێویستە. دەست لە وشەکان بدە بۆ مانای ئۆفلاین.'); return; } $('#rk').textContent = '...'; $('#rk').textContent = (await translate(b.p[i])) || '—'; };
    if (reading) readPage();
  };
  async function readPage() {
    reading = true; const ss = $$('.rs');
    for (const s of ss) { if (!alive || !reading || !s.isConnected) return; $$('.rs').forEach(x => x.classList.remove('lit2')); s.classList.add('lit2'); await speak(s.textContent); }
    if (!alive) return; $$('.rs').forEach(x => x.classList.remove('lit2'));
    if (reading && i < b.p.length - 1) { await sleep(500); if (alive && reading) { i++; show(); } } else reading = false;
  }
  function finish() {
    reading = false;
    if (!st.done) { st.done = 1; addXP(15); S.storiesRead['asp' + b.id] = 1; checkAchievements(); }
    save(); confetti(); sfx('win');
    const sents = b.p.join(' ').split(/(?<=[.!?])\s+/).filter(s => s.split(' ').length >= 3 && s.split(' ').length <= 12).map(s => ({ en: s.trim(), ku: '' }));
    scr.innerHTML = topbar(esc(b.t)) + `<div class="center" style="padding-top:30px"><div class="mascot">📚</div><h2>کتێبەکەت تەواو کرد!</h2><div class="muted">+15 XP · ${b.w} وشەت خوێندەوە</div>
      <div class="row" style="margin-top:22px;gap:10px"><button class="btn ghost grow" id="lib">${ic('book-open', 18)} کتێبی تر</button>${sents.length >= 3 ? `<button class="btn grow" id="qz">${ic('target', 18)} ڕاهێنان</button>` : ''}</div></div>`;
    $('#lib').onclick = back;
    if ($('#qz')) $('#qz').onclick = () => { const ss = shuffle(sents).slice(0, 6); runSession(ss.map((s, k) => k % 3 === 0 ? EX.dictation(s) : k % 3 === 1 ? EX.speak(s) : Object.assign(EX.build(s), { q: 'ڕستەکە ڕێکبخەرەوە', sub: '' })), { xp: 10 }); };
  }
  show();
  return () => { alive = false; reading = false; };
});

/* ---------- classic book reader (Project Gutenberg, online once, then cached) ---------- */
route('gutread', (scr, p) => {
  const bk = p.book, key = 'g' + bk.id; let alive = true, pages = [], i = 0;
  S.books = S.books || {};
  scr.innerHTML = topbar(esc(bk.title.slice(0, 40))) + '<div class="spinner"></div><div class="center muted small">کتێبەکە ئامادە دەکرێت...</div>';
  (async () => {
    let txt = null; try { txt = localStorage.getItem('ea_' + key); } catch (e) {}
    if (!txt) {
      if (!online()) { scr.innerHTML = topbar(esc(bk.title)) + '<div class="tip">📡 بۆ یەکەم کردنەوە ئینتەرنێت پێویستە.</div>'; return; }
      txt = await httpGet(bk.txt, 'text/plain');
      if (!alive) return;
      if (!txt) { scr.innerHTML = topbar(esc(bk.title)) + '<div class="tip">نەتوانرا کتێبەکە دابەزێنرێت.</div>'; return; }
      const s = txt.search(/\*\*\* ?START OF (THE|THIS) PROJECT GUTENBERG[^\n]*\n/i); const e = txt.search(/\*\*\* ?END OF (THE|THIS) PROJECT GUTENBERG/i);
      if (s >= 0) txt = txt.slice(txt.indexOf('\n', s) + 1, e > s ? e : undefined);
      try { // keep only the latest 3 books on the phone
        const keys = Object.keys(localStorage).filter(k => k.startsWith('ea_g')); if (keys.length >= 3) localStorage.removeItem(keys[0]);
        localStorage.setItem('ea_' + key, txt);
      } catch (e) {}
    }
    const paras = txt.replace(/\r/g, '').split(/\n\s*\n/).map(x => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
    let cur = '';
    for (const pa of paras) { if ((cur + pa).length > 1100 && cur) { pages.push(cur); cur = ''; } cur += (cur ? '\n\n' : '') + pa; }
    if (cur) pages.push(cur);
    const st = S.books[key] || (S.books[key] = { title: bk.title, page: 0, pages: pages.length, done: 0, book: bk });
    st.pages = pages.length; i = Math.min(st.page, pages.length - 1);
    show();
  })();
  function show() {
    const st = S.books[key]; st.page = i; st.t = Date.now(); save();
    scr.innerHTML = topbar(esc(bk.title.slice(0, 40)), `<span class="chip en">${i + 1}/${pages.length}</span>`) +
      `<div class="pbar" style="height:5px;margin:-6px 0 14px"><i style="width:${100 * (i + 1) / pages.length}%"></i></div>
       ${i === 0 && bk.cover ? `<img src="${esc(bk.cover)}" style="display:block;margin:0 auto 14px;max-height:220px;border-radius:12px;box-shadow:var(--shadow)">` : ''}
       <div class="card readtxt"><div class="en bookpage">${pages[i].split('\n\n').map(pa => '<p>' + tapWords(pa) + '</p>').join('')}</div><div class="small" id="rk" style="color:var(--gold)"></div></div>
       <div class="row" style="gap:8px"><button class="btn ghost sm grow" id="pv">${ic('chevron-right', 18)}</button><button class="btn sm grow" id="rd">${ic('volume-2', 18)} خوێندنەوە</button><button class="btn ghost sm grow" id="tk">${ic('languages', 18)} کوردی</button><button class="btn royal sm grow" id="nx">${ic('chevron-left', 18)}</button></div>
       <div class="small muted center" style="margin-top:14px">${esc(bk.author)} · Project Gutenberg (Public Domain)</div>`;
    $('#pv').onclick = () => { if (i > 0) { stopSpeak(); i--; show(); $('#screen').scrollTop = 0; } };
    $('#nx').onclick = () => { stopSpeak(); if (i < pages.length - 1) { i++; addXP(1); show(); $('#screen').scrollTop = 0; } else { S.books[key].done = 1; addXP(30); confetti(); toast('📚 کتێبێکی تەواوت خوێندەوە! +30 XP'); } };
    $('#rd').onclick = async () => { for (const pa of pages[i].split('\n\n')) { if (!alive) return; await speak(pa); } };
    $('#tk').onclick = async () => { $('#rk').textContent = '...'; $('#rk').textContent = (await translate(pages[i].slice(0, 1500))) || '—'; };
  }
  return () => { alive = false; };
});
