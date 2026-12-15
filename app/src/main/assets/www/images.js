/* ===================== IMAGES: real photos for words (Openverse + Wikipedia, open licences) ===================== */
let IMG_CACHE = null;
function imgCache() { if (!IMG_CACHE) { try { IMG_CACHE = JSON.parse(localStorage.getItem('ea_img') || '{}'); } catch (e) { IMG_CACHE = {}; } } return IMG_CACHE; }
let imgSaveT = 0;
function imgCacheSave() { clearTimeout(imgSaveT); imgSaveT = setTimeout(() => { try { localStorage.setItem('ea_img', JSON.stringify(IMG_CACHE)); } catch (e) {} }, 500); }
const imgPending = {};
// Only concrete, picturable words get photos — abstract words (name, thanks, from...) keep their emoji, so pictures always match meanings.
const WIKI_TITLE = { tie: 'Necktie', suit: 'Suit (clothing)', watch: 'Watch', orange: 'Orange (fruit)', market: 'Marketplace', spring: 'Spring (season)', eggs: 'Egg as food', grapes: 'Grape', shoes: 'Shoe', boots: 'Boot', socks: 'Sock', gloves: 'Glove', hug: 'Hug', smile: 'Smile', laughing: 'Laughter', tired: 'Fatigue', surprised: 'Surprise (emotion)', dancing: 'Dance', reading: 'Reading', friends: 'Friendship', running: 'Running', swimming: 'Swimming', cycling: 'Cycling', hiking: 'Hiking', skiing: 'Skiing', citadel: 'Erbil Citadel', stairs: 'Stairs', 'living room': 'Living room', bedroom: 'Bedroom', bathroom: 'Bathroom', kitchen: 'Kitchen', bat: 'Bat', bank: 'Bank', park: 'Urban park', bus: 'Bus', train: 'Train', taxi: 'Taxicab', map: 'Map', money: 'Money', office: 'Office', meeting: 'Meeting', guitar: 'Guitar', picture: 'Photograph', waterfall: 'Waterfall', hospital: 'Hospital', medicine: 'Medication', pharmacy: 'Pharmacy (shop)', ticket: 'Ticket (admission)', luggage: 'Baggage', passport: 'Passport', 'police officer': 'Police officer', daf: 'Daf', baklava: 'Baklava', 'ice cream': 'Ice cream', 'coral reef': 'Coral reef', 'zagros mountains': 'Zagros Mountains', lalish: 'Lalish', rawanduz: 'Rawanduz', duhok: 'Duhok', sulaymaniyah: 'Sulaymaniyah', halabja: 'Halabja', amedi: 'Amadiya', 'erbil citadel': 'Erbil Citadel', newroz: 'Nowruz', seal: 'Pinniped', daisy: 'Bellis perennis', pilot: 'Aircraft pilot', kunafa: 'Knafeh', lavender: 'Lavandula', sofa: 'Couch', lamp: 'Light fixture', table: 'Table (furniture)', shelf: 'Shelf (storage)', doctor: 'Physician', baby: 'Infant', grandmother: 'Grandparent', football: 'Association football', keyboard: 'Computer keyboard', printer: 'Printer (computing)', 'kurdish carpet': 'Persian carpet', chicken: 'Chicken as food', bag: 'Bag', cake: 'Cake', 'sea turtle': 'Sea turtle', 'fire engine': 'Fire engine', 'hot air balloon': 'Hot air balloon', 'palm tree': 'Date palm', 'heat wave': 'Heat wave', drum: 'Drum kit', tower: 'Tower', statue: 'Statue', mosaic: 'Mosaic', oud: 'Oud', ship: 'Ship', mushroom: 'Mushroom', rocket: 'Rocket', planet: 'Planet', mars: 'Mars', sun: 'Sun', moon: 'Moon' };
const ABSTRACT = new Set(['hello', 'name', 'friend', 'thanks', 'from', 'nice', 'one', 'two', 'ten', 'hundred', 'minute', 'hour', 'today', 'tomorrow', 'left', 'right', 'near', 'far', 'usually', 'always', 'never', 'sometimes', 'early', 'work', 'weekend', 'cheap', 'expensive', 'size', 'price', 'pay', 'sale', 'yesterday', 'last week', 'went', 'saw', 'ate', 'bought', 'experience', 'salary', 'skills', 'hire', 'happy', 'sad', 'angry', 'worried', 'proud', 'opinion', 'agree', 'pain', 'rest', 'plan', 'future', 'dream', 'goal', 'maybe', 'hope', 'decide', 'addictive', 'privacy', 'update', 'connected', 'limit', 'shortage', 'waste', 'solution', 'argument', 'point', 'however', 'option', 'focus', 'compromise', 'complaint', 'refund', 'apologize', 'fix', 'instead', 'upgrade', 'quarterly', 'growth', 'exceed', 'margin', 'agenda', 'follow up', 'evidence', 'significant', 'outline', 'therefore', 'analyze', 'proposal', 'deal', 'offer', 'commit', 'flexible', 'terms', 'revise', 'apparently', 'decade', 'funding', 'issue', 'policy', 'reliable', 'hang in there', 'rough', 'bring up', 'speak up', 'good call', 'rock the boat', 'bite the bullet', 'the hump', 'sarcasm', 'thrilled', 'grudge', 'lifesaver', 'no way', 'grab', 'swear', 'kidding', 'anticipate', 'nervous', 'engage', 'handle', 'nail it', 'fluent', 'confident', 'twice', 'enjoy', 'join', 'free time', 'available', 'cancel', 'spell', 'as soon as possible', 'deposit', 'utilities', 'move in', 'renovated', 'abroad', 'require', 'strict', 'accepted', 'in shape', 'habit', 'stay up', 'recover', 'quit', 'balance', 'niche', 'potential', 'expand', 'exchange', 'access', 'replace', 'convinced', 'arguably', 'rely on', 'regulation', 'neutral', 'critically', 'ethical', 'announce', 'luck', 'envy', 'half asleep', 'entire', 'ambitious', 'suggest', 'push back', 'as long as', 'worth', 'raise', 'appreciate', 'compensation', 'revenue', 'market rate', 'tight', 'reasonable', 'benefits', 'cozy', 'floor', 'hobby', 'message', 'appointment', 'check-up', 'contact', 'partner', 'startup', 'crisis', 'board', 'tuition', 'degree', 'application', 'diet', 'stress', 'climate', 'energy', 'government', 'environment', 'pollution', 'coworker', 'commute', 'interview', 'manager', 'team', 'resume', 'course', 'traffic', 'contract', 'visa', 'scholarship', 'deadline', 'research', 'infrastructure', 'obstacle', 'campaign', 'landlord', 'rent', 'neighborhood', 'furnished', 'salary', 'receipt', 'gate', 'vacation', 'flight', 'last week', 'family', 'free time', 'clinic', 'fever', 'cough', 'headache', 'device', 'download', 'screen', 'apply', 'announce', 'anecdote', 'boarding', 'envy', 'board', 'budget', 'raise', 'ticket']);
function picturable(w) { w = String(w).toLowerCase().trim(); return !ABSTRACT.has(w) && w.split(' ').length <= 3; }
const BAD_FILE = /icon|logo|flag|symbol|commons-logo|wiktionary|ambox|question_book|edit-clear|padlock|disambig|portal|\.svg|map_of|locator|signature|coat_of_arms|seal_of|stub|wikiquote|wikisource|sound|speaker|audio/i;
// Images used in the word's own Wikipedia article: far more accurate than a free search.
async function wikiImages(word, n = 4) {
  const w = String(word).toLowerCase().trim(); const key = 'w:' + w; const c = imgCache();
  if (c[key]) return c[key];
  if (!online()) return [];
  const title = WIKI_TITLE[w] || w.charAt(0).toUpperCase() + w.slice(1);
  const lead = await httpJSON('https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=360&titles=' + encodeURIComponent(title));
  const out = [];
  const lp = lead && lead.query && lead.query.pages && Object.values(lead.query.pages)[0];
  if (lp && lp.thumbnail) out.push({ u: lp.thumbnail.source, h: lp.thumbnail.height / lp.thumbnail.width, src: 'Wikipedia', page: 'https://en.wikipedia.org/wiki/' + encodeURIComponent(lp.title) });
  if (n > 1 && lp && !lp.missing) {
    const j = await httpJSON('https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&generator=images&gimlimit=40&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=360&titles=' + encodeURIComponent(lp.title));
    if (j && j.query && j.query.pages) {
      for (const pg of Object.values(j.query.pages)) {
        const ii = pg.imageinfo && pg.imageinfo[0]; if (!ii || BAD_FILE.test(pg.title) || !/jpeg|png/.test(ii.mime) || ii.width < 250 || ii.height < 180) continue;
        if (out.some(o => o.u.split('/').pop().replace(/^\d+px-/, '') === ii.thumburl.split('/').pop().replace(/^\d+px-/, ''))) continue;
        out.push({ u: ii.thumburl, h: ii.thumbheight / ii.thumbwidth, src: 'Wikipedia', page: ii.descriptionurl });
        if (out.length >= n) break;
      }
    }
  }
  c[key] = out; imgCacheSave();
  return out;
}
async function wordImage(word) {
  const w = String(word).toLowerCase().trim(); const c = imgCache();
  if (!picturable(w)) return null;
  const ck = 'i2:' + w; if (ck in c) return c[ck];
  if (!online()) return null;
  if (imgPending[w]) return imgPending[w];
  imgPending[w] = (async () => {
    const list = await wikiImages(w, 1);
    const url = list[0] ? list[0].u : null;
    c[ck] = url; imgCacheSave(); delete imgPending[w];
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
       <div class="grid2">${unit.w.map(w => `<button class="piccard" data-w="${esc(w[0])}"><div class="pimg" ${picturable(w[0]) ? `data-img="${esc(w[0])}"` : ''}><span>${w[2]}</span></div><div class="pen en">${esc(w[0])}</div><div class="pku">${esc(w[1])}</div></button>`).join('')}</div>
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
  const pool = allWords().filter(w => picturable(w.en) && !w.en.includes(' ') && levelIndex(unitById(w.u).level) <= levelIndex(lvl) + 1).concat(Object.keys(PIN_KU).map(k => ({ en: k, ku: PIN_KU[k], e: '🖼️', u: UNITS[0].id })));
  const qs = shuffle(p.u ? unitById(p.u).w.map(w => ({ en: w[0], ku: w[1], e: w[2] })).filter(w => picturable(w.en)) : pool).slice(0, 10);
  if (qs.length < 4) qs.push(...shuffle(pool).slice(0, 10 - qs.length));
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
