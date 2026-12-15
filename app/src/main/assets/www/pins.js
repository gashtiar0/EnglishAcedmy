/* ===================== PINS: a Pinterest-style picture board for learning English =====================
   Photo pins come from Wikimedia Commons (open licences, fallback Openverse); design pins are made by the app
   (idioms, mistakes, grammar, slang, quotes) so the board works offline too. */
const PIN_CATS = [
  ['all', 'هەمووی', '✨'], ['food', 'خواردن', '🍔', ['bread', 'apple', 'rice', 'chicken', 'tea', 'coffee', 'cake', 'pizza', 'salad', 'soup', 'cheese', 'orange', 'grapes', 'watermelon', 'honey', 'eggs']],
  ['animals', 'ئاژەڵ', '🐾', ['cat', 'dog', 'horse', 'bird', 'lion', 'elephant', 'eagle', 'rabbit', 'fox', 'bear', 'sheep', 'goat', 'butterfly', 'fish', 'wolf', 'owl']],
  ['nature', 'سروشت', '🏔️', ['mountain', 'river', 'waterfall', 'forest', 'snow', 'desert', 'lake', 'sunset', 'rainbow', 'flower', 'tree', 'cloud', 'beach', 'valley', 'storm', 'spring']],
  ['home', 'ماڵ', '🏠', ['kitchen', 'bedroom', 'sofa', 'window', 'door', 'lamp', 'mirror', 'table', 'chair', 'carpet', 'garden', 'stairs', 'pillow', 'clock', 'shelf', 'balcony']],
  ['city', 'شار و گەشت', '✈️', ['airport', 'street', 'bridge', 'market', 'train', 'bus', 'taxi', 'hotel', 'museum', 'castle', 'citadel', 'traffic', 'park', 'bicycle', 'passport', 'map']],
  ['people', 'کەس و هەست', '🙂', ['smile', 'family', 'friends', 'teacher', 'doctor', 'chef', 'farmer', 'student', 'baby', 'grandmother', 'laughing', 'tired', 'surprised', 'hug', 'dancing', 'reading']],
  ['work', 'کار و تەکنەلۆژیا', '💼', ['office', 'laptop', 'desk', 'smartphone', 'keyboard', 'engineer', 'factory', 'robot', 'camera', 'headphones', 'notebook', 'calendar', 'money', 'printer', 'briefcase', 'microphone']],
  ['clothes', 'جل و بەرگ', '👕', ['shirt', 'jacket', 'shoes', 'dress', 'hat', 'scarf', 'jeans', 'sunglasses', 'watch', 'gloves', 'boots', 'umbrella', 'bag', 'suit', 'tie', 'socks']],
  ['sport', 'وەرزش', '⚽', ['football', 'swimming', 'running', 'basketball', 'tennis', 'cycling', 'hiking', 'boxing', 'yoga', 'skiing', 'chess', 'volleyball', 'gym', 'stadium', 'medal', 'trophy']],
  ['kurdistan', 'کوردستان', '🏔️', ['erbil citadel', 'rawanduz', 'duhok', 'sulaymaniyah', 'halabja', 'zagros mountains', 'lalish', 'amedi', 'newroz', 'daf', 'dolma', 'kurdish carpet']],
  ['space', 'ئاسمان و گەردوون', '🚀', ['moon', 'sun', 'galaxy', 'astronaut', 'rocket', 'planet', 'mars', 'saturn', 'comet', 'telescope', 'satellite', 'eclipse']],
  ['ocean', 'دەریا', '🐋', ['whale', 'dolphin', 'shark', 'coral reef', 'octopus', 'sea turtle', 'jellyfish', 'starfish', 'seal', 'penguin', 'lighthouse', 'island']],
  ['vehicles', 'ئامرازی گواستنەوە', '🚗', ['car', 'truck', 'motorcycle', 'airplane', 'ship', 'helicopter', 'tram', 'tractor', 'ambulance', 'fire engine', 'sailboat', 'hot air balloon']],
  ['buildings', 'بیناسازی', '🕌', ['mosque', 'church', 'skyscraper', 'tower', 'palace', 'pyramid', 'lighthouse', 'windmill', 'library', 'stadium', 'hospital', 'school']],
  ['art', 'هونەر', '🎨', ['painting', 'sculpture', 'pottery', 'calligraphy', 'mosaic', 'origami', 'drawing', 'photograph', 'theatre', 'ballet', 'statue', 'museum']],
  ['music', 'مۆسیقا', '🎵', ['piano', 'violin', 'drum', 'flute', 'saxophone', 'harp', 'trumpet', 'accordion', 'oud', 'guitar', 'orchestra', 'concert']],
  ['flowers', 'گوڵ و ڕووەک', '🌷', ['rose', 'tulip', 'sunflower', 'lily', 'daisy', 'orchid', 'lavender', 'jasmine', 'cactus', 'mushroom', 'oak', 'palm tree']],
  ['desserts', 'شیرینی', '🍰', ['ice cream', 'chocolate', 'baklava', 'cookie', 'pancake', 'doughnut', 'cupcake', 'pie', 'candy', 'waffle', 'pudding', 'kunafa']],
  ['jobs', 'پیشەکان', '👩‍✈️', ['pilot', 'nurse', 'police officer', 'firefighter', 'scientist', 'carpenter', 'mechanic', 'dentist', 'photographer', 'baker', 'tailor', 'astronomer']],
  ['weather', 'کەشوهەوا', '⛈️', ['lightning', 'fog', 'hail', 'tornado', 'snowflake', 'rain', 'drought', 'flood', 'frost', 'heat wave', 'monsoon', 'aurora']],
  ['idioms', 'Idioms', '🎭'], ['grammar', 'ڕێزمان', '🧩'], ['slang', 'ئەمریکی', '🇺🇸'], ['mistakes', 'هەڵەی کوردانە', '🚫'], ['boards', 'تابلۆکانم', '📌']
];
const PIN_KU = { bread: 'نان', apple: 'سێو', rice: 'برنج', chicken: 'مریشک', tea: 'چا', coffee: 'قاوە', cake: 'کێک', pizza: 'پیتزا', salad: 'زەڵاتە', soup: 'شۆربا', cheese: 'پەنیر', orange: 'پرتەقاڵ', grapes: 'تری', watermelon: 'شووتی', honey: 'هەنگوین', eggs: 'هێلکە',
  cat: 'پشیلە', dog: 'سەگ', horse: 'ئەسپ', bird: 'باڵندە', lion: 'شێر', elephant: 'فیل', eagle: 'هەڵۆ', rabbit: 'کەروێشک', fox: 'ڕێوی', bear: 'ورچ', sheep: 'مەڕ', goat: 'بزن', butterfly: 'پەپوولە', fish: 'ماسی', wolf: 'گورگ', owl: 'کوندەپەپوو',
  mountain: 'چیا', river: 'ڕووبار', waterfall: 'تاڤگە', forest: 'دارستان', snow: 'بەفر', desert: 'بیابان', lake: 'دەریاچە', sunset: 'خۆرئاوابوون', rainbow: 'پەلکەزێڕینە', flower: 'گوڵ', tree: 'درەخت', cloud: 'هەور', beach: 'کەناری دەریا', valley: 'دۆڵ', storm: 'گەردەلوول', spring: 'بەهار',
  kitchen: 'چێشتخانە', bedroom: 'ژووری نووستن', sofa: 'قەنەفە', window: 'پەنجەرە', door: 'دەرگا', lamp: 'گڵۆپ', mirror: 'ئاوێنە', table: 'مێز', chair: 'کورسی', carpet: 'ڕایەخ', garden: 'باخچە', stairs: 'پەیژە', pillow: 'سەرین', clock: 'کاتژمێر', shelf: 'ڕەف', balcony: 'باڵکۆن',
  airport: 'فڕۆکەخانە', street: 'شەقام', bridge: 'پرد', market: 'بازاڕ', train: 'شەمەندەفەر', bus: 'پاس', taxi: 'تاکسی', hotel: 'ئوتێل', museum: 'مۆزەخانە', castle: 'قەڵا', citadel: 'قەڵا', traffic: 'هاتوچۆ', park: 'پارک', bicycle: 'پاسکیل', passport: 'پاسپۆرت', map: 'نەخشە',
  smile: 'زەردەخەنە', family: 'خێزان', friends: 'هاوڕێیان', teacher: 'مامۆستا', doctor: 'دکتۆر', chef: 'چێشتلێنەر', farmer: 'جووتیار', student: 'قوتابی', baby: 'منداڵی ساوا', grandmother: 'داپیرە', laughing: 'پێکەنین', tired: 'ماندوو', surprised: 'سەرسام', hug: 'باوەش', dancing: 'هەڵپەڕکێ', reading: 'خوێندنەوە',
  office: 'نووسینگە', laptop: 'لاپتۆپ', meeting: 'کۆبوونەوە', smartphone: 'مۆبایلی زیرەک', keyboard: 'کیبۆرد', engineer: 'ئەندازیار', factory: 'کارگە', robot: 'ڕۆبۆت', camera: 'کامێرا', headphones: 'هێدفۆن', notebook: 'دەفتەر', calendar: 'ڕۆژژمێر', money: 'پارە', contract: 'گرێبەست', presentation: 'پێشکەشکردن', interview: 'چاوپێکەوتن',
  shirt: 'کراس', jacket: 'چاکەت', shoes: 'پێڵاو', dress: 'کراسی ئافرەتان', hat: 'کڵاو', scarf: 'شاڵ', jeans: 'جینز', sunglasses: 'چاویلکەی خۆر', watch: 'سەعاتی دەست', gloves: 'دەستکێش', boots: 'پۆتین', umbrella: 'چەتر', bag: 'جانتا', suit: 'قاتی جل', tie: 'بۆینباخ', socks: 'گۆرەوی',
  desk: 'مێزی کار', printer: 'چاپکەر', briefcase: 'جانتای کار', microphone: 'مایکرۆفۆن',
  'erbil citadel': 'قەڵای هەولێر', rawanduz: 'ڕەواندز', duhok: 'دهۆک', sulaymaniyah: 'سلێمانی', halabja: 'هەڵەبجە', 'zagros mountains': 'چیاکانی زاگرۆس', lalish: 'لالش', amedi: 'ئامێدی', newroz: 'نەورۆز', daf: 'دەف', dolma: 'دۆڵمە', 'kurdish carpet': 'بەڕەی کوردی',
  moon: 'مانگ', sun: 'خۆر', galaxy: 'گەلەستێرە', astronaut: 'ئاسمانەوان', rocket: 'مووشەک', planet: 'هەسارە', mars: 'مەریخ', saturn: 'زوحەل', comet: 'کلکدارە', telescope: 'تەلیسکۆپ', satellite: 'مانگی دەستکرد', eclipse: 'گیران',
  whale: 'نەهەنگ', dolphin: 'دۆلفین', shark: 'قرش', 'coral reef': 'بەرداوی مەرجان', octopus: 'هەشتپێ', 'sea turtle': 'کیسەڵی دەریایی', jellyfish: 'چەترە دەریایی', starfish: 'ئەستێرەی دەریا', seal: 'فۆک', penguin: 'پەنگوین', lighthouse: 'فەنەر', island: 'دوورگە',
  car: 'ئۆتۆمبێل', truck: 'بارهەڵگر', motorcycle: 'ماتۆڕ', airplane: 'فڕۆکە', ship: 'کەشتی', helicopter: 'هەلیکۆپتەر', tram: 'ترام', tractor: 'تراکتۆر', ambulance: 'ئەمبولانس', 'fire engine': 'ئۆتۆمبێلی ئاگرکوژێنەوە', sailboat: 'بەلەمی چارۆکەدار', 'hot air balloon': 'باڵۆنی هەوای گەرم',
  mosque: 'مزگەوت', church: 'کڵێسا', skyscraper: 'باڵەخانەی ئاسمانبڕ', tower: 'تاوەر', palace: 'کۆشک', pyramid: 'هەرەم', windmill: 'ئاشی با', library: 'کتێبخانە', school: 'قوتابخانە', hospital: 'نەخۆشخانە',
  painting: 'تابلۆ', sculpture: 'پەیکەرتاشی', pottery: 'گۆزەگەری', calligraphy: 'خۆشنووسی', mosaic: 'مۆزاییک', origami: 'ئۆریگامی', drawing: 'وێنەکێشان', photograph: 'وێنە', theatre: 'شانۆ', ballet: 'باڵێ', statue: 'پەیکەر',
  piano: 'پیانۆ', violin: 'کەمانچە', drum: 'دەهۆڵ', flute: 'شمشاڵ', saxophone: 'ساکسۆفۆن', harp: 'چەنگ', trumpet: 'کەڕەنا', accordion: 'ئەکۆردیۆن', oud: 'عود', guitar: 'گیتار', orchestra: 'ئۆرکێسترا', concert: 'کۆنسێرت',
  rose: 'گوڵەباخ', tulip: 'لالە', sunflower: 'گوڵەبەڕۆژە', lily: 'سۆسەن', daisy: 'گوڵەبەیبوون', orchid: 'ئۆرکید', lavender: 'لاڤێندەر', jasmine: 'یاسەمەن', cactus: 'کاکتوس', mushroom: 'قارچک', oak: 'دار بەڕوو', 'palm tree': 'دار خورما',
  'ice cream': 'بەستەنی', chocolate: 'چۆکلێت', baklava: 'بەقلاوە', cookie: 'بسکیت', pancake: 'پانکێک', doughnut: 'دۆنات', cupcake: 'کەپکێک', pie: 'پای', candy: 'شیرینی', waffle: 'وافڵ', pudding: 'پودینگ', kunafa: 'کونافە',
  pilot: 'فڕۆکەوان', nurse: 'پەرستار', 'police officer': 'پۆلیس', firefighter: 'ئاگرکوژێنەرەوە', scientist: 'زانا', carpenter: 'دارتاش', mechanic: 'میکانیک', dentist: 'دکتۆری ددان', photographer: 'وێنەگر', baker: 'نانەوا', tailor: 'بەرگدروو', astronomer: 'ئەستێرەناس',
  lightning: 'برووسکە', fog: 'تەم', hail: 'تەرزە', tornado: 'گەردەلوول', snowflake: 'دەنکە بەفر', rain: 'باران', drought: 'وشکەساڵی', flood: 'لافاو', frost: 'زوقم', 'heat wave': 'شەپۆلی گەرما', monsoon: 'مۆنسوون', aurora: 'ڕووناکی جەمسەری',
  football: 'تۆپی پێ', swimming: 'مەلەکردن', running: 'ڕاکردن', basketball: 'تۆپی سەبەتە', tennis: 'تێنس', cycling: 'پاسکیلسواری', hiking: 'شاخەوانی', boxing: 'بۆکسێن', yoga: 'یۆگا', skiing: 'خلیسکێنەی سەر بەفر', chess: 'شەترەنج', volleyball: 'تۆپی بالە', gym: 'هۆڵی وەرزش', stadium: 'یاریگا', medal: 'مەدالیا', trophy: 'جام' };
const PIN_GRADS = [['#1B1446', '#4C3FD6'], ['#7F1D1D', '#E11D48'], ['#78350F', '#D97706'], ['#064E3B', '#10B981'], ['#0C4A6E', '#0EA5E9'], ['#4A044E', '#C026D3'], ['#111827', '#D4AF37'], ['#1E3A8A', '#7C3AED']];

// example sentence for a word, taken from the course content when possible
function exampleFor(word) {
  const w = word.toLowerCase(); const re = new RegExp('\\b' + w.replace(/[^a-z ]/g, '') + '(s|es)?\\b', 'i');
  const s = allSentences().find(x => re.test(x.en)); if (s) return s;
  const st = ASP_BOOKS.find(b => b.p.some(p => re.test(p)));
  if (st) { const sent = st.p.find(p => re.test(p)).split(/(?<=[.!?])\s+/).find(x => re.test(x)); if (sent && sent.length < 140) return { en: sent, ku: '' }; }
  return null;
}
async function commonsImages(q, n = 6) {
  const key = 'c:' + q; const c = imgCache(); if (c[key]) return c[key];
  if (!online()) return [];
  let out = [];
  const j = await httpJSON('https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=' + (n + 6) + '&gsrsearch=' + encodeURIComponent(q + ' filetype:bitmap') + '&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=420');
  if (j && j.query && j.query.pages) out = Object.values(j.query.pages).filter(p => p.imageinfo && /jpeg|png|webp/.test(p.imageinfo[0].mime) && p.imageinfo[0].thumbheight).sort((a, b) => a.index - b.index).slice(0, n).map(p => ({ u: p.imageinfo[0].thumburl, h: p.imageinfo[0].thumbheight / p.imageinfo[0].thumbwidth, src: 'Wikimedia Commons', page: p.imageinfo[0].descriptionurl }));
  if (!out.length) { const o = await httpJSON('https://api.openverse.org/v1/images/?q=' + encodeURIComponent(q) + '&page_size=' + n + '&mature=false'); if (o && o.results) out = o.results.map(r => ({ u: r.thumbnail, h: r.height && r.width ? r.height / r.width : 1, src: (r.source || 'Openverse') + (r.license ? ' · CC ' + r.license.toUpperCase() : ''), page: r.foreign_landing_url })); }
  if (out.length) { c[key] = out; imgCacheSave(); }
  return out;
}
function designPin(kind) {
  const g = pick(PIN_GRADS);
  switch (kind) {
    case 'idioms': { const x = pick(IDIOMS); return { kind, en: x[0], ku: x[1], ex: x[2], tag: 'Idiom', emoji: '🎭', g }; }
    case 'slang': { const x = pick(AMERICAN); return { kind, en: x[0], ku: x[3], ex: x[2], note: '= ' + x[1], tag: 'American English', emoji: '🗽', g }; }
    case 'mistakes': { const x = pick(MISTAKES); return { kind, en: x[2], wrong: x[1], ku: x[3], tag: 'Kurdish mistake', emoji: '🚫', g: ['#450A0A', '#B91C1C'] }; }
    case 'grammar': { const x = pick(GRAMMAR); const e = pick(x.ex); return { kind, en: e[0], ku: e[1], title: x.title, tag: 'Grammar', emoji: x.icon, g }; }
    case 'phrasal': { const x = pick(PHRASAL); return { kind, en: x[0], ku: x[1], ex: x[2], tag: 'Phrasal verb', emoji: '🔗', g }; }
    case 'quote': { const x = pick(QUOTES); return { kind, en: x[0], ku: x[1], tag: 'Quote', emoji: '💡', g: ['#111827', '#D4AF37'] }; }
    default: { const w = pick(allWords()); return { kind: 'word', en: w.en, ku: w.ku, tag: 'Word', emoji: w.e, g }; }
  }
}
function pinHTML(pin, k) {
  if (pin.u) return `<button class="pin" data-k="${k}"><div class="pimgw" style="padding-top:${Math.min(160, Math.max(70, pin.h * 100))}%"><img loading="lazy" decoding="async" src="${esc(pin.u)}" alt="" onload="this.classList.add('ok')" onerror="this.closest('.pin').remove()"></div><div class="pcap"><b class="en">${esc(pin.en)}</b><span>${esc(pin.ku)}</span></div></button>`;
  const tall = pin.ex ? 'tall' : '';
  return `<button class="pin design ${tall}" data-k="${k}" style="--g1:${pin.g[0]};--g2:${pin.g[1]}"><div class="pd"><span class="ptag en">${esc(pin.tag)}</span><div class="pemo">${pin.emoji || ''}</div>${pin.wrong ? `<div class="pwrong en">✗ ${esc(pin.wrong)}</div>` : ''}<div class="pbig en">${pin.wrong ? '✓ ' : ''}${esc(pin.en)}</div>${pin.note ? `<div class="pnote en">${esc(pin.note)}</div>` : ''}<div class="pku">${esc(pin.ku)}</div>${pin.ex ? `<div class="pex en">“${esc(pin.ex)}”</div>` : ''}</div></button>`;
}

route('pins', (scr, p) => {
  let cat = p.cat || 'all', alive = true, pins = [], loading = false, q = '';
  const used = new Set();
  scr.innerHTML = `<div class="pins-top"><div class="row" style="gap:10px"><div class="grow"><input id="pq" class="en" placeholder="Search any word: castle, rain, smile…" autocomplete="off"></div><button class="iconbtn" id="pb">${ic('bookmark', 20)}</button></div>
    <div class="pill-tabs" id="pc" style="margin:10px 0 0">${PIN_CATS.map(c => `<button data-c="${c[0]}" class="${c[0] === cat ? 'on' : ''}">${c[2]} ${c[1]}</button>`).join('')}</div></div>
    <div id="grid" class="masonry"></div><div id="more" class="center" style="padding:20px"></div>`;
  const grid = $('#grid');
  $$('#pc button').forEach(b => b.onclick = () => { cat = b.dataset.c; q = ''; $('#pq').value = ''; $$('#pc button').forEach(x => x.classList.toggle('on', x === b)); reset(); });
  $('#pb').onclick = () => { cat = 'boards'; $$('#pc button').forEach(x => x.classList.toggle('on', x.dataset.c === 'boards')); reset(); };
  $('#pq').onchange = e => { q = e.target.value.trim().toLowerCase(); if (q) reset(); };
  function reset() { pins = []; used.clear(); grid.innerHTML = ''; $('#screen').scrollTop = 0; if (cat === 'boards') return boards(); load(); }
  function add(list) {
    const start = pins.length; pins.push(...list);
    grid.insertAdjacentHTML('beforeend', list.map((x, i) => pinHTML(x, start + i)).join(''));
    $$('.pin:not([data-b])', grid).forEach(el => { el.dataset.b = 1; el.onclick = () => openPin(pins[+el.dataset.k]); });
  }
  async function photoPins(words) {
    const res = await Promise.all(words.map(async w => { let ims = await wikiImages(w, 3); if (!ims.length) ims = await commonsImages(w, 2); return ims; }).map(async (pr, i) => (await pr).map(im => ({ en: words[i], ku: PIN_KU[words[i]] || (DICT_INDEX().find(d => d.en.toLowerCase() === words[i]) || {}).ku || '', u: im.u, h: im.h, src: im.src, page: im.page, kind: 'photo' }))));
    return shuffle(res.flat());
  }
  async function _unused(words) {
    const res = await Promise.all(words.map(async w => (await commonsImages(w, 3)).map(im => ({ en: w, ku: PIN_KU[w] || (DICT_INDEX().find(d => d.en.toLowerCase() === w) || {}).ku || '', u: im.u, h: im.h, src: im.src, page: im.page, kind: 'photo' }))));
    return shuffle(res.flat());
  }
  async function load() {
    if (loading || !alive) return; loading = true; $('#more').innerHTML = '<div class="masonry">' + '<div class="pin skel"></div>'.repeat(4) + '</div>';
    let batch = [];
    const designKinds = { idioms: 'idioms', grammar: 'grammar', slang: 'slang', mistakes: 'mistakes' };
    if (designKinds[cat]) batch = Array.from({ length: 10 }, () => designPin(designKinds[cat]));
    else {
      let words;
      if (q) words = [q];
      else if (cat === 'all') { const all = PIN_CATS.filter(c => c[3]).flatMap(c => c[3]); words = shuffle(all.filter(w => !used.has(w))).slice(0, 4); }
      else words = shuffle(PIN_CATS.find(c => c[0] === cat)[3].filter(w => !used.has(w))).slice(0, 4);
      words.forEach(w => used.add(w));
      if (online()) batch = await photoPins(words);
      if (q && batch.length) { const tr = PIN_KU[q] || await translate(q); batch.forEach(b => b.ku = b.ku || tr || ''); }
      // weave in design pins so the board feels alive (and fills the board offline)
      const extra = Array.from({ length: online() ? 3 : 8 }, () => designPin(pick(['idioms', 'slang', 'grammar', 'phrasal', 'quote', 'word', 'mistakes'])));
      batch = batch.concat(extra).sort(() => Math.random() - .5);
      if (!online() && !pins.length) $('#more').insertAdjacentHTML('beforebegin', '');
    }
    if (!alive) return;
    add(batch); loading = false;
    // warm the cache for the next words so the next scroll is instant
    if (online() && !q && PIN_CATS.find(c => c[0] === cat && c[3]) || cat === 'all') { const pool = cat === 'all' ? PIN_CATS.filter(c => c[3]).flatMap(c => c[3]) : PIN_CATS.find(c => c[0] === cat)[3]; pool.filter(w => !used.has(w)).slice(0, 4).forEach(w => wikiImages(w, 3)); }
    $('#more').innerHTML = online() ? '' : '<div class="small muted">📡 وێنە ڕاستەقینەکان بە ئینتەرنێت دێن · ئێستا کارتە دیزاینکراوەکان پیشان دەدرێن</div>';
    if (q && !batch.length) $('#more').innerHTML = '<div class="muted">هیچ وێنەیەک نەدۆزرایەوە</div>';
  }
  function boards() {
    S.boards = S.boards || {};
    const names = Object.keys(S.boards);
    $('#more').innerHTML = names.length ? '' : '<div class="center muted" style="margin-top:30px"><div style="font-size:50px">📌</div>هێشتا هیچ وێنەیەکت هەڵنەگرتووە.<br>دەست لە وێنەیەک بدە و «هەڵگرتن» بکە.</div>';
    grid.className = '';
    grid.innerHTML = names.map(n => { const bs = S.boards[n]; const cov = bs.slice(0, 3); return `<button class="board" data-n="${esc(n)}"><div class="bcov">${cov.map(c => c.u ? `<div style="background-image:url('${esc(c.u)}')"></div>` : `<div style="background:linear-gradient(150deg,${c.g[0]},${c.g[1]});display:grid;place-items:center;font-size:26px">${c.emoji || ''}</div>`).join('')}</div><div class="row between" style="padding:8px 4px"><b>${esc(n)}</b><span class="small muted">${bs.length} وێنە</span></div></button>`; }).join('');
    $$('.board', grid).forEach(b => b.onclick = () => { const n = b.dataset.n; grid.className = 'masonry'; grid.innerHTML = ''; pins = []; add(S.boards[n]); $('#more').innerHTML = `<button class="btn ghost sm" id="pr" style="margin:auto">${ic('target', 16)} ڕاهێنان لەسەر ئەم تابلۆیە</button>`; $('#pr').onclick = () => { const items = S.boards[n].map(x => ({ en: x.en, ku: x.ku })); runSession(makeSet(items.filter(x => x.en.includes(' ')), items.filter(x => !x.en.includes(' ')), { sentences: 6, words: 6 }), { xp: 10 }); }; });
  }
  function openPin(pin) {
    const ex = pin.ex ? { en: pin.ex, ku: '' } : (pin.kind === 'photo' || pin.kind === 'word') ? exampleFor(pin.en) : null;
    S.stats.reels++; questProgress('reels');
    sheet(`${pin.u ? `<img src="${esc(pin.u)}" class="pinbig">` : `<div class="pin design" style="--g1:${pin.g[0]};--g2:${pin.g[1]};margin-bottom:12px">${pinHTML(pin, 0).replace(/^<button[^>]*>|<\/button>$/g, '')}</div>`}
      <div class="row between"><div><div class="disp" style="font-size:30px;font-weight:800">${esc(pin.en)}</div><div style="font-size:19px;color:var(--gold)">${esc(pin.ku)}</div></div><button class="iconbtn" id="ps">${ic('volume-2', 20)}</button></div>
      ${ex ? `<div class="card" style="margin-top:12px"><div class="small muted">نموونە</div><div class="en" style="font-size:17px">${tapWords(ex.en)}</div>${ex.ku ? `<div class="small muted">${esc(ex.ku)}</div>` : ''}</div>` : ''}
      <div class="grid3" style="margin-top:12px"><button class="btn sm" id="psv">${ic('bookmark', 16)} هەڵگرتن</button><button class="btn sm royal" id="pmic">${ic('mic', 16)} بیڵێ</button><button class="btn sm ghost" id="psh">${ic('share-2', 16)}</button></div>
      <div class="heard" id="phd" style="margin-top:8px"></div>
      ${pin.src ? `<div class="small muted center" style="margin-top:6px">📷 ${esc(pin.src)}</div>` : ''}
      <button class="btn ghost" id="prel" style="margin-top:10px">${ic('layers', 16)} وێنەی زیاتری «${esc(pin.en)}»</button>`, sh => {
      speak(pin.en);
      $('#ps', sh).onclick = () => speak(ex ? ex.en : pin.en);
      $('#psv', sh).onclick = () => saveToBoard(pin);
      $('#psh', sh).onclick = () => { const t = pin.en + ' = ' + pin.ku + (ex ? '\n' + ex.en : '') + '\n\n📌 ئەکادیمیای ئینگلیزی'; A ? A.shareText(t) : toast(t); };
      $('#pmic', sh).onclick = async () => { const target = ex && ex.en.length < 90 ? ex.en : pin.en; $('#phd', sh).textContent = '👂 ' + target; const r = await listen(); if (!r.ok) { $('#phd', sh).textContent = speechErrText(r.err); return; } const b = bestSim(target, r.alts), pct = Math.round(b.score * 100); $('#phd', sh).innerHTML = markWords(target, b.text) + ' · <b>' + pct + '%</b>'; sfx(pct >= 70 ? 'ok' : 'bad'); S.stats.speaks++; questProgress('speak'); if (pct >= 70) addXP(2); };
      $('#prel', sh).onclick = () => { closeSheet(); q = pin.en.toLowerCase().split(' ').slice(0, 2).join(' '); $('#pq').value = q; cat = 'all'; reset(); };
    });
  }
  function saveToBoard(pin) {
    S.boards = S.boards || {}; const names = Object.keys(S.boards);
    const guess = (PIN_CATS.find(c => c[3] && c[3].includes(pin.en.toLowerCase())) || [0, pin.tag || 'هەڵگیراوەکانم'])[1];
    sheet(`<b style="font-size:18px">📌 هەڵگرتن لە تابلۆ</b><div style="margin-top:10px">${[...new Set([guess, ...names])].map(n => `<button class="list-item tap" style="width:100%" data-bn="${esc(n)}"><div style="font-size:22px">📌</div><div class="main" style="text-align:start"><b>${esc(n)}</b></div><span class="small muted">${(S.boards[n] || []).length}</span></button>`).join('')}</div><div class="row" style="margin-top:8px"><input id="nbn" placeholder="تابلۆی نوێ..."><button class="btn sm" id="nbb">+</button></div>`, sh => {
      const put = n => { S.boards[n] = S.boards[n] || []; if (!S.boards[n].some(x => x.en === pin.en && x.u === pin.u)) S.boards[n].unshift(pin); srsAdd(pin.en, pin.ku); save(); closeSheet(); toast('📌 هەڵگیرا لە «' + n + '»'); sfx('pop'); };
      $$('[data-bn]', sh).forEach(b => b.onclick = () => put(b.dataset.bn));
      $('#nbb', sh).onclick = () => { const n = $('#nbn', sh).value.trim(); if (n) put(n); };
    });
  }
  const onScroll = () => { const s = $('#screen'); if (cat !== 'boards' && s.scrollTop + s.clientHeight > s.scrollHeight - 1600) load(); };
  $('#screen').addEventListener('scroll', onScroll);
  reset();
  return () => { alive = false; $('#screen').removeEventListener('scroll', onScroll); };
});
