/* ===================== FIND A WORD IN REAL VIDEOS (YouGlish-style) =====================
   Type any word or phrase → the app finds real YouTube videos (movie scenes, TED talks, vlogs, teachers)
   where someone actually SAYS it, and jumps to that exact second, with the subtitle line highlighted.
   How: YouTube search (only videos with subtitles) → download each video's subtitles → find the phrase → timestamp.
   Plus: example sentences recorded by real people (Tatoeba) and everything inside the app. */

const WF = { cache: null };
const YT_WEB = { client: { clientName: 'WEB', clientVersion: '2.20241126.01.00', hl: 'en', gl: 'US' } };
const YT_ANDROID_V = '20.10.38';
const YT_ANDROID = { client: { clientName: 'ANDROID', clientVersion: YT_ANDROID_V, androidSdkVersion: 30, hl: 'en', gl: 'US' } };
const YT_ANDROID_UA = `com.google.android.youtube/${YT_ANDROID_V} (Linux; U; Android 14) gzip`;
const BROWSER_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const CC_FILTER = 'EgIoAQ=='; // YouTube search filter: "Subtitles/CC" only
const WF_SOURCES_AR = {
  all: ['🌐', 'هەموو', ['', ' عراقي', ' لهجة عراقية', ' مسلسل عراقي', ' برنامج عراقي', ' بغداد']],
  movies: ['🎬', 'زنجیرە و فیلمی عێراقی', [' مسلسل عراقي', ' فلم عراقي', ' مقطع مضحك عراقي']],
  ted: ['🎤', 'وتار و پۆدکاست', [' بودكاست عراقي', ' محاضرة', ' لقاء عراقي']],
  daily: ['🗣️', 'قسەی ڕۆژانە', [' فلوك عراقي', ' سوالف', ' لقاء بالشارع العراق']],
  teach: ['👩‍🏫', 'فێرکردن', [' تعلم اللهجة العراقية', ' معنى بالعراقي']]
};
const WF_SOURCES_EN = {
  all: ['🌐', 'هەموو', ['', ' english', ' conversation', ' movie scene', ' ted talk', ' interview', ' vlog']],
  movies: ['🎬', 'فیلم و زنجیرە', [' movie scene', ' movie clip', ' tv show scene', ' sitcom scene', ' film quote']],
  ted: ['🎤', 'وتار و TED', [' ted talk', ' tedx', ' speech', ' lecture']],
  daily: ['🗣️', 'قسەی ڕۆژانە', [' vlog', ' interview', ' podcast', ' street interview', ' conversation']],
  teach: ['👩‍🏫', 'مامۆستاکان', [' english lesson', ' meaning english', ' how to use', ' bbc learning english']]
};

const WF_SOURCES = window.APP_LANG === 'ar' ? WF_SOURCES_AR : WF_SOURCES_EN;
/* ---- transcript cache (localStorage, last 40 videos) — also lets you search offline in videos you already found ---- */
function wfCache() { if (WF.cache) return WF.cache; try { WF.cache = JSON.parse(localStorage.getItem('ea_tr') || '{}'); } catch (e) { WF.cache = {}; } return WF.cache; }
function wfCachePut(vid, meta, cues) {
  const c = wfCache(); c[vid] = { t: meta.title || '', ch: meta.ch || '', at: Date.now(), c: cues.map(x => [Math.round(x.s * 10) / 10, x.t]) };
  const keys = Object.keys(c).sort((a, b) => c[b].at - c[a].at); keys.slice(40).forEach(k => delete c[k]);
  try { localStorage.setItem('ea_tr', JSON.stringify(c)); } catch (e) { keys.slice(20).forEach(k => delete c[k]); try { localStorage.setItem('ea_tr', JSON.stringify(c)); } catch (x) {} }
}

/* ---- YouTube search: innertube (fast) → results page → Invidious ---- */
function collect(o, key, out = []) { if (!o || typeof o !== 'object') return out; if (Array.isArray(o)) { o.forEach(x => collect(x, key, out)); return out; } for (const k in o) { if (k === key) out.push(o[k]); else collect(o[k], key, out); } return out; }
const runText = x => x ? (x.simpleText || (x.runs || []).map(r => r.text).join('')) : '';
function parseVideos(j) {
  const vids = collect(j, 'videoRenderer').map(v => ({ id: v.videoId, title: runText(v.title), ch: runText(v.ownerText || v.longBylineText), len: runText(v.lengthText) })).filter(v => v.id);
  const cont = (collect(j, 'continuationCommand')[0] || {}).token || null;
  return { vids, cont };
}
async function ytSearch(q, cont) {
  const body = cont ? { context: YT_WEB, continuation: cont } : { context: YT_WEB, query: q, params: CC_FILTER };
  let t = await httpReq('https://www.youtube.com/youtubei/v1/search?prettyPrint=false', { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', 'User-Agent': BROWSER_UA, 'Accept-Language': 'en' } });
  try { if (t) { const r = parseVideos(JSON.parse(t)); if (r.vids.length || cont) return r; } } catch (e) {}
  if (cont) return { vids: [], cont: null };
  t = await httpReq('https://www.youtube.com/results?hl=en&sp=' + encodeURIComponent(CC_FILTER) + '&search_query=' + encodeURIComponent(q), { headers: { 'User-Agent': BROWSER_UA, 'Accept-Language': 'en' } });
  const m = t && t.match(/ytInitialData\s*=\s*(\{.+?\});\s*<\/script>/s);
  if (m) { try { return parseVideos(JSON.parse(m[1])); } catch (e) {} }
  if (typeof ivInstances === 'function') {
    for (const inst of (await ivInstances()).slice(0, 4)) {
      const r = await httpJSON(inst + '/api/v1/search?type=video&features=subtitles&q=' + encodeURIComponent(q));
      if (Array.isArray(r) && r.length) return { vids: r.filter(x => x.videoId).map(x => ({ id: x.videoId, title: x.title, ch: x.author, len: '' , inst })), cont: null };
    }
  }
  return { vids: [], cont: null };
}

/* ---- subtitles: ANDROID player → caption track (manual English first, then auto) → parse; Invidious fallback ---- */
const decodeEnt = s => s.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
function parseTimedText(x) {
  const cues = [];
  if (/<p\s+t="/.test(x)) { // srv3: <p t="ms" d="ms">..<s>w</s>..</p>
    x.replace(/<p\s+t="(\d+)"(?:\s+d="(\d+)")?[^>]*>([\s\S]*?)<\/p>/g, (_, t, d, inner) => { const txt = decodeEnt(inner.replace(/<[^>]+>/g, '')); if (txt) cues.push({ s: +t / 1000, e: (+t + (+d || 2000)) / 1000, t: txt }); });
  } else x.replace(/<text\s+start="([\d.]+)"(?:\s+dur="([\d.]+)")?[^>]*>([\s\S]*?)<\/text>/g, (_, s, d, inner) => { const txt = decodeEnt(decodeEnt(inner.replace(/<[^>]+>/g, ''))); if (txt) cues.push({ s: +s, e: +s + (+d || 2), t: txt }); });
  return cues;
}
function parseVTT(v) {
  const cues = []; const toS = t => { const p = t.split(':').map(Number); return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1]; };
  v.split(/\n\n+/).forEach(b => { const m = b.match(/(\d[\d:.]+)\s+-->\s+(\d[\d:.]+)[^\n]*\n([\s\S]+)/); if (m) { const t = decodeEnt(m[3].replace(/<[^>]+>/g, '')); if (t && (!cues.length || cues[cues.length - 1].t !== t)) cues.push({ s: toS(m[1]), e: toS(m[2]), t }); } });
  return cues;
}
async function ytCaptions(v) {
  const c = wfCache()[v.id]; if (c) return c.c.map(([s, t]) => ({ s, e: s + 3, t }));
  let cues = [];
  const pj = await httpReq('https://www.youtube.com/youtubei/v1/player?prettyPrint=false', { method: 'POST', body: JSON.stringify({ context: YT_ANDROID, videoId: v.id }), headers: { 'Content-Type': 'application/json', 'User-Agent': YT_ANDROID_UA, 'X-YouTube-Client-Name': '3', 'X-YouTube-Client-Version': YT_ANDROID_V } });
  try {
    const tracks = ((JSON.parse(pj || '{}').captions || {}).playerCaptionsTracklistRenderer || {}).captionTracks || [];
    const LC = window.APP_LANG === 'ar' ? /^ar/ : /^en/;
    const en = tracks.filter(t => LC.test(t.languageCode));
    const tr = en.find(t => t.kind !== 'asr') || en[0];
    if (tr) { const x = await httpReq(tr.baseUrl, { headers: { 'User-Agent': YT_ANDROID_UA } }); if (x) cues = parseTimedText(x); }
  } catch (e) {}
  if (!cues.length && typeof ivInstances === 'function') {
    for (const inst of (v.inst ? [v.inst] : (await ivInstances()).slice(0, 3))) {
      const j = await httpJSON(inst + '/api/v1/captions/' + v.id); const caps = j && j.captions || [];
      const LC2 = window.APP_LANG === 'ar' ? /^ar/ : /^en/;
      const cap = caps.find(x => LC2.test(x.language_code || x.languageCode) && !/auto/i.test(x.label)) || caps.find(x => LC2.test(x.language_code || x.languageCode));
      if (cap) { const vt = await httpGet(inst + cap.url, 'text/vtt'); if (vt) { cues = parseVTT(vt); break; } }
    }
  }
  if (cues.length) wfCachePut(v.id, v, cues);
  return cues;
}

/* ---- find the phrase inside subtitles (also across two lines) ---- */
const wfNorm = s => { s = String(s).toLowerCase().replace(/[’‘]/g, "'"); if (window.APP_LANG === 'ar') s = s.replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/گ/g, 'ك').replace(/چ/g, 'ج'); return ' ' + s.replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim() + ' '; };
function phraseRegex(p) {
  const n = wfNorm(p).trim(), single = !n.includes(' ') && /^[a-z']+$/.test(n);
  const esc2 = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(' ' + esc2 + (single ? "(s|es|ed|d|ing|'s)?" : '') + ' ');
}
function findInCues(cues, re) {
  const hits = [];
  for (let i = 0; i < cues.length; i++) {
    const one = wfNorm(cues[i].t), two = i + 1 < cues.length ? wfNorm(cues[i].t + ' ' + cues[i + 1].t) : one;
    if (re.test(one)) hits.push({ i, s: cues[i].s }); else if (re.test(two) && !re.test(wfNorm(cues[i + 1].t))) hits.push({ i, s: cues[i].s });
  }
  return hits.filter((h, k) => !k || h.s - hits[k - 1].s > 4); // don't show the same moment twice
}
function hlPhrase(text, p) {
  const words = wfNorm(p).trim().split(' '); if (!words[0]) return esc(text);
  if (window.APP_LANG === 'ar') { const t = esc(text), q = String(p).trim(); const i = t.indexOf(q); return i < 0 ? t : t.slice(0, i) + '<mark class="wf-hl">' + q + '</mark>' + t.slice(i + q.length); }
  const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (words.length === 1 ? "(?:s|es|ed|d|ing|'s)?" : '')).join("[\\s,.!?'\"-]+") + ')', 'ig');
  return esc(text).replace(re, '<mark class="wf-hl">$1</mark>');
}

/* ---- search engine: feeds results as soon as each video is checked ---- */
function wfEngine(phrase, src, onHit, onState) {
  let stop = false, qi = 0, cont = null, curQ = null, found = 0, busy = false; const seen = new Set(), queue = []; let checked = 0, running = 0, exhausted = false;
  const re = phraseRegex(phrase), suffixes = WF_SOURCES[src][2];
  // 0) instant: videos already downloaded before
  const c = wfCache(); Object.keys(c).forEach(id => { const cues = c[id].c.map(([s, t]) => ({ s, e: s + 3, t })); findInCues(cues, re).forEach(h => { seen.add(id); found++; onHit({ v: { id, title: c[id].t, ch: c[id].ch }, cues, h }); }); });
  async function more() {
    while (!stop && queue.length < 6 && !exhausted) {
      let r;
      if (cont) r = await ytSearch(curQ, cont);
      else if (qi < suffixes.length) { curQ = '"' + phrase + '"' + suffixes[qi++]; r = await ytSearch(curQ); }
      else { exhausted = true; break; }
      cont = r.cont && Math.random() < .7 ? r.cont : null;
      r.vids.filter(v => !seen.has(v.id)).forEach(v => { seen.add(v.id); queue.push(v); });
      if (!r.vids.length && !cont && qi >= suffixes.length) exhausted = true;
    }
  }
  async function worker() {
    while (!stop && found < target) {
      if (!queue.length) { await more(); if (!queue.length) break; }
      const v = queue.shift(); running++;
      try { const cues = await ytCaptions(v); checked++; if (!stop && cues.length) findInCues(cues, re).slice(0, 3).forEach(h => { found++; onHit({ v, cues, h }); }); } catch (e) {}
      running--; onState({ checked, done: false });
    }
  }
  let target = 0;
  const api = {
    async want(n) { target = Math.max(target, n); if (busy) return; busy = true; await Promise.all([worker(), worker(), worker()]); busy = false; if (!stop) onState({ checked, done: exhausted && !queue.length, found }); },
    stop() { stop = true; }
  };
  return api;
}

/* ---- example sentences from real people (Tatoeba, open licence, many with audio) ---- */
async function tatoeba(phrase) {
  const q = encodeURIComponent(phrase.includes(' ') ? '"' + phrase + '"' : phrase);
  const base = 'https://api.tatoeba.org/v1/sentences?lang=' + (window.APP_LANG === 'ar' ? 'ara' : 'eng') + '&sort=relevance&limit=20&include=audios&showtrans=none&q=' + q;
  const a = await httpJSON(base + '&has_audio=yes'), b = (!a || (a.data || []).length < 8) ? await httpJSON(base) : null;
  const all = [...((a && a.data) || []), ...((b && b.data) || [])]; const seen = new Set();
  return all.filter(s => !seen.has(s.id) && seen.add(s.id)).map(s => ({ en: s.text, audio: (s.audios || [])[0] ? (s.audios[0].download_url || 'https://api.tatoeba.org/v1/audios/' + s.audios[0].id + '/file') : '', by: (s.audios || [])[0] ? s.audios[0].author : '' }));
}
/* ---- inside the app: lessons, dialogues, stories, books, idioms ---- */
function inApp(phrase) {
  const re = phraseRegex(phrase), out = [], seen = new Set();
  const add = (en, ku, from) => { if (!en || seen.has(en) || !re.test(wfNorm(en))) return; seen.add(en); out.push({ en, ku, from }); };
  try { allSentences().forEach(s => add(s.en, s.ku, '📘 وانەکان')); } catch (e) {}
  try { UNITS.forEach(u => (u.d || []).forEach(l => add(l[1], l[2], '💬 ' + (u.title || 'گفتوگۆ')))); } catch (e) {}
  try { (window.STORIES || []).forEach(s => (s.lines || s.p || []).forEach(l => add(Array.isArray(l) ? l[0] : (l.en || l), Array.isArray(l) ? l[1] : (l.ku || ''), '📖 ' + (s.title || s.t || 'چیرۆک')))); } catch (e) {}
  try { (window.ASP_BOOKS || (typeof ASP_BOOKS !== 'undefined' ? ASP_BOOKS : [])).forEach(b => (b.p || []).forEach(pg => String(pg).split(/(?<=[.!?])\s+/).forEach(s => add(s, '', '📚 ' + b.t)))); } catch (e) {}
  try { [...(typeof IDIOMS !== 'undefined' ? IDIOMS : []), ...(typeof PHRASAL !== 'undefined' ? PHRASAL : [])].forEach(x => { add(x[0], x[1], '💡 ئیدیۆم'); if (x[2]) add(x[2], '', '💡 نموونە'); }); } catch (e) {}
  return out.slice(0, 40);
}

/* ---- the screen ---- */
route('wordfind', (scr, p) => {
  let phrase = (p.q || '').trim(), src = p.src || 'all', tab = 'video', alive = true, eng = null, hits = [], cur = 0, player = null, poll = null, rate = 1;
  const hist = () => S.wfHist || [];
  const shell = () => {
    scr.innerHTML = topbar('🔎 بیستنی وشە لە ڤیدیۆکاندا') + `
      <div class="wf-search"><input id="wq" class="en" dir="${window.APP_LANG === 'ar' ? 'rtl' : 'ltr'}" placeholder="${window.APP_LANG === 'ar' ? 'بۆ نموونە: شلونك، هواية، يمعود' : "e.g. break the ice, actually, I'm on my way"}" value="${esc(phrase)}"><button class="iconbtn" id="wm">${ic('mic', 20)}</button><button class="btn" id="wg" style="width:auto;padding:0 16px">${ic('search', 18)}</button></div>
      <div class="seg" id="wt" style="margin:10px 0">${[['video', '🎬 ڤیدیۆ'], ['sent', '💬 ڕستەی خەڵک'], ['app', '📚 ناو ئەپ']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div id="wb"></div>`;
    $('#wg').onclick = () => start($('#wq').value);
    $('#wq').onkeydown = e => { if (e.key === 'Enter') start($('#wq').value); };
    $('#wm').onclick = async () => { const r = await listen(t => { const q = $('#wq'); if (q) q.value = t; }); if (r.ok && alive) start(r.alts[0]); };
    $$('#wt button').forEach(b => b.onclick = () => { tab = b.dataset.t; $$('#wt button').forEach(x => x.classList.toggle('on', x === b)); body(); });
  };
  const empty = () => {
    const ideas = window.APP_LANG === 'ar' ? ['شلونك', 'هواية', 'يمعود', 'شكو ماكو', 'هسه', 'على راسي', 'ماكو', 'شنو', 'صدگ', 'باچر'] : ['actually', 'break the ice', "I'm on my way", 'no way', 'figure out', 'to be honest', 'awkward', 'what do you mean', 'make sense', 'I can\'t wait'];
    $('#wb').innerHTML = `<div class="card hero"><b style="font-size:17px">گوێ لە خەڵکی ڕاستەقینە بگرە</b><div class="small" style="opacity:.9;margin-top:6px">هەر وشە یان دەستەواژەیەک بنووسە؛ ئەپەکە لە نێو ڤیدیۆکانی یوتیوب (فیلم، زنجیرە، TED، ڤلۆگ، مامۆستا) ئەو چرکەیە دەدۆزێتەوە کە کەسێک دەیڵێت، و ڕاستەوخۆ لەوێوە پەخشی دەکات. دەتوانیت ٢٠ کەسی جیاواز ببیستیت کە هەمان وشە دەڵێن.</div></div>
      ${hist().length ? `<div class="section-title">🕘 گەڕانەکانی پێشوو</div><div class="chips">${hist().slice(0, 12).map(h => `<button class="pchip en" data-h="${esc(h)}">${esc(h)}</button>`).join('')}</div>` : ''}
      <div class="section-title">💡 تاقی بکەرەوە</div><div class="chips">${ideas.map(h => `<button class="pchip en" data-h="${esc(h)}">${esc(h)}</button>`).join('')}</div>`;
    $$('[data-h]').forEach(b => b.onclick = () => start(b.dataset.h));
  };
  function start(q) {
    q = String(q || '').trim().replace(/^["']|["']$/g, ''); if (!q) return;
    if (window.APP_LANG !== 'ar' && /[\u0600-\u06FF]/.test(q)) { toast('بە ئینگلیزی بینووسە'); return; }
    phrase = q; S.wfHist = [q].concat(hist().filter(x => x.toLowerCase() !== q.toLowerCase())).slice(0, 30); save(); questProgress('word');
    if ($('#wq')) $('#wq').value = q;
    if (eng) eng.stop(); eng = null; hits = []; cur = 0; destroyPlayer();
    body();
  }
  function destroyPlayer() { clearInterval(poll); poll = null; try { player && player.destroy(); } catch (e) {} player = null; }
  function body() {
    if (!alive || !$('#wb')) return;
    if (!phrase) return empty();
    if (tab === 'video') videoTab(); else if (tab === 'sent') sentTab(); else appTab();
  }
  /* --- videos --- */
  function videoTab() {
    const wb = $('#wb');
    wb.innerHTML = `<div class="chips" id="ws" style="margin-bottom:10px">${Object.entries(WF_SOURCES).map(([k, v]) => `<button class="pchip ${k === src ? 'on' : ''}" data-s="${k}">${v[0]} ${v[1]}</button>`).join('')}</div>
      <div class="wf-stage"><div class="wf-video" id="wv"><div class="wf-wait"><div class="spinner"></div><div class="small" id="wst">بەدوای «<span class="en">${esc(phrase)}</span>» دەگەڕێم لە ڤیدیۆکاندا...</div></div></div>
      <div class="wf-cap en" id="wc" dir="${window.APP_LANG === 'ar' ? 'rtl' : 'ltr'}"></div>
      <div class="wf-ctl"><button class="iconbtn" id="wprev">${ic('skip-back', 20)}</button><button class="iconbtn" id="wre">${ic('rotate-ccw', 20)}</button><span class="chip en" id="wn" dir="ltr">0 / 0</span><button class="iconbtn" id="wsl">🐢</button><button class="iconbtn" id="wnext">${ic('skip-forward', 20)}</button></div>
      <div class="small muted center" id="wti" style="margin-top:6px"></div>
      <div class="row" style="margin-top:10px"><button class="btn sm ghost grow" id="wku">🔄 وەرگێڕانی ئەم ڕستەیە</button><button class="btn sm ghost grow" id="wsv">⭐ پاشەکەوت</button><button class="btn sm ghost grow" id="wsay">${ic('mic', 16)} دووبارەی بکەرەوە</button></div><div id="wx"></div></div>`;
    $$('#ws [data-s]').forEach(b => b.onclick = () => { src = b.dataset.s; if (eng) eng.stop(); eng = null; hits = []; cur = 0; destroyPlayer(); videoTab(); });
    $('#wprev').onclick = () => { if (cur > 0) { cur--; play(); } };
    $('#wnext').onclick = () => { if (cur < hits.length - 1) { cur++; play(); } else if (eng) toast('بەدوای زیاتر دەگەڕێم...'); };
    $('#wre').onclick = () => { const h = hits[cur]; if (player && h) { try { player.seekTo(Math.max(0, h.h.s - 1.5), true); player.playVideo(); } catch (e) {} } };
    $('#wsl').onclick = () => { rate = rate === 1 ? .75 : rate === .75 ? .5 : 1; $('#wsl').textContent = rate === 1 ? '🐢' : rate + 'x'; try { player && player.setPlaybackRate(rate); } catch (e) {} };
    $('#wku').onclick = async () => { const t = $('#wc').textContent; if (!t) return; $('#wx').innerHTML = '<div class="spinner"></div>'; const k = await translate(t); if ($('#wx')) $('#wx').innerHTML = k ? `<div class="card ku" style="margin-top:8px">${esc(k)}</div>` : ''; };
    $('#wsv').onclick = async () => { const t = $('#wc').textContent || phrase; const k = online() ? await translate(phrase) : ''; srsAdd(phrase, k || '?'); S.wfSaved = [{ p: phrase, ex: t, vid: hits[cur] && hits[cur].v.id, s: hits[cur] && hits[cur].h.s }].concat(S.wfSaved || []).slice(0, 100); save(); toast('⭐ «' + phrase + '» زیادکرا بۆ پێداچوونەوە'); };
    $('#wsay').onclick = async () => { const target = (hits[cur] && cueAround(hits[cur]).t) || phrase; try { player && player.pauseVideo(); } catch (e) {} toast('🎙️ بیڵێ: ' + target); const r = await listen(); if (!alive || !$('#wx')) return; if (!r.ok) { $('#wx').innerHTML = `<div class="small">${speechErrText(r.err)}</div>`; return; } const b = bestSim(target, r.alts); S.stats.speaks++; questProgress('speak'); sfx(b.score > .7 ? 'ok' : 'bad'); $('#wx').innerHTML = `<div class="card" style="margin-top:8px">${markWords(target, b.text)} · <b>${Math.round(b.score * 100)}%</b></div>`; };
    if (!online()) { $('#wv').innerHTML = '<div class="wf-wait">📡 بۆ ڤیدیۆ ئینتەرنێت پێویستە. بەشی «ناو ئەپ» بەبێ ئینتەرنێت کار دەکات.</div>'; }
    if (hits.length) { updN(); play(); }
    if (!online()) return;
    if (!eng) {
      eng = wfEngine(phrase, src, hit => { if (!alive) return; hits.push(hit); updN(); if (hits.length === 1) play(); }, st => { if (!alive) return; const e = $('#wst'); if (e) e.innerHTML = st.done && !hits.length ? `هیچ ڤیدیۆیەک نەدۆزرایەوە بۆ «<span class="en">${esc(phrase)}</span>». ڕێنووسەکەی بپشکنە یان دەستەواژەیەکی کورتتر تاقی بکەرەوە.` : `${st.checked} ڤیدیۆ پشکنرا...`; if (st.done && !hits.length && $('#wv')) $('#wv').innerHTML = `<div class="wf-wait">${e ? e.innerHTML : 'هیچ نەدۆزرایەوە'}<br><button class="btn sm" style="margin-top:10px" onclick="document.querySelector('[data-t=sent]').click()">💬 ڕستەی خەڵک ببینە</button></div>`; });
      eng.want(12);
    }
  }
  const updN = () => { const n = $('#wn'); if (n) n.textContent = (hits.length ? cur + 1 : 0) + ' / ' + hits.length + (eng ? '+' : ''); };
  function cueAround(hit) { const c = hit.cues, i = hit.h.i; return { t: c[i].t + (c[i + 1] && !phraseRegex(phrase).test(wfNorm(c[i].t)) ? ' ' + c[i + 1].t : ''), i }; }
  async function play() {
    const hit = hits[cur]; if (!hit || !$('#wv')) return; updN();
    $('#wti').innerHTML = `<span class="en">${esc(hit.v.title || '')}</span>${hit.v.ch ? ' · ' + esc(hit.v.ch) : ''}`;
    $('#wc').innerHTML = hlPhrase(cueAround(hit).t, phrase);
    $('#wx').innerHTML = '';
    if (cur >= hits.length - 3 && eng) eng.want(hits.length + 8);
    const ok = await loadYTApi(); if (!alive || !$('#wv')) return;
    if (!ok) { $('#wv').innerHTML = '<div class="wf-wait">پەخشکەری یوتیوب بار نەبوو</div>'; return; }
    const start = Math.max(0, Math.floor(hit.h.s - 1.5));
    if (player && player.loadVideoById) { try { player.loadVideoById({ videoId: hit.v.id, startSeconds: start }); player.setPlaybackRate(rate); } catch (e) {} }
    else {
      $('#wv').innerHTML = '<div id="wfyt"></div>';
      player = new YT.Player('wfyt', { videoId: hit.v.id, width: '100%', height: '100%', playerVars: { autoplay: 1, start, playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: 0, hl: 'en', origin: location.origin },
        events: { onReady: e => { try { e.target.setPlaybackRate(rate); e.target.playVideo(); } catch (x) {} }, onError: () => { toast('ئەم ڤیدیۆیە پەخش نابێت، داهاتوو...'); setTimeout(() => { if (cur < hits.length - 1) { cur++; play(); } }, 800); } } });
    }
    clearInterval(poll);
    poll = setInterval(() => { // live subtitle line under the video, phrase in gold
      if (!player || !player.getCurrentTime || !$('#wc')) return; const h = hits[cur]; if (!h) return;
      let t = 0; try { t = player.getCurrentTime(); } catch (e) { return; }
      const c = h.cues; let k = c.findIndex((x, j) => t >= x.s && (j === c.length - 1 || t < c[j + 1].s));
      if (k >= 0 && $('#wc').dataset.k !== String(k)) { $('#wc').dataset.k = k; const two = c[k].t + (c[k + 1] ? ' ' + c[k + 1].t : ''); $('#wc').innerHTML = hlPhrase(two, phrase); }
    }, 300);
  }
  /* --- sentences by real people --- */
  async function sentTab() {
    const wb = $('#wb');
    if (!online()) { wb.innerHTML = '<div class="card small">📡 ئەم بەشە ئینتەرنێتی پێویستە.</div>'; return; }
    wb.innerHTML = '<div class="spinner"></div>';
    const list = await tatoeba(phrase); if (!alive || tab !== 'sent' || !$('#wb')) return;
    wb.innerHTML = list.length ? `<div class="small muted" style="margin-bottom:8px">ڕستەی ڕاستەقینە لە Tatoeba؛ ئەوانەی 🎧 یان هەیە، دەنگی مرۆڤی ڕاستەقینەن.</div>` + list.map((s, k) => `<div class="list-item"><button class="iconbtn" data-a="${k}">${s.audio ? '🎧' : ic('volume-2', 18)}</button><div class="main"><div class="en" dir="ltr" style="text-align:left">${hlPhrase(s.en, phrase)}</div><div class="ku small" id="tk${k}"></div>${s.by ? `<div class="small muted">🎙️ ${esc(s.by)}</div>` : ''}</div><button class="iconbtn" data-k="${k}">🔄</button></div>`).join('') + '<div class="small muted center" style="margin-top:10px">ڕستەکان: tatoeba.org (CC BY)</div>'
      : `<div class="card small">هیچ ڕستەیەک نەدۆزرایەوە بۆ «<span class="en">${esc(phrase)}</span>».</div>`;
    $$('[data-a]', wb).forEach(b => b.onclick = () => { const s = list[+b.dataset.a]; if (s.audio) { try { if (A && A.playUrl) A.playUrl(s.audio); else new Audio(s.audio).play(); } catch (e) { speak(s.en); } } else speak(s.en); });
    $$('[data-k]', wb).forEach(b => b.onclick = async () => { const k = +b.dataset.k, t = await translate(list[k].en); const e = $('#tk' + k); if (e) e.textContent = t || ''; });
  }
  /* --- inside the app (offline) --- */
  function appTab() {
    const list = inApp(phrase), c = wfCache(), re = phraseRegex(phrase), vids = [];
    Object.keys(c).forEach(id => c[id].c.forEach(([s, t]) => { if (re.test(wfNorm(t)) && vids.length < 15) vids.push({ id, s, t, title: c[id].t }); }));
    $('#wb').innerHTML = (list.length || vids.length ? '' : `<div class="card small">لە ناو ئەپەکەدا «<span class="en">${esc(phrase)}</span>» نەدۆزرایەوە. بەشی 🎬 ڤیدیۆ تاقی بکەرەوە.</div>`) +
      list.map((s, k) => `<div class="list-item"><button class="iconbtn" data-say="${esc(s.en)}">${ic('volume-2', 18)}</button><div class="main"><div class="en" dir="ltr" style="text-align:left">${hlPhrase(s.en, phrase)}</div>${s.ku ? `<div class="ku small">${esc(s.ku)}</div>` : ''}<div class="small muted">${esc(s.from)}</div></div></div>`).join('') +
      (vids.length ? `<div class="section-title">🎬 لەو ڤیدیۆیانەی پێشتر دۆزراونەتەوە (ئۆفلاین)</div>` + vids.map(v => `<div class="list-item"><div class="main"><div class="en small" dir="ltr" style="text-align:left">${hlPhrase(v.t, phrase)}</div><div class="small muted en">${esc(v.title)} · ${Math.floor(v.s / 60)}:${String(Math.floor(v.s % 60)).padStart(2, '0')}</div></div></div>`).join('') : '');
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  }
  shell(); body();
  return () => { alive = false; if (eng) eng.stop(); destroyPlayer(); };
});
