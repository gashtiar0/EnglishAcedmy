/* ===================== VIDEOS =====================
   1) Real videos from English teachers on YouTube (vertical TikTok-style feed, online)
   2) Academy videos made by the app: animated characters that talk, karaoke subtitles
      you can tap, then "your turn" to speak (works offline)
*/

/* ---------- 1. Real teacher videos (YouTube RSS, no API key, no server) ---------- */
const CHANNELS = [
  { id: 'UCHaHD477h-FeBbVh9Sh7syA', name: 'BBC Learning English', lvl: 'A2–C1', flag: '🇬🇧' },
  { id: 'UCz4tgANd4yy8Oe0iXCdSWfA', name: 'English with Lucy', lvl: 'B1–C1', flag: '🇬🇧' },
  { id: 'UCvn_XCl_mgQmt3sD753zdJA', name: 'Rachel\'s English', lvl: 'B1–C2', flag: '🇺🇸' },
  { id: 'UCKgpamMlm872zkGDcBJHYDg', name: 'Learn English with TV Series', lvl: 'B1–C2', flag: '🎬' },
  { id: 'UCKyTokYo0nK2OA-az-sDijA', name: 'VOA Learning English', lvl: 'A2–B2', flag: '🇺🇸' },
  { id: 'UCeTVoczn9NOZA9blls3YgUg', name: 'EnglishClass101', lvl: 'A1–B2', flag: '🌍' },
  { id: 'UCxJGMJbjokfnr2-s4_RXPxQ', name: 'Speak English With Vanessa', lvl: 'B1–C1', flag: '🇺🇸' },
  { id: 'UCTRHegh7UqWuKRymXoqzbzA', name: 'Easy English (animated)', lvl: 'A1–B1', flag: '🎨' },
  { id: 'UCvgLaFuTGGRXl0eyvBRCifA', name: 'Easy English (street interviews)', lvl: 'B1–C1', flag: '🇬🇧' },
  { id: 'UCZJJTxA36ZPNTJ1WFIByaeA', name: 'Bob the Canadian', lvl: 'A2–B2', flag: '🇨🇦' },
  { id: 'UCsooa4yRKGN_zEE8iknghZA', name: 'TED-Ed', lvl: 'B2–C2', flag: '💡' }
];
let YT_CACHE = null;
async function loadTeacherVideos(force) {
  if (YT_CACHE && !force) return YT_CACHE;
  try { const c = JSON.parse(localStorage.getItem('ea_yt') || 'null'); if (c && !force && Date.now() - c.t < 6 * 3600e3 && c.items.length) return (YT_CACHE = c.items); } catch (e) {}
  if (!online()) { try { const c = JSON.parse(localStorage.getItem('ea_yt') || 'null'); if (c) return (YT_CACHE = c.items); } catch (e) {} return []; }
  const lists = await Promise.all(CHANNELS.map(async ch => {
    const xml = await httpGet('https://www.youtube.com/feeds/videos.xml?channel_id=' + ch.id, 'application/atom+xml,text/xml');
    if (!xml) return [];
    try {
      const doc = new DOMParser().parseFromString(xml, 'text/xml');
      return Array.from(doc.getElementsByTagName('entry')).map(e => {
        const get = t => { const n = e.getElementsByTagName(t)[0]; return n ? n.textContent : ''; };
        const link = (e.getElementsByTagName('link')[0] || { getAttribute: () => '' }).getAttribute('href') || '';
        const thumb = e.getElementsByTagName('media:thumbnail')[0];
        const stats = e.getElementsByTagName('media:statistics')[0];
        return { vid: get('yt:videoId'), title: get('title'), ch: ch.name, flag: ch.flag, lvl: ch.lvl, short: link.includes('/shorts/'), date: get('published'),
                 thumb: thumb ? thumb.getAttribute('url') : '', views: stats ? +stats.getAttribute('views') : 0 };
      }).filter(x => x.vid);
    } catch (e) { return []; }
  }));
  const all = shuffle(lists.flat());
  if (all.length) { YT_CACHE = all; try { localStorage.setItem('ea_yt', JSON.stringify({ t: Date.now(), items: all })); } catch (e) {} }
  return all;
}
/* ---------- endless videos: YouTube search through public Invidious servers (no key), Internet Archive films ---------- */
const VIDEO_QUERIES = ['english conversation practice', 'learn english speaking', 'english listening practice', 'english for beginners', 'everyday english phrases', 'american english accent', 'british english vocabulary', 'english idioms explained', 'phrasal verbs lesson', 'english grammar lesson', 'ielts speaking test band 9', 'ielts listening practice', 'toefl speaking tips', 'duolingo english test practice', 'english pronunciation practice', 'english shorts vocabulary', 'learn english with movies', 'learn english with tv series', 'english job interview practice', 'english small talk', 'english story for learners', 'english podcast for learners', 'business english', 'english slang', 'english mistakes to avoid', 'english listening story level 1', 'english listening story level 3', 'vocabulary daily english', 'travel english phrases', 'english for kids story'];
const IV = { list: null, good: null, page: {}, qi: Math.floor(Math.random() * 30) };
async function ivInstances() {
  if (IV.list) return IV.list;
  const fallback = ['https://inv.nadeko.net', 'https://invidious.nerdvpn.de', 'https://yewtu.be', 'https://invidious.f5.si', 'https://iv.melmac.space'];
  const j = await httpJSON('https://api.invidious.io/instances.json?sort_by=type,users');
  const live = Array.isArray(j) ? j.filter(x => x[1] && x[1].type === 'https' && x[1].api === true).map(x => x[1].uri.replace(/\/$/, '')) : [];
  IV.list = [...new Set(live.concat(fallback))];
  return IV.list;
}
async function ivSearch(q, page = 1) {
  const list = await ivInstances(); const order = IV.good ? [IV.good, ...list.filter(x => x !== IV.good)] : list;
  for (const inst of order.slice(0, 5)) {
    const r = await httpJSON(inst + '/api/v1/search?type=video&page=' + page + '&q=' + encodeURIComponent(q));
    if (Array.isArray(r) && r.length) {
      IV.good = inst;
      return r.filter(x => x.videoId && x.type !== 'channel').map(x => ({ vid: x.videoId, title: x.title, ch: x.author || '', flag: '🔎', lvl: '', short: (x.lengthSeconds || 0) > 0 && x.lengthSeconds <= 75, date: '', thumb: 'https://i.ytimg.com/vi/' + x.videoId + '/hqdefault.jpg', views: x.viewCount || 0 }));
    }
  }
  return [];
}
// next page of endless videos: rotates through English-learning topics
async function moreTeacherVideos(q) {
  const pq = typeof personalVideoQueries === 'function' ? personalVideoQueries() : [];
  const query = q || (pq.length && IV.qi % 3 === 1 ? pq[IV.qi++ % pq.length] : VIDEO_QUERIES[IV.qi++ % VIDEO_QUERIES.length]);
  IV.page[query] = (IV.page[query] || 0) + 1;
  return ivSearch(query, IV.page[query]);
}
async function archiveFilms(page = 1) {
  const j = await httpJSON('https://archive.org/advancedsearch.php?q=' + encodeURIComponent('collection:(classic_cartoons OR prelinger) AND mediatype:movies AND language:(english OR eng)') + '&fl[]=identifier&fl[]=title&fl[]=year&rows=24&page=' + page + '&sort[]=downloads+desc&output=json');
  return (j && j.response && j.response.docs || []).map(d => ({ id: d.identifier, title: d.title, year: d.year || '' }));
}
route('archplay', (scr, p) => {
  scr.className = 'full';
  scr.innerHTML = `<div class="vp-wrap"><button class="vp-close" id="vx">${ic('x', 22)}</button><iframe src="https://archive.org/embed/${encodeURIComponent(p.id)}" style="position:absolute;inset:60px 0 0 0;width:100%;height:calc(100% - 60px);border:0" allowfullscreen allow="autoplay; fullscreen"></iframe><div style="position:absolute;top:18px;left:70px;right:16px;color:#fff;font-weight:700" class="en">${esc(p.title || '')}</div></div>`;
  $('#vx').onclick = back;
});

let ytApiPromise = null;
function loadYTApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(true);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise(res => {
    window.onYouTubeIframeAPIReady = () => res(true);
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { ytApiPromise = null; res(false); };
    document.head.appendChild(s);
    setTimeout(() => res(!!(window.YT && window.YT.Player)), 12000);
  });
  return ytApiPromise;
}
function fmtViews(n) { if (!n) return ''; return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n); }

/* ---------- 2. Academy videos: characters ---------- */
const FEMALE = new Set(['Sara', 'Lana', 'Emma', 'Shilan', 'Lisa', 'Kate', 'Anna', 'Rachel', 'Emily', 'Nina', 'Darya', 'Sophie', 'Olivia', 'Lena', 'Sarah', 'Jess', 'Hana', 'Tara', 'Ronak', 'Avan', 'Rozh', 'Receptionist', 'Clerk', 'Coach', 'Advisor', 'Ayla', 'Hiwa', 'Dilan', 'Grand Hotel Reception', 'HR Manager']);
const SKINS = ['#F2C9A0', '#E0AC7E', '#C68C5E', '#8D5A3B', '#F5D6BA'];
const HAIRS = ['#1E120B', '#3B2416', '#6B4226', '#B8863B', '#0E0E10', '#7A2E1D'];
const SHIRTS = ['#2F5BEA', '#D4AF37', '#B83B5E', '#1F8A70', '#6C4AB6', '#E07A2E', '#0F766E', '#9F1239'];
function hashStr(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
function charLook(name) { const h = hashStr(name); return { f: FEMALE.has(name), skin: SKINS[h % SKINS.length], hair: HAIRS[(h >> 3) % HAIRS.length], shirt: SHIRTS[(h >> 5) % SHIRTS.length], beard: !FEMALE.has(name) && (h % 3 === 0), glasses: h % 5 === 0 }; }
function charSVG(name, cls = '') {
  const c = charLook(name);
  const hairBack = c.f ? `<path d="M52 92 C44 150 52 196 72 214 L128 214 C148 196 156 150 148 92 C140 46 60 46 52 92Z" fill="${c.hair}"/>` : '';
  const hairTop = c.f
    ? `<path d="M58 96 C56 58 82 40 104 42 C130 44 148 62 142 98 C130 78 112 70 94 72 C80 74 68 82 58 96Z" fill="${c.hair}"/>`
    : `<path d="M60 92 C58 60 80 44 102 44 C126 44 144 60 140 92 C134 76 122 66 100 66 C82 66 68 74 60 92Z" fill="${c.hair}"/>`;
  return `<svg class="chr ${cls}" viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    ${hairBack}
    <path d="M30 260 C32 214 62 196 100 196 C138 196 168 214 170 260Z" fill="${c.shirt}"/>
    <path d="M82 196 L100 222 L118 196" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="5" stroke-linecap="round"/>
    <rect x="86" y="164" width="28" height="36" rx="12" fill="${c.skin}"/>
    <ellipse cx="100" cy="112" rx="44" ry="54" fill="${c.skin}"/>
    <ellipse cx="57" cy="116" rx="7" ry="11" fill="${c.skin}"/><ellipse cx="143" cy="116" rx="7" ry="11" fill="${c.skin}"/>
    ${hairTop}
    ${c.beard ? `<path d="M60 120 C62 160 80 170 100 170 C120 170 138 160 140 120 C132 150 118 152 100 152 C82 152 68 150 60 120Z" fill="${c.hair}" opacity=".9"/>` : ''}
    <g class="brows"><path d="M74 94 Q84 88 92 93" stroke="${c.hair}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M108 93 Q116 88 126 94" stroke="${c.hair}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
    <g class="eyes"><ellipse cx="83" cy="110" rx="7" ry="8" fill="#fff"/><ellipse cx="117" cy="110" rx="7" ry="8" fill="#fff"/><circle cx="84" cy="111" r="4.4" fill="#1b1b1f"/><circle cx="118" cy="111" r="4.4" fill="#1b1b1f"/><circle cx="85.5" cy="109" r="1.4" fill="#fff"/><circle cx="119.5" cy="109" r="1.4" fill="#fff"/></g>
    ${c.glasses ? '<g fill="none" stroke="#1b1b1f" stroke-width="3"><circle cx="83" cy="110" r="13"/><circle cx="117" cy="110" r="13"/><path d="M96 110 H104"/></g>' : ''}
    <path d="M100 116 Q96 132 101 134" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="72" cy="132" rx="8" ry="5" fill="#ff7a7a" opacity=".25"/><ellipse cx="128" cy="132" rx="8" ry="5" fill="#ff7a7a" opacity=".25"/>
    <g class="mouth"><path class="m-closed" d="M88 145 Q100 153 112 145" stroke="#8a3a3a" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse class="m-open" cx="100" cy="148" rx="10" ry="7" fill="#6b1f2a"/></g>
  </svg>`;
}

/* ---------- Academy video catalogue (scripts) ---------- */
const SCENE_BG = { A1: ['#0f2a4a', '#1f6f8b'], A2: ['#1b1f4a', '#3a4bb3'], B1: ['#2a1544', '#7b3fa0'], B2: ['#3a1230', '#a33a6b'], C1: ['#2b1a08', '#a06a1c'], C2: ['#10261f', '#2d7a5f'] };
function academyVideos() {
  if (academyVideos._c) return academyVideos._c;
  const v = [];
  for (const u of UNITS) {
    v.push({ id: 'dlg-' + u.id, kind: 'dialogue', level: u.level, title: u.title, en: u.d[0][1], icon: u.icon, who: u.who, unit: u.id,
      steps: [{ t: 'title', text: u.title, sub: u.level + ' · ' + u.who.join(' & ') }]
        .concat(u.d.map(l => ({ t: 'line', who: l[0], en: l[1], ku: l[2] })))
        .concat([{ t: 'tip', ku: u.tip }, { t: 'say', en: pick(u.d.filter(l => l[0] === 1))[1], ku: '' }]) });
  }
  const tutor = 'Ayla';
  const expr = (kind, label, list, map) => list.forEach((x, k) => { const m = map(x); v.push({ id: kind + k, kind, level: m.level, title: m.en, en: m.en, ku: m.ku, icon: m.icon, who: [tutor, m.other || 'Sam'],
    steps: [{ t: 'title', text: label, sub: '' }, { t: 'big', en: m.en, ku: m.ku }].concat(m.ex ? [{ t: 'line', who: 1, en: m.ex, ku: m.exku || '' }, { t: 'line', who: 0, en: m.reply || 'Exactly! Now you try.', ku: m.replyku || 'ڕێک! ئێستا تۆ هەوڵبدە.' }] : []).concat([{ t: 'say', en: m.ex || m.en, ku: m.ku }]) }); });
  expr('idiom', 'Idiom 🎭', IDIOMS, x => ({ en: x[0], ku: x[1], ex: x[2], icon: '🎭', level: 'B2' }));
  expr('phrasal', 'Phrasal Verb 🔗', PHRASAL, x => ({ en: x[0], ku: x[1], ex: x[2], icon: '🔗', level: 'B1' }));
  expr('american', 'Talk like an American 🇺🇸', AMERICAN, x => ({ en: x[0], ku: x[3] + '  (= ' + x[1] + ')', ex: x[2], exku: x[3], icon: '🗽', level: 'B1' }));
  expr('mistake', 'Kurdish mistake 🚫', MISTAKES, x => ({ en: x[2], ku: '❌ ' + x[1] + ' — ' + x[3], icon: '🚫', level: 'A2' }));
  for (const g of GRAMMAR) {
    v.push({ id: 'gram-' + g.id, kind: 'grammar', level: g.level, title: g.title, en: g.ex[0][0], icon: '🧩', who: [tutor, 'Sam'],
      steps: [{ t: 'title', text: g.title, sub: 'Grammar · ' + g.level }].concat(g.body.split('\n').filter(Boolean).map(b => ({ t: 'note', ku: b }))).concat(g.ex.map(e => ({ t: 'line', who: 0, en: e[0], ku: e[1] }))).concat([{ t: 'quiz', q: g.q[0][0], choices: g.q[0][1], answer: g.q[0][1][g.q[0][2]] }]) });
  }
  return (academyVideos._c = v);
}

/* ---------- Academy video player ---------- */
function videoPlayer(host, video, opts = {}) {
  const [c1, c2] = SCENE_BG[video.level] || SCENE_BG.A1;
  let alive = true, paused = false, slow = false, fast = false, cc = 'both', resumeFn = null, step = 0;
  const twoChars = video.kind === 'dialogue';
  host.innerHTML = `<div class="vp" style="--c1:${c1};--c2:${c2}">
    <div class="vp-stage">
      <div class="vp-bg"></div><div class="vp-prop">${video.icon}</div><div class="vp-glow"></div>
      <div class="vp-seg">${video.steps.map(() => '<i><b></b></i>').join('')}</div>
      <div class="vp-head"><span class="vp-badge en">${video.level}</span><span class="vp-title">${esc(video.title)}</span></div>
      <div class="vp-card hide" id="vcard"></div>
      <div class="vp-chars ${twoChars ? 'two' : 'one'}">
        <div class="vp-ch" data-w="0">${charSVG(video.who[0])}<div class="vp-name en">${esc(video.who[0] === 'Ayla' ? 'Teacher Ayla' : video.who[0])}</div></div>
        ${twoChars ? `<div class="vp-ch" data-w="1">${charSVG(video.who[1])}<div class="vp-name en">${esc(video.who[1])}</div></div>` : ''}
      </div>
      <div class="vp-bubble hide" id="vbub"></div>
      <div class="vp-tapzone" id="vtap"></div>
      <div class="vp-pause hide" id="vpz">${ic('play', 46)}</div>
    </div>
    <div class="vp-subs" id="vsub"><div class="vp-en en" id="ven"></div><div class="vp-ku" id="vku"></div></div>
    <div class="vp-ctrl">
      <button class="vp-b" id="vrep" title="replay">${ic('rewind', 20)}</button>
      <button class="vp-b" id="vslow">${ic('turtle', 20)}</button>
      <button class="vp-b" id="vfast">${ic('zap', 20)}</button>
      <button class="vp-b" id="vcc">${ic('captions', 20)}</button>
      <button class="vp-b" id="vsave">${ic('bookmark', 20)}</button>
      ${opts.inFeed ? `<button class="vp-b gold" id="vfull">${ic('circle-play', 20)}<span>وانەکە</span></button>` : `<button class="vp-b gold" id="vnext">${ic('skip-forward', 20)}</button>`}
    </div>
  </div>`;
  const $h = s => host.querySelector(s);
  const segs = host.querySelectorAll('.vp-seg b');
  const gate = () => paused ? new Promise(r => (resumeFn = r)) : Promise.resolve();
  const setSeg = (k, p) => { segs.forEach((b, i) => b.style.width = (i < k ? 100 : i === k ? p : 0) + '%'); };
  const talk = (w, on) => host.querySelectorAll('.vp-ch').forEach(ch => { const me = +ch.dataset.w === w; ch.classList.toggle('talk', on && me); ch.classList.toggle('dim', on && !me && twoChars); });
  function subs(en, ku) {
    $h('#ven').innerHTML = en ? en.split(' ').map((w, j) => `<span class="kw tapw" data-w="${esc(w)}" data-j="${j}">${esc(w)}</span>`).join(' ') : '';
    $h('#vku').textContent = ku || '';
    $h('#ven').classList.toggle('hide', cc === 'ku' || cc === 'none'); $h('#vku').classList.toggle('hide', cc === 'en' || cc === 'none');
  }
  async function sayKaraoke(en, w, pitch, voiceOf) {
    const ws = host.querySelectorAll('#ven .kw'); let j = 0; const per = slow ? 540 : 340;
    talk(w, true);
    const t = setInterval(() => { ws.forEach(x => x.classList.remove('lit')); if (ws[j]) ws[j].classList.add('lit'); j++; }, per);
    if (fast && typeof connected === 'function') { const cn = connected(en); if (cn.kinds.length) { const ve = host.querySelector('#ven'); if (ve) ve.insertAdjacentHTML('beforeend', `<div class="cs-live en">🐇 ${esc(cn.plain)}</div>`); } await speak(cn.plain, { rate: 1.25, gender: voiceFor(video.who, voiceOf != null ? voiceOf : w) }); }
    else await speak(en, { slow, gender: voiceFor(video.who, voiceOf != null ? voiceOf : w) });
    clearInterval(t); ws.forEach(x => x.classList.remove('lit')); talk(w, false);
  }
  function card(html) { const c = $h('#vcard'); c.innerHTML = html; c.classList.remove('hide'); c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  function hideCard() { $h('#vcard').classList.add('hide'); }
  function bubble(w, en) { const b = $h('#vbub'); b.className = 'vp-bubble ' + (twoChars ? (w ? 'r' : 'l') : 'c'); b.innerHTML = `<span class="en">${esc(en)}</span>`; }
  async function run(k) {
    for (step = k; step < video.steps.length && alive; step++) {
      await gate(); if (!alive) return;
      setSeg(step, 50);
      const s = video.steps[step];
      if (s.t === 'title') { card(`<div class="vc-kicker">${esc(s.sub || '')}</div><div class="vc-title">${esc(s.text)}</div>`); subs('', ''); await sleep(1700); hideCard(); }
      else if (s.t === 'line') { hideCard(); bubble(s.who, s.en); subs(s.en, s.ku); await sayKaraoke(s.en, twoChars ? s.who : 0, 1, s.who); await sleep(350); }
      else if (s.t === 'big') { $h('#vbub').className = 'vp-bubble hide'; card(`<div class="vc-big en">${esc(s.en)}</div><div class="vc-ku">${esc(s.ku)}</div>`); subs(s.en, s.ku); await sayKaraoke(s.en, 0, 1.1); await sleep(600); await speak(s.en, { slow: true, gender: 'f' }); await sleep(500); }
      else if (s.t === 'note') { $h('#vbub').className = 'vp-bubble hide'; card(`<div class="vc-note">${esc(s.ku)}</div>`); subs('', ''); talk(0, true); await sleep(Math.min(5200, 1400 + s.ku.length * 45)); talk(0, false); }
      else if (s.t === 'tip') { $h('#vbub').className = 'vp-bubble hide'; card(`<div class="vc-kicker">${ic('lightbulb', 16)} ئامۆژگاری مامۆستا</div><div class="vc-note">${esc(s.ku)}</div>`); subs('', ''); await sleep(Math.min(6500, 1800 + s.ku.length * 40)); hideCard(); }
      else if (s.t === 'say') {
        if (opts.inFeed) { setSeg(step, 100); break; }
        $h('#vbub').className = 'vp-bubble hide';
        card(`<div class="vc-kicker">${ic('mic', 16)} نۆرەی تۆیە! بیڵێ</div><div class="vc-big en" style="font-size:22px">${esc(s.en)}</div>${s.ku ? `<div class="vc-ku">${esc(s.ku)}</div>` : ''}<button class="mic" id="vmic" style="width:78px;height:78px;margin:12px auto 4px">${ic('mic', 34)}</button><div class="heard" id="vhd"></div><button class="vp-skip" id="vskip">تێپەڕاندن</button>`);
        subs(s.en, s.ku); await speak(s.en);
        await new Promise(done => {
          $h('#vskip').onclick = done;
          $h('#vmic').onclick = async () => {
            const m = $h('#vmic'); m.classList.add('on');
            const r = await listen(t => { const h = $h('#vhd'); if (h) h.textContent = t; });
            if (!alive) return done(); m.classList.remove('on');
            if (!r.ok) { $h('#vhd').innerHTML = '<span class="small">' + speechErrText(r.err) + '</span>'; return; }
            const b = bestSim(s.en, r.alts), pct = Math.round(b.score * 100);
            S.stats.speaks++; questProgress('speak'); if (pct >= 90) S.stats.goodSpeaks++;
            $h('#vhd').innerHTML = markWords(s.en, b.text) + ` <b style="color:${pct >= 70 ? 'var(--ok)' : 'var(--bad)'}">${pct}%</b>`;
            sfx(pct >= 70 ? 'ok' : 'bad'); if (pct >= 70) { addXP(3); setTimeout(done, 1100); }
          };
        });
        hideCard();
      }
      else if (s.t === 'quiz') {
        if (opts.inFeed) { setSeg(step, 100); break; }
        card(`<div class="vc-kicker">${ic('circle-help', 16)} پرسیار</div><div class="vc-big en" style="font-size:21px">${esc(s.q)}</div><div class="vc-opts">${s.choices.map(c => `<button class="en">${esc(c)}</button>`).join('')}</div>`);
        await new Promise(done => host.querySelectorAll('.vc-opts button').forEach(b => b.onclick = () => { const ok = b.textContent === s.answer; b.classList.add(ok ? 'right' : 'wrong'); sfx(ok ? 'ok' : 'bad'); if (ok) addXP(2); host.querySelectorAll('.vc-opts button').forEach(x => { if (x.textContent === s.answer) x.classList.add('right'); }); setTimeout(done, 1200); }));
        hideCard();
      }
      setSeg(step + 1, 0);
    }
    if (!alive) return;
    setSeg(video.steps.length, 0);
    if (!opts.inFeed) {
      S.videosWatched = S.videosWatched || {}; if (!S.videosWatched[video.id]) { S.videosWatched[video.id] = 1; addXP(5); }
      if (video.unit) markStep(video.unit, 'dlg');
      save();
      card(`<div class="vc-kicker">${ic('check', 16)} تەواو بوو · +5 XP</div><div class="vc-title" style="font-size:22px">${esc(video.title)}</div><div class="row" style="justify-content:center;gap:10px;margin-top:14px"><button class="btn sm ghost" id="vagain">${ic('refresh-cw', 18)} دووبارە</button><button class="btn sm" id="vnx">${ic('skip-forward', 18)} داهاتوو</button></div>`);
      $h('#vagain').onclick = () => { hideCard(); run(0); };
      $h('#vnx').onclick = () => opts.onNext && opts.onNext();
    } else { await sleep(1200); if (alive && opts.onEnd) opts.onEnd(); }
  }
  $h('#vtap').onclick = () => { paused = !paused; $h('#vpz').classList.toggle('hide', !paused); if (paused) stopSpeak(); else if (resumeFn) { const r = resumeFn; resumeFn = null; r(); } };
  $h('#vrep').onclick = () => { stopSpeak(); const k = Math.max(0, step - 1); alive = false; setTimeout(() => { alive = true; paused = false; $h('#vpz').classList.add('hide'); run(k); }, 120); };
  $h('#vfast').onclick = () => { fast = !fast; slow = false; $h('#vslow').classList.remove('on'); $h('#vfast').classList.toggle('on', fast); toast(fast ? '🐇 خێرایی خاوەن زمان: دەنگە لکاوەکان (gonna, wanna...)' : 'خێرایی ئاسایی'); };
  $h('#vslow').onclick = () => { slow = !slow; $h('#vslow').classList.toggle('on', slow); toast(slow ? '🐢 خێرایی هێواش' : 'خێرایی ئاسایی'); };
  $h('#vcc').onclick = () => { cc = { both: 'en', en: 'ku', ku: 'none', none: 'both' }[cc]; toast({ both: 'ژێرنووس: هەردووک', en: 'ژێرنووس: ئینگلیزی', ku: 'ژێرنووس: کوردی', none: 'بێ ژێرنووس — ئاستی سەخت!' }[cc]); $h('#ven').classList.toggle('hide', cc === 'ku' || cc === 'none'); $h('#vku').classList.toggle('hide', cc === 'en' || cc === 'none'); };
  $h('#vsave').onclick = () => saveWord(video.en, video.ku || '');
  if ($h('#vfull')) $h('#vfull').onclick = () => { alive = false; stopSpeak(); go('vplay', { id: video.id }); };
  if ($h('#vnext')) $h('#vnext').onclick = () => opts.onNext && opts.onNext();
  const ctl = {
    start() { alive = true; run(0); },
    stop() { alive = false; paused = false; stopSpeak(); if (resumeFn) { const r = resumeFn; resumeFn = null; r(); } }
  };
  if (!opts.manual) ctl.start();
  return ctl;
}

/* full-screen academy video */
route('vplay', (scr, p) => {
  scr.className = 'full';
  const list = academyVideos(); let idx = list.findIndex(v => v.id === p.id); if (idx < 0) idx = 0;
  scr.innerHTML = `<div class="vp-wrap"><button class="vp-close" id="vx">${ic('x', 22)}</button><div id="vhost" style="height:100%"></div></div>`;
  $('#vx').onclick = back;
  let ctl = null;
  const play = () => { ctl && ctl.stop(); ctl = videoPlayer($('#vhost'), list[idx], { onNext: () => { if (p.onDone) { const f = p.onDone; p.onDone = null; ctl && ctl.stop(); f(); return; } idx = (idx + 1) % list.length; play(); } }); };
  play();
  return () => ctl && ctl.stop();
});

/* ---------- VIDEO TAB: TikTok-style feed ---------- */
route('videos', (scr, p) => {
  scr.className = 'full';
  let tab = p.tab || 'foryou', alive = true;
  scr.innerHTML = `<div class="vf-top"><div class="vf-tabs">
      <button data-t="foryou">بۆ تۆ</button><button data-t="teachers">مامۆستاکان</button><button data-t="academy">ئەکادیمیا</button>${tab === 'search' ? '<button data-t="search">گەڕان</button>' : ''}<button data-t="library">${ic('layers', 16)} کتێبخانە</button></div></div>
    <div id="vfeed" class="vfeed"></div>`;
  const feed = $('#vfeed');
  let io = null, active = null, players = new Map(), items = [], n = 0, ytItems = [], acItems = [];
  const setTab = t => { tab = t; $$('.vf-tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); build(); };
  $$('.vf-tabs button').forEach(b => b.onclick = () => setTab(b.dataset.t));

  function teardown() { if (io) io.disconnect(); for (const [, pl] of players) { try { pl.stop ? pl.stop() : pl.destroy(); } catch (e) {} } players.clear(); active = null; stopSpeak(); feed.innerHTML = ''; feed.className = 'vfeed'; n = 0; items = []; }
  async function build() {
    teardown(); feed.scrollTop = 0;
    if (tab === 'library') return library();
    feed.innerHTML = '<div class="vf-loading"><div class="spinner"></div><div class="muted small">ڤیدیۆکان ئامادە دەکرێن...</div></div>';
    acItems = shuffle(academyVideos().filter(v => levelIndex(v.level) <= levelIndex(S.level) + 2));
    if (tab === 'search') { ytItems = (p.items || []).slice(); if (!ytItems.length) ytItems = await moreTeacherVideos(p.q); }
    else if (tab !== 'academy') { ytItems = (await loadTeacherVideos()).slice(); if (online()) moreTeacherVideos().then(x => { if (alive && x.length) ytItems.splice(Math.min(ytItems.length, 8), 0, ...x); }); }
    if (!alive) return;
    feed.innerHTML = '';
    if ((tab === 'teachers' || tab === 'search') && !ytItems.length) {
      feed.innerHTML = `<div class="vf-empty">${ic('globe', 54)}<h3>ئینتەرنێت پێویستە</h3><div class="muted">ڤیدیۆی مامۆستاکان لە یوتیوبەوە دێن. لە ئێستادا ڤیدیۆکانی ئەکادیمیا ببینە کە بەبێ ئینتەرنێت کار دەکەن.</div><button class="btn" id="goac" style="margin-top:18px">${ic('sparkles', 20)} ڤیدیۆکانی ئەکادیمیا</button></div>`;
      $('#goac').onclick = () => setTab('academy'); return;
    }
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .7) activate(e.target); }), { root: feed, threshold: [.7] });
    more(6);
  }
  let yi = 0, fetching = false, noMore = false;
  async function grow() {
    if (fetching || noMore || !online()) return; fetching = true;
    const extra = await moreTeacherVideos(p.q);
    fetching = false;
    if (!alive) return;
    const seen = new Set(ytItems.map(x => x.vid));
    const fresh = extra.filter(x => !seen.has(x.vid));
    if (fresh.length) ytItems.push(...fresh); else if (p.q) noMore = true;
  }
  function nextItem() {
    if (tab === 'academy') return { ac: acItems[n % acItems.length] };
    if (ytItems.length - yi < 6) grow();
    if (tab === 'teachers' || tab === 'search') {
      if (yi < ytItems.length) return { yt: ytItems[yi++] };
      return ytItems.length ? { yt: ytItems[(yi++) % ytItems.length] } : null;
    }
    // for you: real teacher videos mixed with academy videos
    if (ytItems.length && n % 3 !== 2) return { yt: ytItems[(yi++) % ytItems.length] };
    return { ac: acItems[n % acItems.length] };
  }
  function more(k) {
    for (let i = 0; i < k; i++) {
      const it = nextItem(); if (!it) break; it.n = n; items[n] = it;
      const el = document.createElement('div'); el.className = 'vcard'; el.dataset.n = n;
      if (it.yt) {
        const v = it.yt;
        el.innerHTML = `<div class="yt-bg" style="background-image:url('${esc(v.thumb)}')"></div><div class="yt-frame ${v.short ? 'short' : 'wide'}"><div class="yt-slot" id="yt-${n}"></div><img class="yt-thumb" src="${esc(v.thumb)}" alt=""><div class="yt-tap"></div></div>
          <div class="vc-info"><div class="vc-ch">${v.flag} <b class="en">${esc(v.ch)}</b> <span class="vp-badge en">${esc(v.lvl)}</span>${v.short ? '<span class="vp-badge en" style="background:#ff2d55">Shorts</span>' : ''}</div>
            <div class="vc-t en">${esc(v.title)}</div><div class="vc-tr small" data-tr></div>
            <div class="row" style="gap:8px;margin-top:8px"><button class="chip-b" data-a="tr">${ic('languages', 16)} وەرگێڕان</button>${v.views ? `<span class="small" style="opacity:.75">${ic('eye', 14)} ${fmtViews(v.views)}</span>` : ''}</div></div>
          <div class="vside"><button data-a="like">${ic('heart', 26)}</button><button data-a="save">${ic('bookmark', 26)}</button><button data-a="share">${ic('share-2', 26)}</button><button data-a="yt">${ic('circle-play', 26)}</button></div>
          <div class="yt-prog"><i></i></div>`;
      } else {
        el.innerHTML = `<div class="vc-host"></div><div class="vside"><button data-a="like">${ic('heart', 26)}</button><button data-a="savev">${ic('bookmark', 26)}</button><button data-a="sharev">${ic('share-2', 26)}</button></div>`;
      }
      bindSide(it, el);
      feed.appendChild(el); io.observe(el); n++;
    }
  }
  function bindSide(it, el) {
    el.querySelectorAll('.vside button, .chip-b').forEach(b => b.onclick = async e => {
      e.stopPropagation(); const a = b.dataset.a;
      if (a === 'like') { b.classList.toggle('liked'); b.animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], 300); }
      if (a === 'save') { S.savedVideos = S.savedVideos || []; if (!S.savedVideos.find(x => x.vid === it.yt.vid)) S.savedVideos.unshift(it.yt); save(); toast('ڤیدیۆکە پاشەکەوت کرا'); b.classList.add('liked'); }
      if (a === 'share') { const t = it.yt.title + '\nhttps://youtu.be/' + it.yt.vid + '\n\n📲 ئەکادیمیای ئینگلیزی'; A ? A.shareText(t) : toast(t); }
      if (a === 'yt') { const u = 'https://www.youtube.com/watch?v=' + it.yt.vid; A ? A.openUrl(u) : window.open(u); }
      if (a === 'tr') { const out = el.querySelector('[data-tr]'); out.textContent = '...'; const t = await translate(it.yt.title); out.textContent = t || 'وەرگێڕان سەرکەوتوو نەبوو'; }
      if (a === 'savev') saveWord(it.ac.en, it.ac.ku || '');
      if (a === 'sharev') { const t = it.ac.title + '\n' + it.ac.en + '\n\n📲 ئەکادیمیای ئینگلیزی'; A ? A.shareText(t) : toast(t); }
    });
  }
  async function activate(el) {
    const k = +el.dataset.n; const it = items[k]; if (!it || active === k) return;
    // stop the previous card
    if (active != null && players.has(active)) { const pl = players.get(active); try { if (pl.stop) pl.stop(); else { pl.destroy(); } } catch (e) {} players.delete(active); const old = feed.querySelector(`[data-n="${active}"] .yt-thumb`); if (old) old.style.opacity = 1; }
    active = k; stopSpeak();
    S.stats.reels++; questProgress('reels'); save();
    if (k >= n - 3) { more(4); }
    if (it.ac) {
      const host = el.querySelector('.vc-host');
      const pl = videoPlayer(host, it.ac, { inFeed: true, onEnd: () => { const nx = feed.querySelector(`[data-n="${k + 1}"]`); if (nx && active === k) nx.scrollIntoView({ behavior: 'smooth' }); } });
      players.set(k, pl);
    } else {
      const ok = await loadYTApi(); if (!alive || active !== k) return;
      if (!ok) { el.querySelector('.vc-tr').textContent = 'پەخشکەری یوتیوب بار نەبوو — ئینتەرنێتەکەت بپشکنە'; return; }
      const slot = el.querySelector('.yt-slot'); if (!slot) return;
      const pl = new YT.Player(slot.id, { videoId: it.yt.vid, width: '100%', height: '100%',
        playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, controls: 0, loop: 1, playlist: it.yt.vid, cc_load_policy: 1, cc_lang_pref: 'en', hl: 'en', origin: location.origin },
        events: {
          onReady: e => { try { e.target.playVideo(); } catch (x) {} },
          onStateChange: e => { if (e.data === 1) { const t = el.querySelector('.yt-thumb'); if (t) t.style.opacity = 0; } },
          onError: () => { el.querySelector('[data-tr]').textContent = 'ئەم ڤیدیۆیە لێرە پەخش ناکرێت — دەچینە ڤیدیۆی داهاتوو'; setTimeout(() => { const nx = feed.querySelector(`[data-n="${k + 1}"]`); if (nx && active === k) nx.scrollIntoView({ behavior: 'smooth' }); }, 1500); }
        } });
      players.set(k, pl);
      const tap = el.querySelector('.yt-tap');
      tap.onclick = () => { try { const st = pl.getPlayerState(); st === 1 ? pl.pauseVideo() : pl.playVideo(); } catch (e) {} };
      const prog = el.querySelector('.yt-prog i');
      const ti = setInterval(() => { if (!players.has(k)) return clearInterval(ti); try { prog.style.width = (100 * pl.getCurrentTime() / Math.max(1, pl.getDuration())) + '%'; } catch (e) {} }, 500);
    }
  }
  function library() {
    const all = academyVideos();
    const groups = [['dialogue', 'دیالۆگەکان', 'message-circle'], ['grammar', 'وانەی ڕێزمان', 'puzzle'], ['idiom', 'Idioms', 'drama'], ['phrasal', 'Phrasal Verbs', 'link'], ['american', 'ئینگلیزی ئەمریکی', 'star'], ['mistake', 'هەڵەی کوردانە', 'ban']];
    feed.className = 'vfeed lib';
    feed.innerHTML = `<div class="lib-in"><div style="margin:0 18px 12px" class="row"><input id="vsq" class="en" placeholder="Search videos: ielts, idioms, travel..." autocomplete="off"><button class="iconbtn" id="vsb">${ic('search', 20)}</button></div><div id="vsr"></div><div class="lib-hero"><div class="lib-k">${ic('clapperboard', 18)} کتێبخانەی ڤیدیۆ</div><div class="lib-n">${kuNum(all.length)} ڤیدیۆی ئەکادیمیا</div><div class="small" style="opacity:.8">+ ڤیدیۆی نوێی ڕۆژانە لە ${kuNum(CHANNELS.length)} کەناڵی مامۆستای ئینگلیزی</div></div>` +
      groups.map(([k, t, i]) => { const vs = all.filter(v => v.kind === k); return `<div class="lib-row"><div class="lib-rt">${ic(i, 18)} ${t} <span class="muted small">${kuNum(vs.length)}</span></div><div class="lib-scroll">${vs.map(v => `<button class="lib-card" data-v="${v.id}" style="--c1:${SCENE_BG[v.level][0]};--c2:${SCENE_BG[v.level][1]}"><span class="vp-badge en">${v.level}</span>${S.videosWatched && S.videosWatched[v.id] ? `<span class="lib-done">${ic('check', 14)}</span>` : ''}<div class="lib-e">${v.icon}</div><div class="lib-t">${esc(v.title)}</div></button>`).join('')}</div></div>`; }).join('') +
      (S.savedVideos && S.savedVideos.length ? `<div class="lib-row"><div class="lib-rt">${ic('bookmark', 18)} ڤیدیۆ پاشەکەوتکراوەکان</div><div class="lib-scroll">${S.savedVideos.map(v => `<button class="lib-card yt" data-yt="${v.vid}" style="background-image:url('${esc(v.thumb)}')"><div class="lib-t en">${esc(v.title)}</div></button>`).join('')}</div></div>` : '') + '<div style="height:100px"></div></div>';
    feed.querySelectorAll('[data-v]').forEach(b => b.onclick = () => go('vplay', { id: b.dataset.v }));
    const doSearch = async () => {
      const q = $('#vsq').value.trim(); if (!q) return;
      if (!online()) { toast('📡 گەڕانی ڤیدیۆ ئینتەرنێتی پێویستە'); return; }
      $('#vsr').innerHTML = '<div class="spinner"></div>';
      const r = await ivSearch(q + (/english|ielts|toefl/i.test(q) ? '' : ' english'), 1);
      if (!alive) return;
      if (!r.length) { $('#vsr').innerHTML = '<div class="tip" style="margin:0 18px 12px">ئێستا گەڕان کار ناکات، دواتر هەوڵبدەرەوە. ڤیدیۆکانی «مامۆستاکان» هەر کار دەکەن.</div>'; return; }
      $('#vsr').innerHTML = `<div class="lib-row" style="margin-top:0"><div class="lib-rt">${ic('search', 18)} ئەنجامەکان</div><div class="lib-scroll">${r.map((x, k) => `<button class="lib-card yt" data-sr="${k}" style="background-image:url('${esc(x.thumb)}')"><div class="lib-t en">${esc(x.title)}</div></button>`).join('')}</div></div>`;
      $$('[data-sr]', feed).forEach(b => b.onclick = () => go('videos', { tab: 'search', items: r.slice(+b.dataset.sr).concat(r.slice(0, +b.dataset.sr)), q: q + ' english' }));
    };
    $('#vsb').onclick = doSearch; $('#vsq').onchange = doSearch;
    if (online()) archiveFilms(1 + Math.floor(Math.random() * 3)).then(fs => { if (!alive || !fs.length || !$('.lib-in')) return; $('.lib-in').insertAdjacentHTML('beforeend', `<div class="lib-row"><div class="lib-rt">${ic('tv', 18)} فیلم و کارتۆنی کلاسیک <span class="muted small">Internet Archive</span></div><div class="lib-scroll">${fs.map(f => `<button class="lib-card yt" data-ar="${esc(f.id)}" data-at="${esc(f.title)}" style="background-image:url('https://archive.org/services/img/${encodeURIComponent(f.id)}')"><div class="lib-t en">${esc(f.title)} ${f.year ? '· ' + esc(String(f.year)) : ''}</div></button>`).join('')}</div></div>`); $$('[data-ar]', feed).forEach(b => b.onclick = () => go('archplay', { id: b.dataset.ar, title: b.dataset.at })); });
    feed.querySelectorAll('[data-yt]').forEach(b => b.onclick = () => { const u = 'https://www.youtube.com/watch?v=' + b.dataset.yt; A ? A.openUrl(u) : window.open(u); });
  }
  setTab(tab);
  return () => { alive = false; teardown(); };
});
