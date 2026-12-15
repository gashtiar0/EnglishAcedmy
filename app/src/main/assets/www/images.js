/* ===================== IMAGES: real photos for words (Openverse + Wikipedia, open licences) ===================== */
let IMG_CACHE = null;
function imgCache() { if (!IMG_CACHE) { try { IMG_CACHE = JSON.parse(localStorage.getItem('ea_img') || '{}'); } catch (e) { IMG_CACHE = {}; } } return IMG_CACHE; }
let imgSaveT = 0;
function imgCacheSave() { clearTimeout(imgSaveT); imgSaveT = setTimeout(() => { try { localStorage.setItem('ea_img', JSON.stringify(IMG_CACHE)); } catch (e) {} }, 500); }
const imgPending = {};
async function wordImage(word) {
  const w = String(word).toLowerCase().trim(); const c = imgCache();
  if (w in c) return c[w];
  if (!online()) return null;
  if (imgPending[w]) return imgPending[w];
  imgPending[w] = (async () => {
    let url = null;
    const j = await httpJSON('https://api.openverse.org/v1/images/?q=' + encodeURIComponent(w) + '&page_size=6&mature=false&aspect_ratio=square,wide');
    if (j && j.results && j.results.length) { const r = j.results.find(x => (x.title || '').toLowerCase().includes(w.split(' ')[0])) || j.results[0]; url = r.thumbnail || r.url; }
    if (!url) { const s = await httpJSON('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(w)); if (s && s.thumbnail) url = s.thumbnail.source; }
    c[w] = url; imgCacheSave(); delete imgPending[w];
    return url;
  })();
  return imgPending[w];
}
// lazily fill <div data-img="word"> elements with photos as they scroll into view
function lazyImages(root) {
  const io = new IntersectionObserver(es => es.forEach(async e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const u = await wordImage(e.target.dataset.img);
    if (u && e.target.isConnected) { e.target.style.backgroundImage = `url('${u}')`; e.target.classList.add('loaded'); }
  }), { root: $('#screen'), rootMargin: '200px' });
  $$('[data-img]', root).forEach(x => io.observe(x));
  return io;
}

/* ---------- picture dictionary ---------- */
route('pics', (scr, p) => {
  let u = p.u || UNITS[0].id, io = null;
  const draw = () => {
    const unit = unitById(u);
    scr.innerHTML = topbar(ic('camera', 22) + ' فەرهەنگی وێنەدار', `<button class="btn sm" id="qz">${ic('gamepad-2', 16)} یاری</button>`) +
      (online() ? '' : '<div class="tip small" style="margin-bottom:10px">📡 وێنە ڕاستەقینەکان پێویستیان بە ئینتەرنێتە. ئەو وێنانەی پێشتر بینیوتن پاشەکەوت کراون.</div>') +
      `<div class="pill-tabs">${UNITS.map(x => `<button data-u="${x.id}" class="${x.id === u ? 'on' : ''}">${x.icon} ${x.title}</button>`).join('')}</div>
       <div class="grid2">${unit.w.map(w => `<button class="piccard" data-w="${esc(w[0])}"><div class="pimg" data-img="${esc(w[0])}"><span>${w[2]}</span></div><div class="pen en">${esc(w[0])}</div><div class="pku">${esc(w[1])}</div></button>`).join('')}</div>
       <div class="small muted center" style="margin-top:14px">وێنەکان لە Openverse و Wikimedia ـەوە (Creative Commons)</div>`;
    $$('.pill-tabs button').forEach(b => b.onclick = () => { u = b.dataset.u; draw(); });
    $$('.piccard').forEach(b => b.onclick = () => { speak(b.dataset.w); b.animate([{ transform: 'scale(.94)' }, { transform: 'scale(1)' }], 250); });
    $('#qz').onclick = () => go('picquiz', { u });
    if (io) io.disconnect(); io = lazyImages(scr);
    const on = $('.pill-tabs .on'); on && on.scrollIntoView({ inline: 'center', block: 'nearest' });
  };
  draw();
  return () => io && io.disconnect();
});

/* ---------- photo quiz: see a real photo, pick or SAY the word ---------- */
route('picquiz', (scr, p) => {
  const lvl = S.level; let alive = true, i = 0, score = 0;
  const pool = allWords().filter(w => !w.en.includes(' ') && levelIndex(unitById(w.u).level) <= levelIndex(lvl) + 1);
  const qs = shuffle(p.u ? unitById(p.u).w.map(w => ({ en: w[0], ku: w[1], e: w[2] })) : pool).slice(0, 10);
  async function show() {
    if (!alive) return;
    if (i >= qs.length) { addXP(5 + score * 2); S.stats.games++; questProgress('game'); confetti(); scr.innerHTML = topbar('🖼️ یاری وێنە') + `<div class="center" style="padding-top:30px"><div class="mascot">🖼️</div><h2>${score}/${qs.length}</h2><div class="muted">+${5 + score * 2} XP</div><button class="btn" style="margin-top:20px" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('picquiz', p, { replace: true }); return; }
    const w = qs[i]; const opts = shuffle([w.en, ...distractors(w.en, pool)]);
    scr.innerHTML = topbar('🖼️ ئەمە چییە؟', `<span class="chip gold">${score}</span>`) + `<div class="pbar"><i style="width:${100 * i / qs.length}%"></i></div>
      <div class="quizpic" id="qp"><span style="font-size:90px">${w.e}</span></div>
      <div class="grid2">${opts.map(o => `<button class="choice en" style="text-align:center">${esc(o)}</button>`).join('')}</div>
      <button class="btn royal" id="say" style="margin-top:6px">${ic('mic', 20)} یان بە دەنگ بیڵێ</button><div class="heard" id="hd"></div>`;
    const u = await wordImage(w.en); if (u && alive && $('#qp')) { $('#qp').style.backgroundImage = `url('${u}')`; $('#qp').innerHTML = ''; }
    const answer = ok => { $$('.choice').forEach(b => { b.onclick = null; if (b.textContent === w.en) b.classList.add('right'); }); sfx(ok ? 'ok' : 'bad'); if (ok) score++; srsAdd(w.en, w.ku); speak(w.en); $('#hd').innerHTML = `<b class="en">${esc(w.en)}</b> = ${esc(w.ku)}`; setTimeout(() => { i++; show(); }, 1500); };
    $$('.choice').forEach(b => b.onclick = () => { if (b.textContent !== w.en) b.classList.add('wrong'); answer(b.textContent === w.en); });
    $('#say').onclick = async () => { $('#say').classList.add('on'); const r = await listen(); if (!alive) return; if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const ok = r.alts.some(a => norm(a).split(' ').some(x => charSim(x, norm(w.en)) >= .8)); S.stats.speaks++; answer(ok); };
  }
  show();
  return () => { alive = false; };
});
