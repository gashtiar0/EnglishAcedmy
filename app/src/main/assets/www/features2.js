/* ===================== 10 MORE FEATURES ===================== */
const WORDLE_WORDS = ['apple', 'bread', 'chair', 'dream', 'earth', 'fruit', 'green', 'happy', 'house', 'juice', 'knife', 'laugh', 'money', 'night', 'ocean', 'phone', 'quiet', 'river', 'smile', 'table', 'train', 'water', 'world', 'young', 'beach', 'cloud', 'dance', 'heart', 'light', 'music', 'paper', 'plant', 'sleep', 'sweet', 'teach', 'watch', 'woman', 'write', 'brave', 'clean', 'drink', 'faith', 'glass', 'horse', 'learn', 'lemon', 'match', 'mouse', 'peace', 'pizza', 'queen', 'radio', 'salad', 'shirt', 'snake', 'space', 'storm', 'sugar', 'tiger', 'tooth', 'truck', 'visit', 'voice', 'wheel', 'bread', 'class', 'early', 'field', 'fresh', 'guest', 'hotel', 'image', 'level', 'lunch', 'month', 'north', 'party', 'price', 'reply', 'right', 'round', 'score', 'speak', 'story', 'study', 'think', 'today', 'tower', 'value', 'grape', 'honey', 'onion', 'chess', 'flame', 'glove', 'magic', 'novel', 'proud', 'shelf', 'sound', 'trust', 'uncle', 'wrist', 'zebra'].filter(w => /^[a-z]{5}$/.test(w));
const TWISTERS = [
  ['She sells seashells by the seashore.', 's و sh'], ['Peter Piper picked a peck of pickled peppers.', 'p'], ['How much wood would a woodchuck chuck if a woodchuck could chuck wood?', 'w'],
  ['Three thin thinkers thinking thick thoughts.', 'th'], ['Red lorry, yellow lorry.', 'r و l'], ['A big black bug bit a big black bear.', 'b'],
  ['Fred fed Ted bread, and Ted fed Fred bread.', 'f و d'], ['Very well, Vincent, we will visit Venice.', 'v و w'], ['I scream, you scream, we all scream for ice cream.', 'scr'],
  ['Six slippery snails slid slowly seaward.', 's و sl'], ['The thirty-three thieves thought that they thrilled the throne.', 'th'], ['Unique New York, you know you need unique New York.', 'n و y']
];
window.PHRASEBOOK = [
  ['🚨', 'فریاکەوتن', [['Help!', 'یارمەتی!'], ['Call the police!', 'پەیوەندی بە پۆلیسەوە بکە!'], ['I need a doctor.', 'پێویستم بە دکتۆرە.'], ['Where is the nearest hospital?', 'نزیکترین نەخۆشخانە لە کوێیە؟'], ['I lost my passport.', 'پاسپۆرتەکەم ون کردووە.'], ['Someone stole my bag.', 'کەسێک جانتاکەمی دزی.'], ['I\'m allergic to nuts.', 'هەستیاریم بە چەرەزات هەیە.'], ['Please call my family.', 'تکایە پەیوەندی بە خێزانەکەمەوە بکە.']]],
  ['✈️', 'فڕۆکەخانە', [['Where is the check-in desk?', 'مێزی تۆمارکردن لە کوێیە؟'], ['Is the flight on time?', 'گەشتەکە لە کاتی خۆیدایە؟'], ['Which gate is it?', 'کام دەروازەیە؟'], ['I have one bag to check.', 'یەک جانتام هەیە بۆ ناردن.'], ['Can I take this on the plane?', 'دەتوانم ئەمە ببەمە ناو فڕۆکە؟'], ['I missed my connecting flight.', 'گەشتی گواستنەوەکەم لەدەستچوو.'], ['Where can I get a taxi?', 'لە کوێ تاکسی بگرم؟'], ['Where is baggage claim?', 'شوێنی وەرگرتنی جانتا لە کوێیە؟']]],
  ['🏨', 'ئوتێل', [['I have a reservation.', 'حجزم هەیە.'], ['Do you have a room for tonight?', 'ژوورتان هەیە بۆ ئەمشەو؟'], ['What time is breakfast?', 'نانی بەیانی کاتژمێر چەندە؟'], ['What is the Wi-Fi password?', 'وشەی نهێنی وایفای چییە؟'], ['The air conditioner doesn\'t work.', 'سپلیتەکە کار ناکات.'], ['Could I have some extra towels?', 'دەتوانم خاولی زیاترم هەبێت؟'], ['What time is check-out?', 'کاتی دەرچوون کەیە؟'], ['Can you call me a taxi?', 'دەتوانیت تاکسییەکم بۆ بانگ بکەیت؟']]],
  ['🍽️', 'ڕێستۆرانت', [['A table for two, please.', 'مێزێک بۆ دوو کەس، تکایە.'], ['Can I see the menu?', 'دەتوانم لیستی خواردن ببینم؟'], ['What do you recommend?', 'چی پێشنیار دەکەیت؟'], ['I\'m vegetarian.', 'من ڕووەکخۆرم.'], ['No ice, please.', 'بێ سەهۆڵ، تکایە.'], ['Can I have the bill, please?', 'پسوولەکە، تکایە.'], ['It was delicious.', 'زۆر بەتام بوو.'], ['Is service included?', 'خزمەتگوزاری لەگەڵیدایە؟']]],
  ['🚕', 'تاکسی و ڕێگا', [['Take me to this address, please.', 'بمبە بۆ ئەم ناونیشانە، تکایە.'], ['How much is it to the city centre?', 'بۆ ناوەندی شار بە چەندە؟'], ['Please turn on the meter.', 'تکایە پێوەرەکە هەڵبکە.'], ['Stop here, please.', 'لێرە ڕابوەستە، تکایە.'], ['How far is it?', 'چەندە دوورە؟'], ['Can you wait for me?', 'دەتوانیت چاوەڕێم بکەیت؟'], ['I\'m lost. Can you help me?', 'ڕێم ون کردووە. دەتوانیت یارمەتیم بدەیت؟'], ['Is it within walking distance?', 'دەتوانم بە پێ بڕۆم؟']]],
  ['🛍️', 'بازاڕ و کڕین', [['How much is this?', 'ئەمە بە چەندە؟'], ['Do you have a smaller size?', 'قەبارەیەکی بچووکترت هەیە؟'], ['Can I pay by card?', 'دەتوانم بە کارت پارە بدەم؟'], ['That\'s too expensive.', 'زۆر گرانە.'], ['Can you give me a discount?', 'دەتوانیت داشکاندنم بۆ بکەیت؟'], ['I\'ll take it.', 'دەیبەم.'], ['Can I get a receipt?', 'پسوولەم دەدەیتێ؟'], ['I\'m just looking.', 'تەنها سەیر دەکەم.']]],
  ['💼', 'کار', [['Nice to meet you.', 'خۆشحاڵم بە ناسینت.'], ['Let me introduce myself.', 'با خۆمت پێ بناسێنم.'], ['Could you repeat that, please?', 'دەتوانیت دووبارەی بکەیتەوە، تکایە؟'], ['I\'ll send you an email.', 'ئیمەیڵێکت بۆ دەنێرم.'], ['What is the deadline?', 'دواوادەکە کەیە؟'], ['Let\'s schedule a meeting.', 'با کۆبوونەوەیەک دابنێین.'], ['I agree with your point.', 'لەگەڵ بۆچوونەکەت هاوڕام.'], ['Thank you for your time.', 'سوپاس بۆ کاتەکەت.']]]
];
const OPPOSITES = [['hot', 'cold', 'گەرم', 'سارد'], ['big', 'small', 'گەورە', 'بچووک'], ['happy', 'sad', 'دڵخۆش', 'دڵتەنگ'], ['fast', 'slow', 'خێرا', 'هێواش'], ['old', 'new', 'کۆن', 'نوێ'], ['rich', 'poor', 'دەوڵەمەند', 'هەژار'], ['early', 'late', 'زوو', 'درەنگ'], ['easy', 'difficult', 'ئاسان', 'سەخت'], ['open', 'close', 'کردنەوە', 'داخستن'], ['buy', 'sell', 'کڕین', 'فرۆشتن'],
  ['strong', 'weak', 'بەهێز', 'لاواز'], ['clean', 'dirty', 'پاک', 'پیس'], ['full', 'empty', 'پڕ', 'بەتاڵ'], ['light', 'dark', 'ڕووناک', 'تاریک'], ['cheap', 'expensive', 'هەرزان', 'گران'], ['remember', 'forget', 'لەبیرمان', 'لەبیرچوون'], ['win', 'lose', 'بردنەوە', 'دۆڕاندن'], ['always', 'never', 'هەمیشە', 'هەرگیز'], ['quiet', 'loud', 'بێدەنگ', 'بەدەنگ'], ['arrive', 'leave', 'گەیشتن', 'ڕۆیشتن'],
  ['safe', 'dangerous', 'سەلامەت', 'مەترسیدار'], ['polite', 'rude', 'بەڕێز', 'بێڕێز'], ['accept', 'refuse', 'قبووڵکردن', 'ڕەتکردنەوە'], ['increase', 'decrease', 'زیادبوون', 'کەمبوونەوە'], ['ancient', 'modern', 'کۆن', 'هاوچەرخ'], ['generous', 'stingy', 'بەخشندە', 'چرووک'], ['temporary', 'permanent', 'کاتی', 'هەمیشەیی'], ['ordinary', 'extraordinary', 'ئاسایی', 'نائاسایی'], ['optimistic', 'pessimistic', 'گەشبین', 'ڕەشبین'], ['innocent', 'guilty', 'بێتاوان', 'تاوانبار']];

/* 1. Wordle */
route('wordle', scr => {
  const day = Math.floor(Date.now() / 864e5); const daily = WORDLE_WORDS[day % WORDLE_WORDS.length];
  let target = daily, rows = [], cur = '', over = false, mode = 'daily';
  const kb = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
  function evalRow(g) { const res = Array(5).fill('b'), t = target.split(''); g.split('').forEach((c, i) => { if (c === t[i]) { res[i] = 'g'; t[i] = null; } }); g.split('').forEach((c, i) => { if (res[i] !== 'g') { const k = t.indexOf(c); if (k >= 0) { res[i] = 'y'; t[k] = null; } } }); return res; }
  function draw() {
    const keyState = {}; rows.forEach(r => r.g.split('').forEach((c, i) => { const s = r.e[i]; if (keyState[c] !== 'g') keyState[c] = s === 'g' ? 'g' : (s === 'y' || keyState[c] === 'y') ? 'y' : 'b'; }));
    scr.innerHTML = topbar('🟩 Wordle ئینگلیزی', `<button class="btn sm ghost" id="nw">${mode === 'daily' ? 'یاری ئازاد' : 'ڕۆژانە'}</button>`) +
      `<div class="tip small" style="margin-bottom:12px">وشەیەکی ٥ پیتی مەزەندە بکە لە ٦ هەوڵدا. 🟩 پیت و شوێن ڕاستە · 🟨 پیتەکە هەیە بەڵام لە شوێنێکی تر · ⬛ نییە</div>
      <div class="wd-grid">${Array.from({ length: 6 }, (_, r) => `<div class="wd-row">${Array.from({ length: 5 }, (_, c) => { const row = rows[r]; const ch = row ? row.g[c] : (r === rows.length ? cur[c] || '' : ''); return `<div class="wd-cell ${row ? 'st-' + row.e[c] : ch ? 'typed' : ''}">${ch.toUpperCase()}</div>`; }).join('')}</div>`).join('')}</div>
      <div id="wmsg" class="center" style="min-height:30px;margin:8px 0"></div>
      <div class="wd-kb">${kb.map((r, i) => `<div class="wd-kr">${i === 2 ? '<button data-k="enter" class="wide">ENTER</button>' : ''}${r.split('').map(c => `<button data-k="${c}" class="${keyState[c] ? 'st-' + keyState[c] : ''}">${c.toUpperCase()}</button>`).join('')}${i === 2 ? '<button data-k="del" class="wide">⌫</button>' : ''}</div>`).join('')}</div>`;
    $$('.wd-kb button').forEach(b => b.onclick = () => key(b.dataset.k));
    $('#nw').onclick = () => { mode = mode === 'daily' ? 'free' : 'daily'; target = mode === 'daily' ? daily : pick(WORDLE_WORDS); rows = []; cur = ''; over = false; draw(); };
    if (over) { const won = rows.length && rows[rows.length - 1].g === target; $('#wmsg').innerHTML = (won ? '🎉 <b>ئافەرین!</b> ' : '😕 وشەکە: ') + `<b class="en" style="color:var(--gold)">${target.toUpperCase()}</b> <button class="btn sm ghost" id="ws" style="display:inline-flex">🔊</button>`; $('#ws').onclick = () => go('word', { en: target }); }
  }
  function key(k) {
    if (over) return;
    if (k === 'del') cur = cur.slice(0, -1);
    else if (k === 'enter') {
      if (cur.length < 5) { toast('٥ پیت پێویستە'); return; }
      const e = evalRow(cur); rows.push({ g: cur, e }); speak(cur); cur = '';
      if (rows[rows.length - 1].g === target) { over = true; sfx('win'); confetti(); addXP(15 - rows.length); S.stats.games++; questProgress('game'); }
      else if (rows.length >= 6) { over = true; sfx('bad'); }
      else sfx('tick');
    } else if (cur.length < 5) cur += k;
    draw();
  }
  draw();
});

/* 2. Word scramble */
route('scramble', scr => {
  const pool = allWords().filter(w => /^[a-z]{4,9}$/.test(w.en)); let i = 0, score = 0; const list = shuffle(pool).slice(0, 10);
  function show() {
    if (i >= list.length) { addXP(5 + score * 2); S.stats.games++; questProgress('game'); confetti(); scr.innerHTML = topbar('🔀 وشەی تێکەڵ') + `<div class="center" style="padding-top:40px"><div class="mascot">🔀</div><h2>${score}/${list.length}</h2><button class="btn" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('scramble', {}, { replace: true }); return; }
    const w = list[i]; let letters = shuffle(w.en.split('')); if (letters.join('') === w.en) letters = letters.reverse(); const picked = [];
    const draw = () => {
      scr.innerHTML = topbar('🔀 وشەی تێکەڵ', `<span class="chip gold">${score}</span>`) + `<div class="pbar"><i style="width:${100 * i / list.length}%"></i></div>
        <div class="center" style="margin:24px 0 8px"><div style="font-size:64px">${w.e}</div><div style="font-size:20px">${esc(w.ku)}</div></div>
        <div class="tiles-ans" style="justify-content:center">${picked.map((k, n) => `<button class="wt" data-p="${n}">${letters[k].toUpperCase()}</button>`).join('')}</div>
        <div class="tiles-bank">${letters.map((c, k) => `<button class="wt ${picked.includes(k) ? 'used' : ''}" data-l="${k}">${c.toUpperCase()}</button>`).join('')}</div>
        <div class="row" style="margin-top:20px"><button class="btn ghost grow" id="hint">💡 یارمەتی</button><button class="btn grow" id="skip">تێپەڕاندن</button></div>`;
      $$('[data-l]').forEach(b => b.onclick = () => { picked.push(+b.dataset.l); sfx('tick'); if (picked.length === letters.length) check(); else draw(); });
      $$('[data-p]').forEach(b => b.onclick = () => { picked.splice(+b.dataset.p, 1); draw(); });
      $('#hint').onclick = () => speak(w.en, { slow: true });
      $('#skip').onclick = () => { toast(w.en); i++; show(); };
    };
    const check = () => { const g = picked.map(k => letters[k]).join(''); if (g === w.en) { score++; sfx('ok'); speak(w.en); srsAdd(w.en, w.ku); i++; setTimeout(show, 700); } else { sfx('bad'); vib(100); picked.length = 0; draw(); } };
    draw();
  }
  show();
});

/* 3. Spelling bee */
route('spelling', scr => {
  const pool = allWords().filter(w => /^[a-z]{3,12}$/.test(w.en)).concat(AWL.map(a => ({ en: a[0], ku: a[1], e: '🎓' }))); let i = 0, score = 0; const list = shuffle(pool).slice(0, 10);
  function show() {
    if (i >= list.length) { addXP(5 + score * 2); confetti(); scr.innerHTML = topbar('🐝 ڕێنووس (Spelling Bee)') + `<div class="center" style="padding-top:40px"><div class="mascot">🐝</div><h2>${score}/${list.length}</h2><button class="btn" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('spelling', {}, { replace: true }); return; }
    const w = list[i];
    scr.innerHTML = topbar('🐝 ڕێنووس (Spelling Bee)', `<span class="chip gold">${score}</span>`) + `<div class="pbar"><i style="width:${100 * i / list.length}%"></i></div>
      <div class="row" style="justify-content:center;gap:16px;margin-top:20px"><button class="speaker-big" id="sp">${ic('volume-2', 40)}</button><button class="slow-btn" id="sl">🐢</button></div>
      <div class="center muted">ماناکەی: <b style="color:var(--gold)">${esc(w.ku)}</b></div>
      <input id="in" class="en" style="margin-top:18px;text-align:center;font-size:24px;letter-spacing:3px" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type the word">
      <button class="btn" id="ok" style="margin-top:14px">پشکنین</button><div id="fb" class="center" style="margin-top:12px"></div>`;
    const say = s => speak(w.en, { slow: s }); setTimeout(() => say(false), 300);
    $('#sp').onclick = () => say(false); $('#sl').onclick = () => say(true);
    $('#ok').onclick = () => {
      const v = $('#in').value.trim().toLowerCase(), good = v === w.en.toLowerCase();
      if (good) score++; sfx(good ? 'ok' : 'bad');
      $('#fb').innerHTML = good ? '✅ <b class="en">' + w.en + '</b>' : `❌ ڕاست: <b class="en" style="letter-spacing:2px">${w.en.toUpperCase().split('').join(' ')}</b>`;
      speak(w.en.split('').join(', '), { rate: 0.9 });
      $('#ok').textContent = 'داهاتوو'; $('#ok').onclick = () => { i++; show(); };
    };
  }
  show();
});

/* 4. Numbers, prices, phone numbers, times */
route('numbers', scr => {
  let i = 0, score = 0;
  const gen = () => {
    const t = pick(['num', 'big', 'price', 'phone', 'year', 'time']);
    if (t === 'num') { const n = 11 + Math.floor(Math.random() * 89); return { say: String(n), ans: String(n), hint: 'ژمارە' }; }
    if (t === 'big') { const n = (1 + Math.floor(Math.random() * 98)) * 100 + Math.floor(Math.random() * 99); return { say: n.toLocaleString('en-US'), ans: String(n), hint: 'ژمارەی گەورە' }; }
    if (t === 'price') { const d = 1 + Math.floor(Math.random() * 300), c = Math.floor(Math.random() * 99); return { say: '$' + d + '.' + String(c).padStart(2, '0'), ans: d + '.' + String(c).padStart(2, '0'), hint: 'نرخ ($)' }; }
    if (t === 'phone') { const n = '07' + pick(['50', '70', '51', '71']) + ' ' + String(Math.floor(Math.random() * 900) + 100) + ' ' + String(Math.floor(Math.random() * 9000) + 1000); return { say: n.split('').join(' ').replace(/ {3}/g, ', '), ans: n.replace(/ /g, ''), hint: 'ژمارەی تەلەفۆن' }; }
    if (t === 'year') { const y = 1950 + Math.floor(Math.random() * 76); return { say: String(y), ans: String(y), hint: 'ساڵ' }; }
    const h = 1 + Math.floor(Math.random() * 12), m = pick([0, 5, 15, 20, 30, 45, 50]); return { say: h + ':' + String(m).padStart(2, '0'), ans: h + ':' + String(m).padStart(2, '0'), hint: 'کات (h:mm)' };
  };
  function show() {
    if (i >= 10) { addXP(5 + score * 2); confetti(); scr.innerHTML = topbar('🔢 ژمارە، نرخ و کات') + `<div class="center" style="padding-top:40px"><div class="mascot">🔢</div><h2>${score}/10</h2><button class="btn" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('numbers', {}, { replace: true }); return; }
    const q = gen();
    scr.innerHTML = topbar('🔢 ژمارە، نرخ و کات', `<span class="chip gold">${score}</span>`) + `<div class="pbar"><i style="width:${i * 10}%"></i></div><div class="tip small" style="margin-top:14px">کورد زۆر کێشەی هەیە لە تێگەیشتنی ژمارە بە ئینگلیزی. گوێ بگرە و بە ژمارە بینووسە.</div>
      <div class="row" style="justify-content:center;gap:16px;margin-top:16px"><button class="speaker-big" id="sp">${ic('volume-2', 40)}</button><button class="slow-btn" id="sl">🐢</button></div><div class="center" style="color:var(--gold);font-weight:700">${q.hint}</div>
      <input id="in" class="en" inputmode="decimal" style="margin-top:16px;text-align:center;font-size:26px" autocomplete="off"><button class="btn" id="ok" style="margin-top:14px">پشکنین</button><div id="fb" class="center" style="margin-top:12px"></div>`;
    const say = s => speak(q.say, { slow: s }); setTimeout(() => say(false), 300);
    $('#sp').onclick = () => say(false); $('#sl').onclick = () => say(true);
    $('#ok').onclick = () => { const v = $('#in').value.replace(/[\s,$]/g, '').replace(/^0+(?=\d)/, m => q.ans.startsWith('0') ? m : ''); const good = v === q.ans.replace(/[\s,$]/g, ''); if (good) score++; sfx(good ? 'ok' : 'bad'); $('#fb').innerHTML = good ? '✅' : `❌ <b class="en">${esc(q.say)}</b>`; $('#ok').textContent = 'داهاتوو'; $('#ok').onclick = () => { i++; show(); }; };
  }
  show();
});

/* 5. Tongue twisters */
route('twisters', scr => {
  scr.innerHTML = topbar('👅 زمانگیرە (Tongue Twisters)') + '<div class="tip" style="margin-bottom:12px">باشترین ڕاهێنان بۆ دەربڕین و خێرایی زمان! سەرەتا هێواش بیڵێ، پاشان خێراتر.</div>' +
    TWISTERS.map((t, k) => `<div class="card"><div class="en" style="font-size:18px;font-weight:600">${esc(t[0])}</div><div class="small muted">دەنگی: <span class="en">${t[1]}</span></div><div class="row" style="margin-top:10px"><button class="btn sm ghost" data-sl="${k}">🐢</button><button class="btn sm ghost" data-fa="${k}">⚡</button><button class="btn sm royal grow" data-mic="${k}">${ic('mic', 16)} بیڵێ</button></div><div class="heard" data-r="${k}" style="margin-top:8px"></div></div>`).join('');
  $$('[data-sl]').forEach(b => b.onclick = () => speak(TWISTERS[+b.dataset.sl][0], { slow: true }));
  $$('[data-fa]').forEach(b => b.onclick = () => speak(TWISTERS[+b.dataset.fa][0], { rate: 1.35 }));
  $$('[data-mic]').forEach(b => b.onclick = async () => { const k = +b.dataset.mic, t = TWISTERS[k][0], out = $(`[data-r="${k}"]`); out.textContent = '👂 ...'; const t0 = Date.now(); const r = await listen(); if (!r.ok) { out.textContent = speechErrText(r.err); return; } const bs = bestSim(t, r.alts), pct = Math.round(bs.score * 100), sec = ((Date.now() - t0) / 1000).toFixed(1); out.innerHTML = markWords(t, bs.text) + ` · <b>${pct}%</b> · ${sec}s`; sfx(pct >= 75 ? 'ok' : 'bad'); S.stats.speaks++; questProgress('speak'); if (pct >= 85) addXP(3); });
});

/* 6. Travel & emergency phrasebook */
route('phrasebook', (scr, p) => {
  let c = p.c || 0;
  const draw = () => {
    const cat = PHRASEBOOK[c];
    scr.innerHTML = topbar('🧳 ڕستەی گەشت و فریاکەوتن', `<button class="btn sm" id="pr">ڕاهێنان ▶</button>`) + `<div class="pill-tabs">${PHRASEBOOK.map((x, k) => `<button data-c="${k}" class="${k === c ? 'on' : ''}">${x[0]} ${x[1]}</button>`).join('')}</div>` +
      cat[2].map(x => `<div class="list-item"><button class="iconbtn" data-say="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div><button class="iconbtn" data-sv="${esc(x[0])}|${esc(x[1])}">${ic('bookmark', 18)}</button></div>`).join('') +
      '<div class="tip small" style="margin-top:10px">💡 ئەم ڕستانە بەبێ ئینتەرنێت کار دەکەن، لە گەشتدا بە کەڵکت دێن.</div>';
    $$('[data-c]').forEach(b => b.onclick = () => { c = +b.dataset.c; draw(); });
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    $$('[data-sv]').forEach(b => b.onclick = () => { const [e, k] = b.dataset.sv.split('|'); saveWord(e, k); });
    $('#pr').onclick = () => runSession(makeSet(cat[2].map(x => ({ en: x[0], ku: x[1] })), [], { sentences: 8, noMatch: true }), { xp: 10 });
  };
  draw();
});

/* 7. Speak the translation: see Kurdish, say it in English */
route('speaktr', scr => {
  const list = shuffle(allSentences(S.level).concat(PHRASEBOOK.flatMap(c => c[2].map(x => ({ en: x[0], ku: x[1] })))).filter(s => s.en.split(' ').length <= 9)).slice(0, 8);
  let i = 0, total = 0, alive = true;
  function show() {
    if (i >= list.length) { addXP(10); confetti(); scr.innerHTML = topbar('🗣️ وەرگێڕانی دەنگی') + `<div class="center" style="padding-top:40px"><div class="mascot">🗣️</div><div class="score" style="color:var(--gold)">${Math.round(total / list.length)}%</div><button class="btn" id="ag" style="margin-top:20px">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('speaktr', {}, { replace: true }); return; }
    const s = list[i];
    scr.innerHTML = topbar('🗣️ وەرگێڕانی دەنگی', `<span class="chip">${i + 1}/${list.length}</span>`) + `<div class="tip small">ڕستە کوردییەکە بخوێنەوە و ڕاستەوخۆ بە ئینگلیزی بیڵێ — وەک ئەوەی لە ڕاستیدا قسە دەکەیت.</div>
      <div class="card hero center" style="margin-top:14px"><div style="font-size:23px;font-weight:700">${esc(s.ku)}</div></div><button class="mic" id="mic">${ic('mic', 40)}</button><div class="heard" id="hd"></div><div id="ans"></div>
      <div class="row" style="margin-top:12px"><button class="btn ghost grow" id="sh">👁 وەڵام</button><button class="btn grow" id="nx">داهاتوو</button></div>`;
    $('#sh').onclick = () => { $('#ans').innerHTML = `<div class="card en center" style="font-size:18px">${tapWords(s.en)}</div>`; speak(s.en); };
    $('#nx').onclick = () => { i++; show(); };
    $('#mic').onclick = async () => { $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').classList.remove('on'); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const b = bestSim(s.en, r.alts), pct = Math.round(b.score * 100); total += pct; S.stats.speaks++; questProgress('speak'); sfx(pct >= 65 ? 'ok' : 'bad'); $('#hd').innerHTML = `<span class="en">${esc(b.text)}</span> · <b>${pct}%</b>`; $('#ans').innerHTML = `<div class="card en center" style="font-size:18px">✓ ${markWords(s.en, b.text)}</div>`; };
  }
  show();
  return () => { alive = false; };
});

/* 8. Opposites */
route('opposites', scr => {
  const list = shuffle(OPPOSITES).slice(0, 10); let i = 0, score = 0;
  function show() {
    if (i >= list.length) { addXP(5 + score * 2); confetti(); scr.innerHTML = topbar('↔️ دژەواتا') + `<div class="center" style="padding-top:40px"><div class="mascot">↔️</div><h2>${score}/${list.length}</h2><button class="btn" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('opposites', {}, { replace: true }); return; }
    const [a, b, ka, kb] = list[i]; const flip = Math.random() > .5; const q = flip ? b : a, ans = flip ? a : b, kq = flip ? kb : ka, kans = flip ? ka : kb;
    const opts = shuffle([ans, ...shuffle(OPPOSITES.flat().filter((x, k) => k % 4 < 2 && x !== ans && x !== q)).slice(0, 3)]);
    scr.innerHTML = topbar('↔️ دژەواتا (Opposites)', `<span class="chip gold">${score}</span>`) + `<div class="pbar"><i style="width:${i * 10}%"></i></div><div class="card hero center" style="margin-top:16px"><div class="small" style="opacity:.8">پێچەوانەی ئەمە چییە؟</div><div class="disp" style="font-size:36px;font-weight:800">${q}</div><div>${kq}</div></div>` +
      `<div class="grid2">${opts.map(o => `<button class="choice en" style="text-align:center">${o}</button>`).join('')}</div><button class="btn royal" id="say" style="margin-top:6px">${ic('mic', 18)} یان بە دەنگ بیڵێ</button><div class="heard" id="hd"></div>`;
    speak(q);
    const done = ok => { $$('.choice').forEach(x => { x.onclick = null; if (x.textContent === ans) x.classList.add('right'); }); if (ok) score++; sfx(ok ? 'ok' : 'bad'); speak(q + ', ' + ans); $('#hd').innerHTML = `<b class="en">${q} ↔ ${ans}</b> · ${kq} ↔ ${kans}`; srsAdd(ans, kans); setTimeout(() => { i++; show(); }, 1600); };
    $$('.choice').forEach(x => x.onclick = () => { if (x.textContent !== ans) x.classList.add('wrong'); done(x.textContent === ans); });
    $('#say').onclick = async () => { const r = await listen(); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } done(r.alts.some(t => norm(t).split(' ').includes(ans))); };
  }
  show();
});

/* 9. Podcast: dialogues and stories played back-to-back with real male/female voices */
route('podcast', scr => {
  const eps = UNITS.map(u => ({ t: u.title, lv: u.level, icon: u.icon, who: u.who, lines: u.d.map(l => [l[0], l[1], l[2]]) }))
    .concat(STORIES.map(s => ({ t: s.title, lv: s.level, icon: s.icon, who: ['Ayla'], lines: s.lines.map(l => [0, l[0], l[1]]) })));
  let ep = Math.max(0, eps.findIndex(e => e.lv === S.level)), li = 0, playing = false, alive = true, rate = S.rate || 0.95, showKu = true;
  const draw = () => {
    const e = eps[ep], l = e.lines[li] || e.lines[0];
    scr.innerHTML = topbar('🎙️ پۆدکاستی ئینگلیزی') + `<div class="card hero center"><div style="font-size:54px">${e.icon}</div><div class="small" style="opacity:.8"><span class="en">${e.lv}</span> · ئەڵقەی ${ep + 1}/${eps.length}</div><div style="font-size:21px;font-weight:800">${esc(e.t)}</div>
      <div class="row" style="justify-content:center;gap:12px;margin-top:14px">${e.who.map((w, k) => `<div class="tutor-head ${playing && l[0] === k ? 'talk' : ''}" style="width:58px;height:58px">${charSVG(w)}</div>`).join('')}</div>
      <div class="pbar" style="margin-top:14px;height:6px"><i style="width:${100 * li / e.lines.length}%"></i></div></div>
      <div class="card center" style="min-height:120px"><div class="small" style="color:var(--gold)">${esc(e.who[l[0]] || '')}</div><div class="en" style="font-size:20px;font-weight:600">${tapWords(l[1])}</div>${showKu ? `<div class="muted" style="margin-top:6px">${esc(l[2])}</div>` : ''}</div>
      <div class="row" style="justify-content:center;gap:14px;direction:ltr"><button class="iconbtn" id="pv">${ic('rewind', 20)}</button><button class="mic" id="pl" style="width:80px;height:80px;margin:6px 0">${ic(playing ? 'pause' : 'play', 34)}</button><button class="iconbtn" id="nx">${ic('skip-forward', 20)}</button></div>
      <div class="row" style="justify-content:center;gap:8px;margin-top:8px"><div class="seg" id="rt">${[[0.75, '0.75×'], [0.95, '1×'], [1.2, '1.25×']].map(r => `<button data-v="${r[0]}" class="${rate == r[0] ? 'on' : ''} en">${r[1]}</button>`).join('')}</div><button class="btn sm ghost" id="ku">${showKu ? 'کوردی ✓' : 'کوردی ✗'}</button></div>
      <div class="section-title">${ic('list-checks', 18)} ئەڵقەکان</div>${eps.map((x, k) => `<div class="list-item tap" data-e="${k}" style="${k === ep ? 'border-color:var(--gold)' : ''}"><div style="font-size:24px">${x.icon}</div><div class="main"><b>${esc(x.t)}</b><div class="small muted en">${x.lv} · ${x.lines.length} lines</div></div></div>`).join('')}`;
    $('#pl').onclick = () => { playing = !playing; if (playing) play(); else stopSpeak(); draw(); };
    $('#pv').onclick = () => { stopSpeak(); li = Math.max(0, li - 1); if (playing) play(); else draw(); };
    $('#nx').onclick = () => { stopSpeak(); ep = (ep + 1) % eps.length; li = 0; if (playing) play(); else draw(); };
    $$('#rt button').forEach(b => b.onclick = () => { rate = +b.dataset.v; draw(); });
    $('#ku').onclick = () => { showKu = !showKu; draw(); };
    $$('[data-e]').forEach(b => b.onclick = () => { stopSpeak(); ep = +b.dataset.e; li = 0; playing = true; play(); });
  };
  let runId = 0;
  async function play() {
    const my = ++runId;
    while (alive && playing && my === runId) {
      const e = eps[ep]; if (li >= e.lines.length) { li = 0; ep = (ep + 1) % eps.length; addXP(3); await sleep(900); continue; }
      draw(); const l = e.lines[li];
      await speak(l[1], { rate, gender: voiceFor(e.who, l[0]) });
      if (!alive || my !== runId || !playing) return;
      li++; await sleep(450);
    }
  }
  draw();
  return () => { alive = false; playing = false; stopSpeak(); };
});

/* 10. Personal notebook */
route('notebook', scr => {
  S.notes = S.notes || [];
  const draw = () => {
    scr.innerHTML = topbar('📒 دەفتەری تێبینی') + `<div class="card"><textarea id="nt" rows="3" class="en" placeholder="Write a word, a sentence, or something you heard today..."></textarea><input id="nk" placeholder="مانا بە کوردی (ئارەزوومەندانە)" style="margin-top:8px"><div class="row" style="margin-top:10px"><button class="btn grow" id="add">${ic('check', 18)} پاشەکەوت</button><button class="btn ghost sm" id="tr">${ic('languages', 18)}</button></div></div>` +
      (S.notes.length ? S.notes.map((n, k) => `<div class="list-item"><button class="iconbtn" data-say="${k}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(n.en)}</div>${n.ku ? `<div class="ku">${esc(n.ku)}</div>` : ''}<div class="small muted">${n.d}</div></div><button class="iconbtn" data-del="${k}">🗑</button></div>`).join('') + `<button class="btn ghost" id="pr" style="margin-top:8px">${ic('target', 18)} ڕاهێنان لەسەر تێبینییەکانم</button>` : '<div class="center muted" style="margin-top:20px">هەر شتێکی نوێت فێربوو، لێرە بینووسە 📝</div>');
    $('#add').onclick = () => { const en = $('#nt').value.trim(); if (!en) return; S.notes.unshift({ en, ku: $('#nk').value.trim(), d: today() }); srsAdd(en, $('#nk').value.trim()); addXP(2); save(); draw(); };
    $('#tr').onclick = async () => { const en = $('#nt').value.trim(); if (!en) return; if (!online()) { toast('📡 وەرگێڕان ئینتەرنێتی پێویستە'); return; } $('#nk').value = '...'; $('#nk').value = (await translate(en)) || ''; };
    $$('[data-say]').forEach(b => b.onclick = () => speak(S.notes[+b.dataset.say].en));
    $$('[data-del]').forEach(b => b.onclick = () => { S.notes.splice(+b.dataset.del, 1); save(); draw(); });
    if ($('#pr')) $('#pr').onclick = () => { const it = S.notes.filter(n => n.ku).map(n => ({ en: n.en, ku: n.ku })); if (it.length < 2) { toast('بۆ ڕاهێنان لانیکەم ٢ تێبینی بە مانای کوردی پێویستە'); return; } runSession(makeSet(it.filter(x => x.en.includes(' ')), it.filter(x => !x.en.includes(' ')), { sentences: 6, words: 6, noMatch: it.length < 4 }), { xp: 8 }); };
  };
  draw();
});
