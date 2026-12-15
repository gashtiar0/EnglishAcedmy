/* ===================== FORGOTTEN WORDS · REGISTER SHIFT · UNWRITTEN RULES · WORLD ACCENTS · REAL-WORLD READING ===================== */

/* ---------- 1. CIRCUMLOCUTION TRAINER ---------- */
// [word, emoji, kurdish, keyword regex that a good description would contain, model description]
const CIRC = [
  ['screwdriver', '🪛', 'دەرنەفیس / مەفەک', /\b(screw|turn|tool|metal|fix)\w*/gi, "It's a tool you use for turning screws."],
  ['ladder', '🪜', 'پەیژە', /\b(climb|up|high|steps?|reach|tall)\w*/gi, "It's the thing you climb to reach high places."],
  ['umbrella', '☂️', 'چەتر', /\b(rain|wet|open|hold|head)\w*/gi, "It's something you hold over your head when it rains."],
  ['dentist', '🦷', 'دکتۆری ددان', /\b(teeth|tooth|doctor|mouth|clean)\w*/gi, "It's the doctor who fixes your teeth."],
  ['pharmacy', '💊', 'دەرمانخانە', /\b(medicine|pills?|buy|drugs?|sick|shop|store)\w*/gi, "It's the shop where you buy medicine."],
  ['scissors', '✂️', 'مقەست', /\b(cut|paper|two|blades?|hair)\w*/gi, "It's the tool you use to cut paper."],
  ['plumber', '🔧', 'بۆڕیچی', /\b(water|pipes?|fix|sink|toilet|leak)\w*/gi, "It's the person who fixes water pipes."],
  ['kettle', '🫖', 'کەتڵی / قۆری ئاو', /\b(boil|water|hot|tea|kitchen|electric)\w*/gi, "It's the thing in the kitchen you use to boil water."],
  ['wallet', '👛', 'جزدان', /\b(money|cards?|pocket|keep|cash)\w*/gi, "It's a small thing you keep your money and cards in."],
  ['charger', '🔌', 'شەحن', /\b(phone|battery|power|electric|plug|cable)\w*/gi, "It's the cable you use to give your phone power."],
  ['receipt', '🧾', 'پسوولە', /\b(paper|shop|bought|buy|pay|price|proof)\w*/gi, "It's the paper the shop gives you after you pay."],
  ['landlord', '🏠', 'خاوەن خانوو', /\b(house|apartment|rent|owns?|pay|flat)\w*/gi, "It's the person who owns the house you rent."],
  ['stapler', '📎', 'دەبەسکە', /\b(paper|together|office|metal|attach|join)\w*/gi, "It's the office thing that joins papers together."],
  ['sunburn', '☀️', 'سووتانی خۆر', /\b(sun|skin|red|hurts?|beach|hot)\w*/gi, "It's when your skin gets red because of too much sun."],
  ['traffic jam', '🚗', 'قەرەباڵغی هاتوچۆ', /\b(cars?|road|stuck|slow|move|street)\w*/gi, "It's when there are too many cars and nobody can move."]
];
const CIRC_PHOTO = { charger: 'Battery charger', 'traffic jam': 'Traffic congestion', kettle: 'Kettle', wallet: 'Wallet', stapler: 'Stapler', landlord: '', receipt: 'Receipt', screwdriver: 'Screwdriver', pharmacy: 'Pharmacy (shop)' };
const CIRC_FRAMES = [['It\'s a thing you use to/for...', 'شتێکە بەکاری دەهێنیت بۆ...'], ['It\'s the person who...', 'ئەو کەسەیە کە...'], ['It\'s the place where...', 'ئەو شوێنەیە کە...'], ['It\'s like a... but...', 'وەک ... وایە، بەڵام...'], ['It\'s kind of...', 'جۆرێکە لە...'], ['You know, when you...', 'دەزانیت، کاتێک تۆ...'], ['It\'s the opposite of...', 'پێچەوانەی ... ـە'], ['How do you call it... the thing that...', 'چی پێدەڵێن... ئەو شتەی کە...']];
const CIRC_FRAME_RX = /\b(thing|tool|something|person|someone|place|where|who|use (it )?(to|for)|it'?s like|kind of|opposite|when you|you know)\b/i;
route('circum', scr => {
  let pool = shuffle(CIRC.slice()).slice(0, 6), i = 0, score = 0;
  const one = async () => {
    if (i >= pool.length) { addXP(10 + score * 2); confetti(); scr.innerHTML = topbar('🧩 وشەکەم بیرچووەوە!') + `<div class="card hero center"><div style="font-size:48px">🧩</div><b style="font-size:22px">${score}/${pool.length}</b><div class="small" style="opacity:.85">جار بەرامبەرەکەت لێت تێگەیشت بێ ئەوەی وشەکە بڵێیت</div></div><button class="btn" id="ag">🔁 دووبارە</button>`; $('#ag').onclick = () => go('circum', {}, { replace: true }); return; }
    const [w, em, ku, rx, model] = pool[i];
    scr.innerHTML = topbar('🧩 وشەکەم بیرچووەوە!', `<span class="chip">${i + 1}/${pool.length}</span>`) + `${i === 0 ? `<div class="tip small">لە گفتوگۆی ڕاستەقینەدا وشەکان لەبیر دەچنەوە. مەوەستە! وەسفی بکە. وشەکە لێرە «قەدەغە»یە؛ بە ڕستەیەکی سادە وەسفی بکە تا Jake بزانێت مەبەستت چییە.</div>` : ''}
      <div class="card hero center"><div style="font-size:80px" id="cph">${em}</div><div style="font-size:18px;font-weight:700">${esc(ku)}</div><div class="en" style="margin-top:6px;filter:blur(7px);user-select:none">${esc(w)}</div><div class="small" style="opacity:.8">🚫 ئەم وشەیە بیرت چووەتەوە!</div></div>
      <div class="card" style="padding:10px 14px"><div class="small muted">چوارچێوەکان:</div>${CIRC_FRAMES.slice(0, 4).map(f => `<div class="en small">• ${esc(f[0])}</div>`).join('')}</div>
      <button class="mic" id="mic">${ic('mic', 40)}</button><div class="heard" id="hd"></div><div id="fb"></div><div class="row"><button class="btn ghost grow" id="hint">💡 نموونە</button><button class="btn ghost grow" id="sk">بازدان</button></div>`;
    photoInto($('#cph'), w in CIRC_PHOTO ? CIRC_PHOTO[w] : w.charAt(0).toUpperCase() + w.slice(1), em, 170);
    if (pool[i + 1]) photoPrefetch([CIRC_PHOTO[pool[i + 1][0]] || pool[i + 1][0]]);
    $('#hint').onclick = () => { $('#hd').innerHTML = `<span class="en">${esc(model)}</span>`; speak(model); };
    $('#sk').onclick = () => { i++; one(); };
    $('#mic').onclick = async () => {
      $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!$('#mic')) return; $('#mic').classList.remove('on');
      if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; }
      const t = r.alts[0], low = t.toLowerCase(); S.stats.speaks++; questProgress('speak');
      const cheated = low.includes(w.split(' ')[0]), hits = new Set((t.match(rx) || []).map(x => x.toLowerCase())).size, frame = CIRC_FRAME_RX.test(t);
      const got = !cheated && hits >= 1 && t.split(/\s+/).length >= 4;
      if (got) score++;
      const reply = cheated ? "Wait, you just said the word! 😄" : got ? `Oh! You mean a ${w}!` : 'Hmm... sorry, I\'m not sure what you mean. Can you say more?';
      sfx(got ? 'ok' : 'bad');
      $('#fb').innerHTML = `<div class="row" style="align-items:flex-start;margin:8px 0"><div class="tutor-head" style="width:44px;height:44px;flex:none">${charSVG('Jake')}</div><div class="cm them en" style="max-width:none">${esc(reply)}</div></div>
        <div class="card small">${cheated ? '🚫 وشەکەت بەکارهێنا؛ ئەمجارە بێ ئەو وشەیە هەوڵبدە.' : got ? '✅ نایاب! گفتوگۆکە نەوەستا.' : '💡 زانیاری زیاتر بدە: بۆ چی بەکاردێت؟ لە کوێیە؟ چۆنە؟'}${!frame && !cheated ? '<br>🧩 بە چوارچێوەیەک دەستپێبکە: «It\'s a thing you use to...»' : ''}<div class="en" style="margin-top:6px">💬 ${esc(model)}</div></div>
        ${got || cheated ? `<button class="btn" id="nx">داهاتوو ▶</button>` : ''}`;
      speak(reply, { gender: 'm' });
      if ($('#nx')) $('#nx').onclick = () => { i++; one(); };
    };
  };
  one();
});

/* ---------- 2. REGISTER SHIFTING ---------- */
// one idea → boss email / friend at a café / 7-year-old child
const REGISTERS = [
  { ku: 'سبەینێ ناتوانم بێم چونکە نەخۆشم.', boss: "Dear Mr. Collins, I'm afraid I won't be able to come in tomorrow as I'm unwell. I'll keep you updated. Kind regards.", friend: "Hey, I can't make it tomorrow, I'm feeling pretty sick. Rain check?", kid: "I can't come tomorrow. I'm sick, so I need to stay in bed and rest." },
  { ku: 'پڕۆژەکە دواکەوتووە.', boss: 'I wanted to let you know that the project is running behind schedule. I expect to have it completed by Friday.', friend: "Ugh, the project's way behind. Gonna be a crazy week.", kid: "The big job I'm doing is late. I need more time to finish it." },
  { ku: 'ئەم بیرۆکەیە باش نییە.', boss: "I have some concerns about this approach. Could we consider an alternative?", friend: "Honestly? Not a fan of that idea.", kid: "Hmm, I don't think that's a good idea. Let's try something else." },
  { ku: 'سوپاس بۆ یارمەتییەکەت.', boss: 'Thank you very much for your support on this. I really appreciate your help.', friend: "Thanks a ton, you're a lifesaver!", kid: 'Thank you for helping me! You are so kind.' },
  { ku: 'دەمەوێت مۆڵەت وەربگرم.', boss: 'I would like to request a few days of leave next month, if possible.', friend: "I really need a break. Thinking of taking some time off next month.", kid: "I want to have some days off to rest and play." },
  { ku: 'نرخەکەی زۆر گرانە.', boss: 'Unfortunately, the cost is significantly higher than our budget allows.', friend: "That's a total rip-off!", kid: "That costs too much money." },
  { ku: 'هەڵەیەکم کرد.', boss: 'I apologize; I made an error in the report. I have already corrected it.', friend: "My bad, I totally messed up.", kid: "Oops, I made a mistake. But it's okay, I fixed it!" },
  { ku: 'ئاو و هەوا خراپە، با لە ماڵەوە بمێنینەوە.', boss: 'Due to the severe weather, I suggest we hold the meeting online.', friend: "It's nasty out there. Let's just stay in.", kid: "It's raining a lot outside. Let's stay home and play inside." }
];
const REG_INFO = { boss: ['👔', 'بەڕێوەبەر · ئیمەیڵ', 'فەرمی: بێ contraction (I am)، «would / could / I\'m afraid»، وشەی درێژتر، سڵاو و کۆتایی.'], friend: ['☕', 'هاوڕێ · کافێ', 'نافەرمی: contraction (gonna, can\'t)، slang، ڕستەی کورت، هەست.'], kid: ['🧸', 'منداڵی ٧ ساڵان', 'وشەی ئاسان، ڕستەی کورت و ڕوون، بێ ئیدیۆم، گەرم و ئارام.'] };
function registerScore(t) {
  const w = t.toLowerCase().match(/[a-z']+/g) || []; const n = Math.max(1, w.length);
  const contr = (t.match(/\b\w+'(s|re|ll|ve|d|m|t)\b|gonna|wanna|gotta/gi) || []).length, slang = (t.match(/\b(hey|ugh|totally|honestly|super|kinda|my bad|lol|guys|awesome|cool|crazy|rip-off|nasty)\b/gi) || []).length;
  const formal = (t.match(/\b(would|could|regards|dear|apolog|unfortunately|request|concerns?|significantly|appreciate|kindly|please|i am|i will|therefore|however)\w*/gi) || []).length;
  const longW = w.filter(x => x.length >= 9).length / n, avgW = w.reduce((a, x) => a + x.length, 0) / n;
  return { formal: formal * 2 + longW * 10 - contr - slang * 2, casual: contr + slang * 2 - formal, simple: (avgW < 4.6 ? 2 : 0) + (longW < .05 ? 2 : -2) - slang - Math.max(0, formal - 1), n };
}
route('register', scr => {
  let i = Math.floor(Math.random() * REGISTERS.length), tab = 'learn';
  const draw = () => {
    const R = REGISTERS[i];
    scr.innerHTML = topbar('🎚️ یەک بیرۆکە، سێ شێواز') + `<div class="tip small">خاوەنی زمان بوون یانی دەزانیت هەمان شت چۆن بە شێوازی جیاواز بڵێیت. هەمان بیرۆکە بۆ بەڕێوەبەر، بۆ هاوڕێ و بۆ منداڵ.</div>
      <div class="card hero center"><div class="small" style="opacity:.8">بیرۆکەکە</div><div style="font-size:19px;font-weight:700;margin-top:4px">${esc(R.ku)}</div></div>
      <div class="seg" style="margin:10px 0">${[['learn', '📚 ببینە'], ['try', '✍️ خۆت بینووسە']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div id="rb"></div>
      <div class="row" style="margin-top:12px"><button class="btn ghost grow" id="nx">🔀 بیرۆکەیەکی تر</button></div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    $('#nx').onclick = () => { i = (i + 1) % REGISTERS.length; draw(); };
    const rb = $('#rb');
    if (tab === 'learn') {
      rb.innerHTML = ['boss', 'friend', 'kid'].map(k => `<div class="card"><div class="row between"><b>${REG_INFO[k][0]} ${REG_INFO[k][1]}</b><button class="iconbtn" data-say="${esc(R[k])}" data-k="${k}">${ic('volume-2', 18)}</button></div><div class="en" style="margin-top:6px;font-size:16px;direction:ltr;text-align:left">${esc(R[k])}</div><div class="small muted" style="margin-top:6px">${esc(REG_INFO[k][2])}</div></div>`).join('');
      $$('[data-say]', rb).forEach(b => b.onclick = () => speak(b.dataset.say, b.dataset.k === 'kid' ? { rate: .85, pitch: 1.15 } : b.dataset.k === 'friend' ? { rate: 1.1 } : { rate: .95 }));
    } else {
      let k = ['boss', 'friend', 'kid'][Math.floor(Math.random() * 3)];
      rb.innerHTML = `<div class="small muted">ئەم بیرۆکەیە بنووسە بۆ:</div><div class="seg" style="margin:6px 0 10px">${['boss', 'friend', 'kid'].map(x => `<button data-r="${x}" class="${x === k ? 'on' : ''}">${REG_INFO[x][0]} ${REG_INFO[x][1].split(' · ')[0]}</button>`).join('')}</div><textarea id="rt" rows="3" class="en" style="direction:ltr"></textarea><div class="row" style="margin-top:8px"><button class="btn ghost" id="rm" style="width:56px">${ic('mic', 18)}</button><button class="btn grow" id="rc">پشکنین</button></div><div id="ro"></div>`;
      $$('[data-r]', rb).forEach(b => b.onclick = () => { k = b.dataset.r; $$('[data-r]', rb).forEach(x => x.classList.toggle('on', x === b)); });
      $('#rm').onclick = async () => { const r = await listen(t => { const e = $('#rt'); if (e) e.value = t; }); if (r.ok && $('#rt')) $('#rt').value = r.alts[0]; };
      $('#rc').onclick = () => {
        const t = $('#rt').value.trim(); if (!t) return; const s = registerScore(t);
        const best = Object.entries({ boss: s.formal, friend: s.casual, kid: s.simple }).sort((a, b) => b[1] - a[1])[0][0];
        const ok = best === k; sfx(ok ? 'ok' : 'bad'); if (ok) addXP(6);
        const tips = { boss: ['contraction لابەرە (I\'m → I am)', 'would / could / I\'m afraid بەکاربهێنە', 'slang (gonna, hey) بەکارمەهێنە'], friend: ['contraction بەکاربهێنە (I\'m, can\'t)', 'کورتتر و ئاساییتر بنووسە', 'وشەی فەرمی (regards, request) لابەرە'], kid: ['وشەی کورت و ئاسان بەکاربهێنە', 'هۆکار بە سادەیی ڕوون بکەرەوە', 'ئیدیۆم و وشەی گران بەکارمەهێنە'] }[k];
        $('#ro').innerHTML = `<div class="card"><b>${ok ? '✅ شێوازەکەت ڕاستە!' : `⚠️ ئەمە زیاتر وەک ${REG_INFO[best][0]} ${REG_INFO[best][1]} دەردەکەوێت`}</b>${ok ? '' : tips.map(x => `<div class="small">• ${esc(x)}</div>`).join('')}<div class="small muted" style="margin-top:8px">نموونەی ڕەسەن:</div><div class="tone-better en">${esc(REGISTERS[i][k])}</div></div>`;
        $('#ro .tone-better').onclick = () => speak(REGISTERS[i][k]);
      };
    }
  };
  draw();
});

/* ---------- 3. UNWRITTEN CULTURAL RULES ---------- */
const CULTURE = [
  ['☕', 'بانگهێشت', '"We should grab coffee sometime!"', 'زۆرجار تەنها ماڵئاواییەکی گەرمە، بانگهێشتی ڕاستەقینە نییە. بانگهێشتی ڕاستەقینە کات و ڕۆژی تێدایە: «Are you free Thursday at 3?»', "Yeah, definitely! Let's do that."],
  ['👋', 'How are you?', '"Hi, how are you?"', 'پرسیاری ڕاستەقینە نییە، تەنها سڵاوە. وەڵامی کورت بدەرەوە، باسی کێشەکانت مەکە.', "Good, thanks! How about you?"],
  ['🍽️', 'تەعاروف (ڕەتکردنەوەی ساختە)', '"Would you like some more?"', 'لە کوردیدا جاری یەکەم «نا» دەڵێین و چاوەڕێ دەکەین دووبارە داوامان لێبکەن. لە ئینگلیزیدا «No, thanks» = نا! دووبارە پێشنیار ناکەنەوە. ئەگەر دەتەوێت، یەکسەر بڵێ بەڵێ.', "Yes, please! It's delicious."],
  ['💐', 'پیاهەڵدان', '"I love your jacket!"', 'ڕەتی مەکەرەوە («نا، کۆنە!»). تەنها سوپاس بکە و ئەگەر ویستت شتێکی بچووک زیاد بکە.', 'Oh, thank you! I just got it.'],
  ['🙅', 'نا وتن لە ئیمەیڵدا', 'بەڕێوەبەر داوای کارێکی زیادە دەکات', '«No» بە تەنها ڕەقە. سوپاس + هۆکار + جێگرەوە: «Thanks for thinking of me. Unfortunately, I\'m fully booked this week, but I could help next Monday.»', "Unfortunately, I won't be able to take this on right now, but I'd be happy to help next week."],
  ['🚪', 'ماڵئاوایی درێژ', '"Well, I\'ll let you go."', 'مانای ئەوەیە: «من دەمەوێت گفتوگۆکە تەواو بکەم» بە ئەدەبەوە. وەڵام: ماڵئاوایی بکە.', 'Okay, it was great talking to you! Take care.'],
  ['💰', 'پرسیاری تایبەت', '«مووچەت چەندە؟ بۆچی هاوسەرگیریت نەکردووە؟ کێشت چەندە؟»', 'لە کولتووری ئینگلیزیدا ئەم پرسیارانە زۆر تایبەتن و بێڕێزی دادەنرێن. باسی کار، گەشت، هۆبی و کەشوهەوا بکە.', "So, what do you do for fun?"],
  ['⏰', 'کات', 'بانگهێشت بۆ کاتژمێر ٧', 'کاری فەرمی: لە کاتی خۆیدا یان ٥ خولەک زووتر. ئاهەنگی ماڵەوە: ١٠-١٥ خولەک دواتر ئاساییە. ئەگەر دوادەکەویت، نامە بنێرە.', "Running 10 minutes late, sorry!"],
  ['🙏', 'Sorry', 'یەکێک بەرت دەکەوێت', 'بەریتانییەکان زۆر «sorry» دەڵێن، تەنانەت کاتێک تاوانی ئەوان نییە. ئەمە ئەدەبە، دانپێدانان نییە.', 'Oh, sorry!'],
  ['🍴', 'Help yourself', '"Help yourself!"', 'مانای ئەوەیە: «خۆت هەڵبگرە، مەچاوەڕێ بکە کەس بۆت دابنێت». خانەخوێ ناپارێتەوە.', 'Thanks, I will!'],
  ['💵', 'Tip (بەخشیش)', 'لە چێشتخانەیەکی ئەمریکی', 'لە ئەمریکا ١٥-٢٠٪ بەخشیش زۆر ئاساییە و بەشێکی سەرەکی مووچەی کارمەندە. نەدانی بە بێڕێزی دادەنرێت.', "Could we get the check, please?"],
  ['🤝', 'دەستلێدان و دووری', 'یەکەم ناسین', 'دەستلێدانی بەهێز و کورت. ماچکردن و باوەشکردن لەگەڵ کەسی نوێ نا. نزیکەی یەک مەتر دووری بپارێزە.', 'Nice to meet you!'],
  ['📧', 'Per my last email', '"As per my last email..."', 'لە ئیمەیڵی کاردا مانای «پێشتر پێم وتیت، بۆچی نەتخوێندەوە؟!» دەدات. کەمێک تووڕەییە.', 'Just to recap what I mentioned earlier...'],
  ['🤷', 'It\'s not bad', '"Your essay is not bad."', 'لە بەریتانیا «not bad» دەکرێت ستایشێکی باش بێت؛ لە ئەمریکا مامناوەندە. «Quite good» لە بەریتانیا = باشە بەڵام زۆر نا.', 'Thanks! Any suggestions to make it better?']
];
const CULT_QUIZ = [
  ['هاوکارێکی ئەمریکی دەڵێت: «We should grab lunch sometime!» چی دەکەیت؟', ['ڕۆژ و کاتێکی دیاریکراو دەپرسم، یان وەک ماڵئاوایی وەریدەگرم', 'سبەینێ لە نیوەڕۆدا چاوەڕێی دەکەم', 'ڕەتی دەکەمەوە'], 0],
  ['خانەخوێ دەپرسێت: «More tea?» تۆ دەتەوێت. چی دەڵێیت؟', ['No, no, thanks... (چاوەڕێ دەکەم دووبارە بپرسێت)', 'Yes, please!', 'هیچ ناڵێم'], 1],
  ['یەکێک دەڵێت: «I love your shoes!»', ['No, they are old and cheap.', 'Thank you! They\'re really comfortable.', 'How much were yours?'], 1],
  ['لە کۆبوونەوەیەکی یەکەمدا لەگەڵ کەسێکی بەریتانی. کام پرسیار گونجاوە؟', ['How much do you earn?', 'Why aren\'t you married?', 'Have you been on holiday this year?'], 2],
  ['بەڕێوەبەرەکەت کارێکی زیادە دەدات، ناتوانیت. باشترین وەڵام؟', ['No.', 'I can\'t, I\'m busy.', 'Thanks for asking. Unfortunately I\'m fully booked this week, but I could help on Monday.'], 2],
  ['کەسێک لە تەلەفۆندا دەڵێت: «Well, I\'ll let you go.»', ['دەیەوێت گفتوگۆکە تەواو بکات', 'دەیەوێت تۆ بچیتە دەرەوە', 'تووڕەیە'], 0]
];
route('culture', scr => {
  let tab = 'rules';
  const draw = () => {
    scr.innerHTML = topbar('🌍 یاسا نەنووسراوەکان') + `<div class="tip small">ئەو شتانەی کەس پێت ناڵێت، بەڵام هەموو خاوەن زمانێک دەیزانێت: بانگهێشتی ساختە، چۆن «نا» بڵێیت، پیاهەڵدان، ماڵئاوایی و پرسیاری قەدەغە.</div><div class="seg" style="margin:12px 0">${[['rules', '📜 یاساکان'], ['quiz', '🎯 تاقیکردنەوە'], ['no', '✉️ «نا»ی نەرم']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div id="cb"></div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    const cb = $('#cb');
    if (tab === 'rules') { cb.innerHTML = CULTURE.map(c => `<div class="card"><div class="row"><div style="font-size:30px">${c[0]}</div><div class="grow"><b>${esc(c[1])}</b><div class="en small muted">${esc(c[2])}</div></div></div><div style="margin-top:8px">${esc(c[3])}</div><div class="tone-better en" data-say="${esc(c[4])}">🔊 ${esc(c[4])}</div></div>`).join(''); $$('[data-say]', cb).forEach(b => b.onclick = () => speak(b.dataset.say)); }
    else if (tab === 'quiz') { let i = 0, ok = 0; const qs = shuffle(CULT_QUIZ.slice()); const one = () => { if (i >= qs.length) { addXP(8 + ok); cb.innerHTML = `<div class="card center"><div style="font-size:44px">🌍</div><b>${ok}/${qs.length}</b><button class="btn" id="ag" style="margin-top:10px">🔁</button></div>`; $('#ag').onclick = draw; return; } const [q, o, a] = qs[i]; cb.innerHTML = `<div class="card hero">${esc(q)}</div>${o.map((x, k) => `<button class="choice" data-k="${k}">${esc(x)}</button>`).join('')}`; $$('.choice', cb).forEach(b => b.onclick = () => { const r = +b.dataset.k === a; if (r) ok++; sfx(r ? 'ok' : 'bad'); $$('.choice', cb).forEach((x, k) => { x.onclick = null; if (k === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); cb.insertAdjacentHTML('beforeend', '<button class="btn" id="nx" style="margin-top:10px">داهاتوو</button>'); $('#nx').onclick = () => { i++; one(); }; }); }; one(); }
    else {
      const parts = { open: ['Thank you so much for thinking of me.', 'Thanks for the invitation!', 'I really appreciate you asking.'], no: ["Unfortunately, I won't be able to make it.", "I'm afraid I can't take this on right now.", "Sadly, it doesn't work for me this time."], why: ["I'm fully booked this week.", 'I have a prior commitment.', "I'm focusing on the Q3 report."], alt: ["Could we look at next week instead?", "I'd be happy to help once this is done.", "Please keep me in mind for next time!"] };
      const lbl = { open: '١. سوپاس', no: '٢. نا (نەرم)', why: '٣. هۆکار (کورت)', alt: '٤. جێگرەوە' }; const pickd = { open: 0, no: 0, why: 0, alt: 0 };
      const upd = () => { $('#nm').textContent = Object.keys(parts).map(k => parts[k][pickd[k]]).join(' '); };
      cb.innerHTML = `<div class="small muted">ئیمەیڵێکی «نا»ی نەرم دروست بکە: هەر بەشێک هەڵبژێرە.</div>${Object.keys(parts).map(k => `<div class="section-title">${lbl[k]}</div><div class="chips">${parts[k].map((x, n) => `<button class="pchip en ${n ? '' : 'on'}" data-p="${k}:${n}" style="text-align:left">${esc(x)}</button>`).join('')}</div>`).join('')}<div class="card en" id="nm" style="margin-top:12px;direction:ltr;text-align:left;font-size:16px"></div><button class="btn ghost" id="cp">📋 کۆپی</button>`;
      $$('[data-p]', cb).forEach(b => b.onclick = () => { const [k, n] = b.dataset.p.split(':'); pickd[k] = +n; $$(`[data-p^="${k}:"]`, cb).forEach(x => x.classList.toggle('on', x === b)); upd(); });
      $('#cp').onclick = () => { const t = $('#nm').textContent; try { navigator.clipboard.writeText(t); toast('📋 کۆپی کرا'); } catch (e) { if (A && A.shareText) A.shareText(t); } };
      upd();
    }
  };
  draw();
});

/* ---------- 4. GLOBAL ACCENTS ADAPTER ---------- */
const ACCENTS = [
  ['en-US', '🇺🇸', 'ئەمریکی', 'r بە ڕوونی دەڵێن، t لە ناوەڕاستدا دەبێتە d (water → wader).', 'american accent english conversation'],
  ['en-GB', '🇬🇧', 'بەریتانی', 'r لە کۆتایی وشەدا نایڵێن (car → caa)، t ڕوون و تیژە.', 'british accent english listening'],
  ['en-AU', '🇦🇺', 'ئوسترالی', '«day» نزیکە لە «die»، کۆتایی ڕستە زۆرجار بەرز دەبێتەوە وەک پرسیار.', 'australian accent english listening'],
  ['en-IN', '🇮🇳', 'هیندی', 't و d بە زمان بەرەو سەرەوە، w و v نزیکن، ڕیتمێکی یەکسان و خێرا.', 'indian english accent listening'],
  ['en-NG', '🇳🇬', 'نەیجیری', 'th → t/d (think → tink)، ڕیتمی یەکسان، هەموو بڕگەکان ڕوون.', 'nigerian english accent listening'],
  ['en-IE', '🇮🇪', 'ئیرلەندی', 'th → t (three → tree)، r ڕوون، ئاوازی گۆرانی ئاسا.', 'irish accent english listening']
];
const ACC_REAL = [['🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'سکۆتلەندی', 'scottish accent english listening'], ['🇿🇦', 'ئەفریقای باشوور', 'south african accent english'], ['🇩🇪🇫🇷', 'ئەوروپی (ئەڵمانی، فەرەنسی)', 'non native english speakers conversation'], ['🇵🇭', 'فلیپینی', 'filipino english accent']];
const ACC_DLG = [
  { t: 'لە فڕۆکەخانە', lines: ['Excuse me, where can I check in for the flight to London?', 'It\'s over there, desk number thirteen. Have you got your passport?', 'Yes, here it is. Can I take this bag on board?', 'I\'m afraid it\'s too big. You\'ll need to check it in.'], q: ['ژمارەی مێزەکە چەندە؟', ['13', '30', '3'], 0] },
  { t: 'لە کافێ', lines: ['Hi, could I get a large coffee with milk, please?', 'Sure. Would you like anything to eat?', 'Hmm, what do you recommend?', 'The carrot cake is really good today. It\'s three dollars.'], q: ['کەیکەکە چەندە؟', ['$3', '$13', '$30'], 0] },
  { t: 'لە کار', lines: ['Morning! Did you get my email about the meeting?', 'Yes, I did. Is it still on Thursday at ten?', 'Actually, we moved it to Friday at two.', 'Okay, no problem. I\'ll update my calendar.'], q: ['کۆبوونەوەکە کەیە؟', ['هەینی کاتژمێر ٢', 'پێنجشەممە کاتژمێر ١٠', 'هەینی کاتژمێر ١٠'], 0] }
];
route('accents', scr => {
  let d = 0, tab = 'tour';
  const has = a => { try { return !A || !A.hasAccent || a === 'en-US' || a === 'en-GB' || A.hasAccent(a); } catch (e) { return true; } };
  const sayAcc = (t, acc, k) => speak(t, { accent: acc, pitch: k % 2 ? 0.85 : 1.15 });
  const draw = () => {
    scr.innerHTML = topbar('🌐 شێوەزارەکانی جیهان') + `<div class="tip small">لە کار و گەشتدا قسە لەگەڵ هیندی، ئوسترالی و ئەوروپی دەکەیت، نەک تەنها ئەمریکی. هەمان گفتوگۆ بە شێوەزاری جیاواز ببیستە تا گوێچکەت ڕابێت.</div><div class="seg" style="margin:12px 0">${[['tour', '🎧 هەمان گفتوگۆ'], ['quiz', '🎯 تێگەیشتن'], ['real', '🎬 ڤیدیۆی ڕاستەقینە']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div id="ab"></div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    const ab = $('#ab');
    if (tab === 'tour') {
      const D = ACC_DLG[d];
      ab.innerHTML = `<div class="card"><div class="row between"><b>💬 ${esc(D.t)}</b><button class="btn sm ghost" id="nd">🔀</button></div>${D.lines.map((l, k) => `<div class="en small" style="margin-top:6px;direction:ltr;text-align:left">${k % 2 ? '🅱️' : '🅰️'} ${esc(l)}</div>`).join('')}</div>
        ${ACCENTS.map(a => `<button class="list-item tap" style="width:100%" data-a="${a[0]}"><div style="font-size:30px">${a[1]}</div><div class="main" style="text-align:start"><b>${a[2]}</b> ${has(a[0]) ? '' : '<span class="chip" style="font-size:11px">دەنگی دانەبەزیوە</span>'}<div class="small muted">${esc(a[3])}</div></div>${ic('play', 18)}</button>`).join('')}
        <button class="btn" id="all" style="margin-top:8px">▶ گوێگرتن لە هەمووی بە دوای یەکدا</button><div class="small muted" style="margin-top:8px">ئەگەر دەنگێک دانەبەزیوە: ڕێکخستنەکانی مۆبایل ← Text-to-speech ← Google ← Install voice data ← English (India / Australia...)</div>`;
      $('#nd').onclick = () => { d = (d + 1) % ACC_DLG.length; draw(); };
      let stop = false;
      const play = async acc => { for (let k = 0; k < D.lines.length && !stop && $('#ab'); k++) await sayAcc(D.lines[k], acc, k); };
      $$('[data-a]', ab).forEach(b => b.onclick = async () => { stop = true; stopSpeak(); await sleep(150); stop = false; $$('[data-a]', ab).forEach(x => x.classList.toggle('on', x === b)); play(b.dataset.a); });
      $('#all').onclick = async () => { stop = false; for (const a of ACCENTS) { if (stop || !$('#all')) break; toast(a[1] + ' ' + a[2]); await play(a[0]); await sleep(500); } };
    } else if (tab === 'quiz') {
      let i = 0, ok = 0; const rounds = shuffle(ACC_DLG.flatMap(D => ACCENTS.filter(a => has(a[0])).map(a => ({ D, a })))).slice(0, 5);
      const one = async () => {
        if (i >= rounds.length) { addXP(8 + ok * 2); ab.innerHTML = `<div class="card center"><div style="font-size:44px">🌐</div><b>${ok}/${rounds.length * 2}</b><button class="btn" id="ag" style="margin-top:10px">🔁</button></div>`; $('#ag').onclick = draw; return; }
        const { D, a } = rounds[i]; let step = 0;
        ab.innerHTML = `<div class="card hero center"><div style="font-size:40px">🎧</div><div class="small" style="opacity:.85">${i + 1}/${rounds.length} · گوێ بگرە (بێ نووسین)</div><button class="btn" id="pl" style="margin-top:8px">${ic('volume-2', 18)} دووبارە</button></div><div id="qq"></div>`;
        const play = async () => { for (let k = 0; k < D.lines.length && $('#pl'); k++) await sayAcc(D.lines[k], a[0], k); };
        $('#pl').onclick = play;
        const ask = (q, opts, ans, cb) => { $('#qq').innerHTML = `<div class="small muted" style="margin:8px 4px">${esc(q)}</div>${opts.map((o, k) => `<button class="choice" data-k="${k}">${esc(o)}</button>`).join('')}`; $$('#qq .choice').forEach(b => b.onclick = () => { const r = +b.dataset.k === ans; if (r) ok++; sfx(r ? 'ok' : 'bad'); $$('#qq .choice').forEach((x, k) => { x.onclick = null; if (k === ans) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); setTimeout(cb, 900); }); };
        await play(); if (!$('#qq')) return;
        ask(D.q[0], D.q[1], D.q[2], () => { const opts = shuffle(ACCENTS.filter(x => x !== a)).slice(0, 2).concat([a]); const sh = shuffle(opts); ask('ئەمە کام شێوەزار بوو؟', sh.map(x => x[1] + ' ' + x[2]), sh.indexOf(a), () => { $('#qq').insertAdjacentHTML('beforeend', `<div class="tip small" style="margin-top:8px">${a[1]} ${esc(a[3])}</div><button class="btn" id="nx" style="margin-top:8px">داهاتوو</button>`); $('#nx').onclick = () => { i++; one(); }; }); });
      };
      one();
    } else {
      ab.innerHTML = `<div class="small muted" style="margin-bottom:8px">هەندێک شێوەزار (سکۆتلەندی، ئەوروپی) دەنگی مۆبایلیان نییە؛ لێرە ڤیدیۆی خەڵکی ڕاستەقینە ببینە (ئینتەرنێتی پێویستە):</div>${ACCENTS.map(a => [a[1], a[2], a[4]]).concat(ACC_REAL).map(a => `<button class="list-item tap" style="width:100%" data-q="${esc(a[2])}"><div style="font-size:28px">${a[0]}</div><div class="main" style="text-align:start"><b>${a[1]}</b></div>${ic('circle-play', 20)}</button>`).join('')}`;
      $$('[data-q]', ab).forEach(b => b.onclick = () => go('videos', { tab: 'search', q: b.dataset.q }));
    }
  };
  draw();
  return () => stopSpeak();
});

/* ---------- 5. REAL-WORLD CLUTTERED READING ---------- */
// each item renders a realistic "messy" text object and asks quick questions
const CLUTTER = [
  { k: 'sign', t: 'تابلۆی پارکینگ', html: `<div class="rw-sign"><div class="rw-p">P</div><b>2 HOUR PARKING</b><div>8 AM – 6 PM</div><div>MON – SAT</div><div class="rw-red">NO PARKING<br>TUE 7–9 AM<br>STREET CLEANING</div><div class="rw-small">TOW-AWAY ZONE · PERMIT HOLDERS EXEMPT</div></div>`, q: [['ڕۆژی یەکشەممە کاتژمێر ١٠ دەتوانیت چەند کاتژمێر ئۆتۆمبێل لێرە ڕابگریت؟', ['بێ سنوور', '٢ کاتژمێر', 'قەدەغەیە'], 0], ['سێشەممە کاتژمێر ٨ی بەیانی؟', ['قەدەغەیە، شەقام پاک دەکرێتەوە', '٢ کاتژمێر', 'بێ سنوور'], 0], ['«Tow-away zone» واتە؟', ['ئۆتۆمبێلەکەت دەبەن', 'پارەی زیادە', 'تەنها بۆ پاس'], 0]] },
  { k: 'menu', t: 'مینیوی دەستنووسی کافێ', html: `<div class="rw-board"><div class="rw-hand" style="font-size:26px;text-align:center">Today's Specials</div><div class="rw-hand">Soup o' the day ... $5<br><small>(ask server!)</small></div><div class="rw-hand">BLT w/ fries ... $9.50</div><div class="rw-hand">Fish 'n' chips ... <s>$14</s> $11</div><div class="rw-hand">Kids' meal ... $6 <small>(under 12)</small></div><div class="rw-hand">Refills FREE ☕ · Sorry, cash only!</div></div>`, q: [['«w/» واتە؟', ['with', 'without', 'weekly'], 0], ['نرخی ئەمڕۆی Fish \'n\' chips؟', ['$11', '$14', '$25'], 0], ['دەتوانیت بە کارت پارە بدەیت؟', ['نەخێر، تەنها کاش', 'بەڵێ', 'تەنها بۆ منداڵ'], 0]] },
  { k: 'receipt', t: 'پسوولە', html: `<div class="rw-receipt"><div style="text-align:center"><b>FRESHMART #0472</b><br>04/12 14:32 · REG 3</div><hr><div>2 @ 1.99 BNNA ORG ........ 3.98</div><div>MLK 2% 1GAL ............... 4.49</div><div>BRD WW .................... 3.25</div><div>  CPN -0.50</div><hr><div>SUBTOTAL ............... 11.22</div><div>TAX 7% .................. 0.79</div><div><b>TOTAL .................. 12.01</b></div><div>VISA ****4417 ........... 12.01</div><div>CHANGE DUE .............. 0.00</div><hr><div style="text-align:center">RETURNS W/IN 30 DAYS W/ RCPT<br>*** THANK YOU ***</div></div>`, q: [['«BNNA ORG» چییە؟', ['مۆزی ئۆرگانیک', 'نانی سپی', 'شیر'], 0], ['«CPN -0.50» واتە؟', ['کۆپۆن، ٠.٥٠ داشکاندن', 'باج', 'پارەی گەڕاوە'], 0], ['دەتوانیت کاڵا بگەڕێنیتەوە؟', ['بەڵێ، تا ٣٠ ڕۆژ لەگەڵ پسوولە', 'نەخێر', 'تەنها بە کاش'], 0]] },
  { k: 'meds', t: 'لەیبڵی دەرمان', html: `<div class="rw-label"><b>Rx# 6629104</b> · Dr. K. PATEL<br><b>AMOXICILLIN 500MG CAP</b><br>TAKE 1 CAPSULE BY MOUTH 3 TIMES DAILY X 7 DAYS. TAKE WITH FOOD.<br><span class="rw-warn">⚠ MAY CAUSE DROWSINESS. DO NOT TAKE WITH ALCOHOL.</span><br>QTY: 21 · REFILLS: 0 · DISCARD AFTER 05/27</div>`, q: [['ڕۆژی چەند جار؟', ['٣ جار', 'یەک جار', '٧ جار'], 0], ['«Refills: 0» واتە؟', ['ناتوانیت بێ ڕەچەتەی نوێ دووبارە وەریبگریت', 'بەخۆڕاییە', 'پێویستی بە خواردن نییە'], 0], ['«drowsiness» واتە؟', ['خەواڵوویی', 'ئازاری سک', 'برسێتی'], 0]] },
  { k: 'fine', t: 'مەرجی وردی ڕیکلام', html: `<div class="rw-ad"><div style="font-size:30px;font-weight:900;color:#E11D48">50% OFF*</div><div style="font-size:18px;font-weight:800">BUY ONE GET ONE FREE!</div><div class="rw-fine">*Offer valid for new customers only. Excludes sale items and gift cards. Min. purchase $40. Cannot be combined with other offers. Expires 12/31. While supplies last. Terms apply.</div></div>`, q: [['ئەگەر پێشتر کڕیاریان بوویت، داشکاندنەکە بۆ تۆیە؟', ['نەخێر، تەنها بۆ کڕیاری نوێ', 'بەڵێ', 'تەنها بۆ گیفت کارت'], 0], ['لانیکەمی کڕین؟', ['$40', '$50', 'هیچ'], 0], ['«BOGO / Buy one get one free»؟', ['یەکێک بکڕە، یەکێکی تر بەخۆڕایی', 'هەموو شت نیوە نرخە', 'دوو بکڕە نرخی سێ'], 0]] },
  { k: 'meme', t: 'میمی سۆشیال میدیا', html: `<div class="rw-meme"><div class="rw-mt">ME: I'LL JUST WATCH ONE EPISODE</div><div style="font-size:64px;text-align:center;padding:16px 0">🛋️📺🌅</div><div class="rw-mt">ALSO ME AT 4AM: </div><div class="rw-post">@sarah_k: lmaooo this is literally me 💀 no cap</div><div class="rw-post">@mike22: the "one more episode" lie we all tell 😭</div></div>`, q: [['مانای میمەکە چییە؟', ['دەڵێی تەنها یەک ئەڵقە دەبینم، بەڵام هەتا بەیانی دەیبینیت', 'خەوت زووە', 'تەلەفزیۆن خراپە'], 0], ['«no cap» واتە؟', ['بە ڕاستی / درۆ ناکەم', 'کڵاو نییە', 'کۆتایی نییە'], 0], ['«literally me» واتە؟', ['ئەمە ڕێک منم (هەمان شت بۆ منیش ڕوودەدات)', 'من نووسیومە', 'وێنەی منە'], 0]] },
  { k: 'form', t: 'فۆرمی فەرمی', html: `<div class="rw-form"><b>APPLICATION FORM</b> — Please print in BLOCK CAPITALS. Use black ink.<div class="rw-f">Surname: ________ Given name(s): ________</div><div class="rw-f">DOB (DD/MM/YYYY): __/__/____ &nbsp; M / F / X (delete as appropriate)</div><div class="rw-f">Previous address (if less than 3 yrs at current address): ________</div><div class="rw-f">☐ Tick here if you do NOT wish to receive marketing emails.</div><div class="rw-fine">Incomplete applications will not be processed. Allow 4–6 weeks.</div></div>`, q: [['«Surname» چییە؟', ['ناوی خێزان (پاشناو)', 'ناوی یەکەم', 'نازناو'], 0], ['ئەگەر ئیمەیڵی ڕیکلامت ناوێت، چی دەکەیت؟', ['چوارگۆشەکە نیشانە دەکەیت', 'هیچ ناکەیت', 'ناوەکەت دەنووسیت'], 0], ['«Block capitals» واتە؟', ['هەموو پیتەکان گەورە بن', 'بە قەڵەمی ڕەش', 'بە دەستی چەپ'], 0]] },
  { k: 'bus', t: 'خشتەی پاس', html: `<div class="rw-table"><b>ROUTE 42 → CITY CTR</b> <span class="rw-small">(Mon–Fri exc. public hols)</span><table><tr><th>Stop</th><th>Dep</th><th>Dep</th><th>Dep</th></tr><tr><td>Park Rd</td><td>07:10</td><td>07:40</td><td>08:10*</td></tr><tr><td>Univ.</td><td>07:22</td><td>07:52</td><td>—</td></tr><tr><td>City Ctr</td><td>07:35</td><td>08:05</td><td>08:30</td></tr></table><div class="rw-small">* Express — does not stop at Univ. Sat/Sun: see Route 42S</div></div>`, q: [['پاسی ٨:١٠ لە زانکۆ ڕادەوەستێت؟', ['نەخێر، خێرایە (Express)', 'بەڵێ، ٨:٢٢', 'تەنها شەممە'], 0], ['ڕۆژی شەممە چی بکەیت؟', ['هێڵی 42S ببینە', 'هەمان کاتەکان', 'پاس نییە'], 0], ['«exc. public hols» واتە؟', ['جگە لە پشووە گشتییەکان', 'تەنها لە پشوودا', 'هەموو ڕۆژێک'], 0]] }
];
route('rwread', scr => {
  let i = 0, ok = 0, t0 = 0; const order = shuffle(CLUTTER.slice());
  const one = () => {
    if (i >= order.length) { addXP(10 + ok); confetti(); scr.innerHTML = topbar('🗞️ خوێندنەوەی جیهانی ڕاستەقینە') + `<div class="card hero center"><div style="font-size:48px">🗞️</div><b style="font-size:22px">${ok}/${order.reduce((a, x) => a + x.q.length, 0)}</b></div><button class="btn" id="ag">🔁</button>`; $('#ag').onclick = () => go('rwread', {}, { replace: true }); return; }
    const C = order[i]; let qi = 0; t0 = Date.now();
    scr.innerHTML = topbar('🗞️ ' + C.t, `<span class="chip">${i + 1}/${order.length}</span>`) + `${i === 0 ? '<div class="tip small">لە ژیانی ڕاستەقینەدا دەق پاک و گەورە نییە: تابلۆ، پسوولە، لەیبڵی دەرمان، مەرجی ورد و میم. خێرا بیخوێنەوە و وەڵام بدەرەوە.</div>' : ''}<div class="rw-wrap">${C.html}</div><div id="rq"></div>`;
    const ask = () => {
      if (qi >= C.q.length) { $('#rq').insertAdjacentHTML('beforeend', `<div class="small muted center" style="margin:8px">⏱️ ${Math.round((Date.now() - t0) / 1000)} چرکە</div><button class="btn" id="nx">داهاتوو ▶</button>`); $('#nx').onclick = () => { i++; one(); }; return; }
      const [q, o, a] = C.q[qi]; const sh = shuffle(o.map((x, k) => [x, k]));
      $('#rq').innerHTML = `<div class="small muted" style="margin:10px 4px 6px">${esc(q)}</div>${sh.map(([x, k]) => `<button class="choice" data-k="${k}">${esc(x)}</button>`).join('')}`;
      $$('#rq .choice').forEach(b => b.onclick = () => { const r = +b.dataset.k === a; if (r) ok++; sfx(r ? 'ok' : 'bad'); $$('#rq .choice').forEach(x => { x.onclick = null; if (+x.dataset.k === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); setTimeout(() => { qi++; ask(); }, 900); });
    };
    ask();
  };
  one();
});
