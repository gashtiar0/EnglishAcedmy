/* ===================== SMART COACHES =====================
   1) Kurdish-L1 mistake coach   2) Social & cultural tone coach   3) Connected-speech decoder */

/* ---------- 1. Kurdish mistake categories ---------- */
const L1CATS = {
  gender: ['⚧️', 'he / she / his / her', 'لە کوردیدا «ئەو» بۆ نێر و مێ یەکە، بۆیە کورد he و she تێکەڵ دەکات.'],
  be: ['🟢', 'am / is / are', 'لە کوردیدا «ـە، ـم» دەلکێت بە وشەکەوە؛ لە ئینگلیزیدا فرمانی be جیا دەنووسرێت یان زیادە دادەنرێت.'],
  order: ['🧱', 'ڕیزبەندی ڕستە', 'کوردی فرمان دەخاتە کۆتایی (SOV)، ئینگلیزی دوای بکەر (SVO).'],
  article: ['🔤', 'a / an / the', 'کوردی «ـێک / ـەکە» بەکاردێنێت؛ ئینگلیزی وشەی جیای هەیە.'],
  s3: ['✳️', 'he/she + s', 'لەگەڵ he/she/it فرمان s وەردەگرێت: She works.'],
  literal: ['🔁', 'وەرگێڕانی وشەبەوشە', 'دەستەواژەی کوردی وشەبەوشە وەرگێڕدرێت: «گڵۆپ بکەرەوە» ← open the light ❌'],
  tense: ['⏳', 'کات و فرمانی یاریدەدەر', 'did + فرمانی سادە، for/since، can/must بێ to.'],
  prep: ['📍', 'پێشبەند (to, at, in...)', 'married to، listen to، explain to me، on Monday.'],
  plural: ['🔢', 'کۆ و ناژمێردراو', 'information، advice بێ s؛ people + are.'],
  question: ['❓', 'ڕیزبەندی پرسیار', 'لە پرسیاردا do/does/can دەچێتە پێش بکەر: Where do you live?']
};
// category for each rule in MISTAKES (same order)
const MISTAKE_CAT = ['be', 'be', 'literal', 'literal', 'be', 'tense', 'literal', 'plural', 'plural', 'prep', 'prep', 'prep', 'tense', 'literal', 'literal', 'prep', 's3', 'order', 'question', 'article', 'tense', 'question', 'literal', 'be', 'plural', 'literal', 'tense'];
// extra detectors specific to Kurdish speakers
const EXTRA_RULES = [
  [/\b(i|you|we|they|he|she|it)\s+(happy|sad|tired|hungry|thirsty|busy|ready|sick|late|student|teacher|doctor|engineer|from|here|there|fine|married|single|angry|worried|sure|sorry|okay)\b/i, 'be', 'I happy / She from...', 'I am happy / She is from...', 'فرمانی be (am/is/are) ونە.'],
  [/\bmy (sister|mother|mom|wife|daughter|girlfriend|aunt|grandmother)\b[^.?!]*\b(he|his|him)\b/i, 'gender', 'my sister... he', 'my sister... she / her', 'بۆ ئافرەت she / her بەکاربهێنە.'],
  [/\bmy (brother|father|dad|husband|son|boyfriend|uncle|grandfather)\b[^.?!]*\b(she|her)\b/i, 'gender', 'my brother... she', 'my brother... he / his', 'بۆ پیاو he / his بەکاربهێنە.'],
  [/\b(close|open) the (tv|television|radio|computer|phone|ac|air conditioner)\b/i, 'literal', 'close the TV', 'turn off the TV', 'بۆ ئامێر turn on / turn off.'],
  [/\b(take|took) (a )?decision\b/i, 'literal', 'take a decision', 'make a decision', 'لە ئینگلیزی ئەمریکیدا make a decision باوە.'],
  [/\bin the (morning|evening|night) time\b/i, 'literal', 'in the night time', 'at night', 'at night / in the evening.'],
  [/\bi am (live|work|study|like|want|know|go)\b/i, 'be', 'I am live in Erbil', 'I live in Erbil', 'am لەگەڵ فرمانی سادە بەکارناهێنرێت.'],
  [/\b(he|she) (don't)\b/i, 's3', 'She don\'t', 'She doesn\'t', 'لەگەڵ he/she: doesn\'t.'],
  [/\bwhy you\b/i, 'question', 'Why you are late?', 'Why are you late?', 'لە پرسیاردا are/do پێش بکەر دێت.']
];
function checkText(t) {
  const out = [];
  MISTAKES.forEach(([re, w, r, k], i) => { const m = t.match(new RegExp(re, 'i')); if (m) out.push({ found: m[0], w, r, k, cat: MISTAKE_CAT[i] || 'literal' }); });
  for (const [re, cat, w, r, k] of EXTRA_RULES) { const m = t.match(re); if (m && !out.some(o => o.found.toLowerCase() === m[0].toLowerCase())) out.push({ found: m[0], w, r, k, cat }); }
  if (/^[a-z]/.test(t.trim())) out.push({ found: t.trim().split(' ')[0], w: 'پیتی گەورە', r: 'Capital letter', k: 'ڕستە بە پیتی گەورە دەست پێدەکات.' });
  if (/\bi\b/.test(t)) out.push({ found: 'i', w: 'i', r: 'I', k: 'I (من) هەمیشە بە گەورە دەنووسرێت.' });
  out.filter(o => o.cat).forEach(o => logL1(o.cat, o.found));
  return out;
}
function logL1(cat, example, ok) {
  S.l1 = S.l1 || {}; const c = S.l1[cat] || (S.l1[cat] = { err: 0, ok: 0, ex: [] });
  if (ok) c.ok++; else { c.err++; if (example) { c.ex.unshift(example); c.ex = [...new Set(c.ex)].slice(0, 5); } }
  save();
}
function l1Weakness() {
  return Object.keys(L1CATS).map(k => { const c = (S.l1 || {})[k] || { err: 0, ok: 0, ex: [] }; const total = c.err + c.ok; const w = total ? c.err / total : .5; return { k, err: c.err, ok: c.ok, w: total < 3 ? Math.max(w, c.err ? .6 : .4) : w, ex: c.ex }; }).sort((a, b) => b.w - a.w || b.err - a.err);
}
const L1DRILLS = {
  gender: [['My sister is a teacher. ___ is very smart.', ['She', 'He', 'It']], ['My father works in a bank. ___ starts at 8.', ['He', 'She', 'It']], ['Sara lost ___ phone yesterday.', ['her', 'his', 'its']], ['Ahmed called ___ mother.', ['his', 'her', 'its']], ['This is my new car. ___ is very fast.', ['It', 'She', 'He']], ['My grandmother is 80, but ___ still walks every day.', ['she', 'he', 'it']], ['My brother and ___ wife live in Duhok.', ['his', 'her', 'their']], ['Lana loves ___ job at the hospital.', ['her', 'his', 'its']]],
  be: [['I ___ tired today.', ['am', '—', 'is']], ['She ___ a doctor.', ['is', '—', 'are']], ['They ___ from Kirkuk.', ['are', '—', 'is']], ['We ___ ready.', ['are', '—', 'is']], ['کامیان دروستە؟', ['He is very happy.', 'He very happy.', 'He happy is.']], ['کامیان دروستە؟', ['I agree with you.', 'I am agree with you.', 'I agreeing with you.']], ['کامیان دروستە؟', ['I live in Erbil.', 'I am live in Erbil.', 'I living in Erbil.']], ['کامیان دروستە؟', ['She is working now.', 'She is work now.', 'She working now.']]],
  order: [['کامیان دروستە؟ (من نان دەخۆم)', ['I eat bread.', 'I bread eat.', 'Bread I eat.']], ['کامیان دروستە؟ (ئەو کتێبێک دەخوێنێتەوە)', ['She is reading a book.', 'She a book is reading.', 'She reading is a book.']], ['کامیان دروستە؟ (زۆرم پێ خۆشە)', ['I really like it.', 'I very like it.', 'I like very it.']], ['کامیان دروستە؟ (چوومە بازاڕ)', ['I went to the market.', 'I to the market went.', 'To the market I went.']], ['کامیان دروستە؟', ['I always drink tea.', 'I drink always tea.', 'Always I tea drink.']], ['کامیان دروستە؟', ['She speaks English very well.', 'She speaks very well English.', 'She very well speaks English.']]],
  article: [['I want ___ apple.', ['an', 'a', '—']], ['She is ___ engineer.', ['an', '—', 'the']], ['___ life is beautiful.', ['—', 'The', 'A']], ['Can you close ___ door, please? (دەرگاکە)', ['the', 'a', '—']], ['I saw ___ dog. ___ dog was black.', ['a / The', 'the / A', '— / —']], ['He plays ___ football every Friday.', ['—', 'the', 'a']]],
  s3: [['She ___ in a bank.', ['works', 'work', 'working']], ['He ___ coffee every morning.', ['drinks', 'drink', 'drinking']], ['My mother ___ two languages.', ['speaks', 'speak', 'speaking']], ['___ he live in Erbil?', ['Does', 'Do', 'Is']], ['She ___ like fish.', ['doesn\'t', 'don\'t', 'not']], ['It ___ a lot in winter.', ['rains', 'rain', 'raining']]],
  literal: [['«گڵۆپەکە داگیرسێنە»', ['Turn on the light.', 'Open the light.', 'Fire the light.']], ['«تەمەنم ٢٥ ساڵە»', ['I\'m 25 years old.', 'I have 25 years.', 'My age has 25.']], ['«وێنەیەک بگرە»', ['Take a photo.', 'Make a photo.', 'Catch a photo.']], ['«خۆشحاڵم بە ناسینت»', ['Nice to meet you.', 'I am happy with knowing you.', 'Happy for your knowing.']], ['«سەرت خۆش بێت» (بۆ پرسە)', ['I\'m sorry for your loss.', 'Let your head be happy.', 'Your head is happy.']], ['«دەستت خۆش بێت»', ['Thanks a lot! / Well done!', 'Let your hand be happy.', 'Your hand is nice.']], ['«تەلەفزیۆنەکە بکوژێنەوە»', ['Turn off the TV.', 'Close the TV.', 'Kill the TV.']], ['«بڕیارێکم دا»', ['I made a decision.', 'I gave a decision.', 'I did a decision.']]],
  tense: [['I didn\'t ___ him yesterday.', ['see', 'saw', 'seen']], ['I have lived here ___ 5 years.', ['for', 'since', 'from']], ['She ___ to Turkey last summer.', ['went', 'goes', 'has gone']], ['Yesterday I ___ very tired.', ['was', 'am', 'were']], ['I ___ swim. (ناتوانم)', ['can\'t', 'don\'t can', 'not can']], ['You must ___ now.', ['go', 'to go', 'going']]],
  prep: [['She is married ___ a doctor.', ['to', 'with', 'by']], ['I like listening ___ music.', ['to', '—', 'at']], ['Can you explain it ___ me?', ['to', '—', 'for']], ['See you ___ Monday.', ['on', 'in', 'at']], ['I was born ___ 1995.', ['in', 'on', 'at']], ['We discussed ___ the plan.', ['—', 'about', 'on']]],
  plural: [['I need some ___.', ['information', 'informations', 'an information']], ['People ___ very friendly here.', ['are', 'is', 'be']], ['Can you give me some ___?', ['advice', 'advices', 'an advice']], ['There are three ___ in the room.', ['children', 'childs', 'child']], ['The news ___ good today.', ['is', 'are', 'were']], ['How much ___ do you have?', ['money', 'moneys', 'a money']]],
  question: [['کامیان دروستە؟', ['How can I help you?', 'How I can help you?', 'How help I can you?']], ['کامیان دروستە؟', ['What does this mean?', 'What mean this?', 'What this mean?']], ['کامیان دروستە؟', ['Where do you live?', 'Where you live?', 'Where you are live?']], ['کامیان دروستە؟', ['Why are you late?', 'Why you are late?', 'Why you late?']], ['کامیان دروستە؟', ['What time does the bus leave?', 'What time the bus leaves?', 'What time leaves bus?']], ['کامیان دروستە؟', ['Can you help me?', 'You can help me?', 'Can help you me?']]]
};
function drillItem(cat, d) {
  const isPick = d[0].startsWith('کامیان') || d[0].startsWith('«');
  return { type: 'mcq', q: isPick ? (d[0].startsWith('«') ? 'بە ئینگلیزی چۆن دەڵێیت؟' : 'کامیان دروستە؟') : L1CATS[cat][1], sub: d[0].startsWith('«') ? d[0] : (d[0].startsWith('کامیان') ? d[0].replace('کامیان دروستە؟', '').trim() : ''), en: isPick ? '' : d[0], choices: shuffle(d[1].slice()), answer: d[1][0], enChoices: true, ku: L1CATS[cat][2], l1: cat };
}
route('l1coach', scr => {
  const ws = l1Weakness(); const tested = Object.keys(S.l1 || {}).length;
  scr.innerHTML = topbar('🎯 ڕاهێنەری هەڵەی کوردانە') + `<div class="card hero"><b style="font-size:18px">تەنها لەسەر خاڵە لاوازەکانی خۆت</b><div class="small" style="opacity:.9;margin-top:4px">هەڵەکانت لە نووسین، چات، قسەکردن و تاقیکردنەوەکاندا خۆکارانە تۆمار دەکرێن. ئەم بەشە دەزانێت کام هەڵەی کوردانە زۆرتر دەکەیت و ڕاهێنانت لەسەر هەمان خاڵ پێدەکات.</div></div>
    ${tested < 3 ? `<button class="btn" id="diag">${ic('gauge', 20)} تاقیکردنەوەی دەستپێک (٢ خولەک)</button>` : `<button class="btn" id="train">${ic('target', 20)} ڕاهێنان لەسەر ٣ لاوازترین خاڵ</button><button class="btn ghost" id="diag" style="margin-top:8px">${ic('gauge', 18)} تاقیکردنەوەی دووبارە</button>`}
    <div class="section-title">${ic('chart-column', 18)} نەخشەی هەڵەکانت</div>
    ${ws.map(w => { const C = L1CATS[w.k]; const pct = Math.round(100 * (1 - w.w)); return `<div class="card l1row tap" data-k="${w.k}" style="padding:12px 14px"><div class="row"><div style="font-size:24px">${C[0]}</div><div class="grow"><b class="en">${C[1]}</b><div class="pbar" style="height:7px;margin-top:6px"><i style="width:${pct}%;background:${pct < 50 ? 'linear-gradient(90deg,#F43F5E,#FB923C)' : pct < 75 ? 'linear-gradient(90deg,#F59E0B,#FDE047)' : ''}"></i></div></div><div class="small muted en">${w.err ? '✗' + w.err : ''} ${w.ok ? '✓' + w.ok : ''}</div></div>${w.ex.length ? `<div class="small en" style="color:var(--bad);margin-top:6px">${w.ex.slice(0, 3).map(esc).join(' · ')}</div>` : ''}</div>`; }).join('')}`;
  const run = cats => {
    const items = shuffle(cats.flatMap((c, i) => shuffle(L1DRILLS[c]).slice(0, i === 0 ? 4 : 3).map(d => drillItem(c, d))));
    runSession(items, { xp: 15, doneTitle: 'ڕاهێنانی تایبەت تەواو بوو', onDone: () => back() });
  };
  $('#diag').onclick = () => { const items = shuffle(Object.keys(L1DRILLS).flatMap(c => shuffle(L1DRILLS[c]).slice(0, 1).map(d => drillItem(c, d)))); runSession(items, { xp: 10, doneTitle: 'نەخشەی هەڵەکانت ئامادەیە', onDone: () => back() }); };
  if ($('#train')) $('#train').onclick = () => run(ws.slice(0, 3).map(w => w.k));
  $$('.l1row').forEach(r => r.onclick = () => sheet(`<div style="font-size:34px">${L1CATS[r.dataset.k][0]}</div><b class="en" style="font-size:19px">${L1CATS[r.dataset.k][1]}</b><div style="margin:10px 0">${esc(L1CATS[r.dataset.k][2])}</div><button class="btn" id="one">ڕاهێنان لەسەر ئەم خاڵە</button>`, sh => { $('#one', sh).onclick = () => { closeSheet(); runSession(shuffle(L1DRILLS[r.dataset.k]).map(d => drillItem(r.dataset.k, d)), { xp: 10 }); }; }));
});

/* ---------- 2. Social & cultural tone coach ---------- */
const TONE_CTX = { friend: ['😄', 'هاوڕێ'], boss: ['👔', 'بەڕێوەبەر / کار'], stranger: ['🧑‍💼', 'کەسێکی نەناسراو / خزمەتگوزاری'], email: ['📧', 'ئیمەیڵی فەرمی'] };
const IMPERATIVE = /^(give|send|tell|bring|show|call|open|close|come|wait|fix|do|make|check|write|help|get|put|take|answer|reply|explain|move|stop)\b/i;
function toneAnalyze(t, ctx) {
  const s = t.trim(), low = s.toLowerCase(), issues = [], better = [];
  const formal = ctx === 'boss' || ctx === 'email' || ctx === 'stranger';
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
  if (formal && IMPERATIVE.test(s) && !/please/i.test(s)) { issues.push(['😠', 'زۆر ڕاستەوخۆ / فەرمانئامێز', 'دەستپێکردن بە فرمان (Send me...) لە ئینگلیزیدا وەک فەرمان دەردەکەوێت.']); better.push('Could you ' + s.replace(/[.!]+$/, '').replace(/^(\w)/, m => m.toLowerCase()) + ', please?'); }
  if (/\bi want\b/i.test(s) && formal) { issues.push(['😠', 'I want توندە', 'بۆ داواکردن I\'d like یان Could I have... نەرمترە.']); better.push(s.replace(/\bI want\b/i, 'I\'d like')); }
  if (/\byou are wrong\b|\byou\'re wrong\b/i.test(s)) { issues.push(['😠', 'ڕاستەوخۆ هەڵەگرتن', 'ئینگلیزەکان ناکۆکی نەرم دەکەنەوە.']); better.push('I see it a bit differently.', 'I\'m not sure that\'s quite right.'); }
  if (/^no[.!]?$/i.test(s)) { issues.push(['😐', 'زۆر کورت و وشک', '«No» بە تەنها ساردە.']); better.push(formal ? 'I\'m afraid I can\'t.' : 'Nah, I can\'t, sorry!'); }
  if (/^what\??$/i.test(s)) { issues.push(['😐', 'بێڕێز دەردەکەوێت', '«What?» بە تەنها وەک تووڕەیی دەبیسترێت.']); better.push(formal ? 'Sorry, could you repeat that, please?' : 'Sorry, what was that?'); }
  if (ctx === 'friend' && /\bi am fine,? thank you,? and you\b/i.test(s)) { issues.push(['🤖', 'ڕۆبۆتی / کتێبی', 'ئەم ڕستەیە لە کتێبی قوتابخانەیە؛ هاوڕێکان وا قسە ناکەن.']); better.push('Not bad! You?', 'Pretty good, thanks! How about you?'); }
  if (ctx === 'friend' && /\b(i would like to inform you|kindly|dear friend|respected|i am writing to|furthermore|moreover)\b/i.test(s)) { issues.push(['👔', 'زۆر فەرمی بۆ هاوڕێ', 'لەگەڵ هاوڕێ ئەمانە وەک نامەی حکومی دەردەکەون.']); better.push(s.replace(/i would like to inform you( that)?/i, 'just so you know,').replace(/\bkindly\b/i, 'please').replace(/dear friend,?/i, 'Hey!').replace(/\b(furthermore|moreover)\b/i, 'also')); }
  if (ctx === 'friend' && /^(hello|good (morning|afternoon|evening))[,.!]/i.test(s) && s.split(' ').length > 6) { issues.push(['🤖', 'دەستپێکی فەرمی', 'بۆ هاوڕێ Hey / Hi باشترە.']); better.push(s.replace(/^(hello|good (morning|afternoon|evening))/i, 'Hey')); }
  if (formal && /\b(hey|yo|gonna|wanna|gotta|yeah|lol|bro|dude|u|ur|pls|thx|ok bro|sup)\b/i.test(s)) { issues.push(['🧢', 'زۆر ناڕەسمی', 'ئەم وشانە بۆ هاوڕێن، نەک بۆ بەڕێوەبەر یان ئیمەیڵی فەرمی.']); better.push(s.replace(/\bhey\b/i, 'Hello').replace(/\bgonna\b/gi, 'going to').replace(/\bwanna\b/gi, 'want to').replace(/\bgotta\b/gi, 'have to').replace(/\byeah\b/gi, 'yes').replace(/\bu\b/gi, 'you').replace(/\bur\b/gi, 'your').replace(/\bpls\b/gi, 'please').replace(/\bthx\b/gi, 'thank you').replace(/\s*\b(lol|bro|dude)\b/gi, '')); }
  if (/\bkindly do the needful\b/i.test(s) || /\brespected sir\b/i.test(s)) { issues.push(['🕰️', 'کۆن و نامۆ', 'ئەم دەستەواژانە لە ئینگلیزی ئەمڕۆدا بەکارناهێنرێن.']); better.push(s.replace(/kindly do the needful/i, 'could you please take care of this').replace(/respected sir/i, 'Dear Mr. Smith')); }
  if (s.length > 8 && s === s.toUpperCase() && /[A-Z]/.test(s)) { issues.push(['📢', 'هاوارکردن', 'نووسین بە پیتی گەورە وەک هاوار دەخوێنرێتەوە.']); better.push(cap(low)); }
  if (formal && /!{2,}/.test(s)) { issues.push(['📢', 'زۆر هەستیار', '!!! لە پەیوەندی فەرمیدا باش نییە.']); better.push(s.replace(/!{2,}/g, '.')); }
  if ((ctx === 'boss' || ctx === 'stranger') && /^(can|could|will|would) you\b/i.test(s) && !/please/i.test(s)) { issues.push(['🙂', 'please ی ونە', 'زیادکردنی please ڕێزی زیاتری تێدایە.']); better.push(s.replace(/[?.]*$/, ', please?')); }
  if (ctx === 'email' && !/^(dear|hello|hi)\b/i.test(s) && s.split(' ').length > 8) { issues.push(['📧', 'سڵاوی سەرەتا نییە', 'ئیمەیڵی فەرمی بە Dear... یان Hello... دەست پێدەکات.']); better.push('Dear Mr. Smith,\n' + s); }
  const grammar = checkText(s).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
  const score = Math.max(0, 100 - issues.length * 25 - grammar.length * 10);
  return { issues, better: [...new Set(better)].slice(0, 3), grammar, score };
}
const TONE_LESSONS = [
  ['friend', 'I am fine, thank you, and you?', 'Not bad! You?', 'وەڵامی کتێبی ← وەڵامی سروشتی'], ['boss', 'Send me the report.', 'Could you send me the report, please?', 'فەرمان ← داواکاری'],
  ['stranger', 'I want a coffee.', 'Can I get a coffee, please?', 'I want ← Can I get'], ['friend', 'I would like to invite you to my house.', 'Wanna come over to my place?', 'زۆر فەرمی ← هاوڕێیانە'],
  ['boss', 'You are wrong.', 'I see it a bit differently.', 'ناکۆکی نەرم'], ['email', 'Hey, gimme the file asap.', 'Hello, could you please send me the file when you get a chance?', 'ناڕەسمی ← فەرمی'],
  ['stranger', 'What?', 'Sorry, could you say that again?', 'What? ← داوای دووبارەکردنەوە'], ['friend', 'I am very happy to hear that news.', 'That\'s awesome! So happy for you!', 'ڕۆبۆتی ← گەرم'],
  ['boss', 'No.', 'I\'m afraid I can\'t do that today.', 'نا ی وشک ← نەرم'], ['email', 'Kindly do the needful.', 'Could you please take care of this?', 'کۆن ← هاوچەرخ'],
  ['friend', 'Goodbye. I will see you tomorrow.', 'Catch you tomorrow!', 'کتێبی ← سروشتی'], ['stranger', 'Give me directions to the station.', 'Excuse me, how do I get to the station?', 'فەرمان ← پرسیاری بەڕێزانە']
];
function toneHTML(r) {
  return `<div class="card"><div class="row between"><b>🎭 تۆنی ڕستەکەت</b><span class="chip ${r.score >= 75 ? '' : 'fire'}">${r.score >= 90 ? '😊 گونجاوە' : r.score >= 60 ? '🙂 باشە' : '⚠️ پێویستی بە گۆڕانە'}</span></div>
    ${r.issues.length ? r.issues.map(i => `<div class="row" style="margin-top:8px;align-items:flex-start"><span style="font-size:20px">${i[0]}</span><div><b>${i[1]}</b><div class="small muted">${esc(i[2])}</div></div></div>`).join('') : '<div class="small" style="margin-top:6px">✅ تۆنەکەت بۆ ئەم بارودۆخە گونجاوە.</div>'}
    ${r.grammar.length ? `<div class="small" style="margin-top:8px;color:var(--bad)">🧩 ${r.grammar.map(g => `<span class="en"><s>${esc(g.found)}</s> → ${esc(g.r)}</span>`).join(' · ')}</div>` : ''}
    ${r.better.length ? `<div class="small muted" style="margin-top:10px">💡 خاوەن زمان وا دەڵێت:</div>${r.better.map(b => `<div class="tone-better en" data-say="${esc(b)}">🔊 ${esc(b)}</div>`).join('')}` : ''}</div>`;
}
route('tone', scr => {
  let ctx = 'friend';
  const draw = () => {
    scr.innerHTML = topbar('🎭 ڕاهێنەری تۆن و ڕێز') + `<div class="tip small" style="margin-bottom:10px">ڕستەکەت لەوانەیە ڕێزمانی دروست بێت بەڵام ڕۆبۆتی، توند یان زۆر فەرمی دەربکەوێت. بارودۆخەکە هەڵبژێرە و ڕستەکەت بنووسە یان بیڵێ.</div>
      <div class="seg" id="cx" style="margin-bottom:10px;flex-wrap:wrap">${Object.entries(TONE_CTX).map(([k, v]) => `<button data-c="${k}" class="${k === ctx ? 'on' : ''}">${v[0]} ${v[1]}</button>`).join('')}</div>
      <textarea id="tt" class="en" rows="3" placeholder="e.g. Send me the report."></textarea>
      <div class="row" style="margin-top:10px"><button class="btn grow" id="an">${ic('sparkles', 18)} شیکردنەوە</button><button class="iconbtn" id="mic">${ic('mic', 20)}</button></div><div id="out" style="margin-top:12px"></div>
      <div class="section-title">${ic('book-open', 18)} وانەکانی تۆن</div>
      ${TONE_LESSONS.map(l => `<div class="card" style="padding:12px 14px"><div class="small" style="color:var(--gold)">${TONE_CTX[l[0]][0]} ${TONE_CTX[l[0]][1]} · ${esc(l[3])}</div><div class="en" style="margin-top:6px"><s style="opacity:.6">${esc(l[1])}</s></div><div class="en tone-better" data-say="${esc(l[2])}">✓ ${esc(l[2])}</div></div>`).join('')}`;
    $$('#cx button').forEach(b => b.onclick = () => { ctx = b.dataset.c; $$('#cx button').forEach(x => x.classList.toggle('on', x === b)); });
    const go2 = () => { const t = $('#tt').value.trim(); if (!t) return; const r = toneAnalyze(t, ctx); $('#out').innerHTML = toneHTML(r); bindSay(); addXP(2); };
    $('#an').onclick = go2;
    $('#mic').onclick = async () => { const r = await listen(x => { $('#tt').value = x; }); if (r.ok) { $('#tt').value = r.alts[0]; go2(); } else toast(speechErrText(r.err)); };
    bindSay();
  };
  const bindSay = () => $$('[data-say]', scr).forEach(b => b.onclick = () => speak(b.dataset.say));
  draw();
});

/* ---------- 3. Connected speech decoder ---------- */
const CS_RULES = [
  [/\bwhat are you\b/gi, 'whaddaya', 'red'], [/\bwhat do you\b/gi, 'whaddaya', 'red'], [/\bgoing to (?=[a-z])/gi, 'gonna ', 'red'], [/\bwant to\b/gi, 'wanna', 'red'], [/\bwants to\b/gi, 'wantsta', 'red'],
  [/\bgot to\b/gi, 'gotta', 'red'], [/\bhave to\b/gi, 'hafta', 'red'], [/\bhas to\b/gi, 'hasta', 'red'], [/\bkind of\b/gi, 'kinda', 'red'], [/\bsort of\b/gi, 'sorta', 'red'], [/\bout of\b/gi, 'outta', 'red'],
  [/\ba lot of\b/gi, 'a lotta', 'red'], [/\blet me\b/gi, 'lemme', 'red'], [/\bgive me\b/gi, 'gimme', 'red'], [/\bdon't know\b/gi, 'dunno', 'red'], [/\bdid you\b/gi, 'didja', 'link'], [/\bwould you\b/gi, 'wouldja', 'link'],
  [/\bcould you\b/gi, 'couldja', 'link'], [/\bdon't you\b/gi, 'doncha', 'link'], [/\bgot you\b/gi, 'gotcha', 'link'], [/\bmeet you\b/gi, 'meetcha', 'link'], [/\bbecause\b/gi, "'cause", 'red'],
  [/\bthem\b/gi, "'em", 'elision'], [/(?<=\w )\b(him)\b/gi, "'im", 'hdrop'], [/(?<=\w )\b(her)\b/gi, "'er", 'hdrop'],
  [/\b(water|better|little|city|pretty|matter|letter|bottle|party|computer|later|writer|butter|getting|sitting|waiting)\b/gi, m => m.replace(/tt|t/, 'd'), 'flap'], [/\b(get|got|put|but|what|lot|not|at|it) (it|a|on|up|out|an|of|is|in|all)\b/gi, m => m.replace(/t /, 'd-'), 'flap'],
  [/\b(next|last|first|just|must|best) (?=[bcdfghjklmnpqrstvwxyz])/gi, m => m.replace(/t /, "' "), 'elision'], [/\b(\w+)ing\b(?! (?:to|is))/gi, m => /^(thing|king|ring|sing|bring|spring|morning|evening|nothing|something|anything|everything|ceiling|building)$/i.test(m) ? m : m.replace(/ing$/i, "in'"), 'elision'],
  [/\b(turn|pick|put|take|come|get|look|hold|check|find) (it|up|out|off|on|in|over)\b/gi, m => m.replace(' ', '‿'), 'link'],
  [/\band\b/gi, "'n'", 'red']
];
const CS_INFO = {
  red: ['کورتکردنەوە', 'چەند وشەیەک دەبنە یەک وشە: going to ← gonna، want to ← wanna.', '#F43F5E'],
  link: ['لکاندن', 'کۆتایی وشەیەک بە سەرەتای وشەی دواتر دەلکێت: did you ← didja، turn‿off.', '#38BDF8'],
  flap: ['t ← d', 'لە ئینگلیزی ئەمریکیدا t لە نێوان دوو بزوێندا وەک d دەبیسترێت: water ← wader، get it ← ged-it.', '#F59E0B'],
  elision: ['قرتاندن', 'هەندێک پیت ناوترێن: next day ← nex\' day، going ← goin\', them ← \'em.', '#A78BFA'],
  hdrop: ['h ی ون', 'h لە him/her لە ناوەڕاستی ڕستەدا ناوترێت: tell him ← tell \'im.', '#22C55E']
};
function connected(text) {
  // apply each rule only to parts that no earlier rule has changed
  let segs = [{ t: text }];
  for (const [re, rep, kind] of CS_RULES) {
    const out = [];
    for (const seg of segs) {
      if (seg.k) { out.push(seg); continue; }
      const g = new RegExp(re.source, 'gi'); let m, last = 0;
      while ((m = g.exec(seg.t))) {
        if (!m[0]) { g.lastIndex++; continue; }
        const r = typeof rep === 'function' ? rep(m[0]) : m[0].replace(new RegExp(re.source.replace(/\(\?<?[=!][^)]*\)/g, ''), 'i'), rep);
        if (r === m[0]) continue;
        out.push({ t: seg.t.slice(last, m.index) }, { t: r, k: kind }); last = m.index + m[0].length;
      }
      out.push({ t: seg.t.slice(last) });
    }
    segs = out.filter(x => x.t || x.k);
  }
  if (/^[A-Z]/.test(text) && segs[0]) segs[0].t = segs[0].t.charAt(0).toUpperCase() + segs[0].t.slice(1);
  const kinds = [...new Set(segs.filter(x => x.k).map(x => x.k))];
  return { plain: segs.map(x => x.t).join(''), html: segs.map(x => x.k ? `<span class="cs cs-${x.k}" style="--cc:${CS_INFO[x.k][2]}">${esc(x.t)}</span>` : esc(x.t)).join(''), kinds };
}
const CS_EXTRA = ['What are you going to do tonight?', 'I don\'t know what you want to do.', 'Let me get it for you.', 'Did you eat yet?', 'I have to go, but I\'ll call you later.', 'Give me a minute, I got to check something.', 'Would you like a little water?', 'Could you pick it up for me?', 'I\'m kind of tired because I didn\'t sleep last night.', 'What do you want to eat?', 'Tell him to put it on the table.', 'We had a lot of fun at the party.', 'Don\'t you want to come with us?', 'Nice to meet you, I\'m going to be your teacher.', 'Get out of here! That\'s pretty cool.', 'I was just waiting for you at the bus stop.', 'It doesn\'t matter, we can do it later.', 'Turn off the TV and come here.', 'He wants to buy a better computer.', 'I\'m sitting in the city centre with my friends.'];
function csPool() { return CS_EXTRA.concat(allSentences().map(s => s.en)).filter(t => connected(t).kinds.length >= 1 && t.length < 90); }
route('decoder', scr => {
  scr.innerHTML = topbar('🔊 شیکەرەوەی قسەی خێرا') + `<div class="tip small">خاوەن زمانەکان وەک کتێب قسە ناکەن: وشەکان تێکەڵ دەکەن و پیت دەقرتێنن. ڕستەیەک بنووسە، بیڵێ یان هەڵیبژێرە، بزانە لە ڕاستیدا چۆن دەوترێت.</div>
    <textarea id="ci" class="en" rows="2" style="margin-top:10px" placeholder="What are you going to do tonight?"></textarea>
    <div class="row" style="margin-top:8px"><button class="btn grow" id="go">${ic('sparkles', 18)} شیکردنەوە</button><button class="iconbtn" id="rnd">${ic('shuffle', 20)}</button><button class="iconbtn" id="mic">${ic('mic', 20)}</button></div>
    <div id="co" style="margin-top:12px"></div>
    <button class="btn royal" id="train" style="margin-top:8px">${ic('headphones', 18)} ڕاهێنانی گوێگرتنی خێرا</button>
    <div class="section-title">${ic('book-open', 18)} جۆرەکانی تێکەڵبوون</div>
    ${Object.entries(CS_INFO).map(([k, v]) => { const w = ((S.cs || {})[k] || { err: 0, ok: 0 }); return `<div class="card" style="padding:12px 14px;border-inline-start:4px solid ${v[2]}"><div class="row between"><b>${v[0]}</b><span class="small muted en">${w.err ? '✗' + w.err : ''} ${w.ok ? '✓' + w.ok : ''}</span></div><div class="small muted" style="margin-top:4px">${esc(v[1])}</div></div>`; }).join('')}`;
  const show = t => {
    const c = connected(t);
    $('#co').innerHTML = `<div class="card"><div class="small muted">نووسراو:</div><div class="en" style="font-size:17px">${esc(t)}</div><div class="small muted" style="margin-top:10px">وەک ئەوەی خاوەن زمان دەیڵێت:</div><div class="en cs-out">${c.html}</div>
      <div class="row" style="margin-top:12px;gap:8px"><button class="btn sm ghost grow" id="p1">🐢 ڕوون</button><button class="btn sm grow" id="p2">🐇 وەک خاوەن زمان</button></div>
      ${c.kinds.length ? c.kinds.map(k => `<div class="small" style="margin-top:8px"><span class="cs" style="--cc:${CS_INFO[k][2]}">${CS_INFO[k][0]}</span> ${esc(CS_INFO[k][1])}</div>`).join('') : '<div class="small muted" style="margin-top:8px">ئەم ڕستەیە زۆر ناگۆڕێت.</div>'}</div>`;
    $('#p1').onclick = () => speak(t, { slow: true }); $('#p2').onclick = () => speak(c.plain.replace(/‿/g, ''), { rate: 1.25 });
    addXP(1);
  };
  $('#go').onclick = () => { const t = $('#ci').value.trim(); if (t) show(t); };
  $('#rnd').onclick = () => { const t = pick(csPool()); $('#ci').value = t; show(t); };
  $('#mic').onclick = async () => { const r = await listen(); if (r.ok) { $('#ci').value = r.alts[0]; show(r.alts[0]); } else toast(speechErrText(r.err)); };
  $('#train').onclick = () => go('cstrain');
});
// listening trainer: hear the native (fast, reduced) version, pick what was said; tracks which phenomenon trips you
route('cstrain', scr => {
  const weak = Object.entries(S.cs || {}).sort((a, b) => (b[1].err - b[1].ok) - (a[1].err - a[1].ok)).map(x => x[0]);
  let pool = csPool();
  if (weak.length && (S.cs[weak[0]].err > S.cs[weak[0]].ok)) { const w = pool.filter(t => connected(t).kinds.includes(weak[0])); if (w.length >= 4) pool = w.concat(shuffle(pool).slice(0, 4)); }
  const qs = shuffle(pool).slice(0, 8); let i = 0, score = 0, alive = true;
  function show() {
    if (!alive) return;
    if (i >= qs.length) { addXP(5 + score * 2); confetti(); scr.innerHTML = topbar('🎧 گوێگرتنی خێرا') + `<div class="center" style="padding-top:30px"><div class="mascot">🎧</div><h2>${score}/${qs.length}</h2><div class="muted small">جۆری تێکەڵبوونی لاوازت لە شیکەرەوەکەدا نیشان دەدرێت</div><button class="btn" style="margin-top:18px" id="ag">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('cstrain', {}, { replace: true }); return; }
    const t = qs[i], c = connected(t), wrong = shuffle(pool.filter(x => x !== t)).slice(0, 2);
    const opts = shuffle([t, ...wrong]);
    scr.innerHTML = topbar('🎧 گوێگرتنی خێرا', `<span class="chip gold">${score}</span>`) + `<div class="pbar"><i style="width:${100 * i / qs.length}%"></i></div><div class="tip small" style="margin-top:12px">ئەم ڕستەیە وەک خاوەن زمان و بە خێرایی دەوترێت. کامیان بوو؟</div>
      <div class="row" style="justify-content:center;gap:16px;margin-top:14px"><button class="speaker-big" id="sp">🐇</button><button class="slow-btn" id="sl">🐢</button></div>
      ${opts.map(o => `<button class="choice en">${esc(o)}</button>`).join('')}<div id="ex"></div>`;
    const fast = () => speak(c.plain.replace(/‿/g, ''), { rate: 1.3 }); setTimeout(fast, 300);
    $('#sp').onclick = fast; $('#sl').onclick = () => speak(t, { slow: true });
    $$('.choice').forEach(b => b.onclick = () => {
      const ok = b.textContent === t; S.cs = S.cs || {};
      c.kinds.forEach(k => { const x = S.cs[k] || (S.cs[k] = { err: 0, ok: 0 }); ok ? x.ok++ : x.err++; }); save();
      $$('.choice').forEach(x => { x.onclick = null; if (x.textContent === t) x.classList.add('right'); }); if (!ok) b.classList.add('wrong');
      sfx(ok ? 'ok' : 'bad'); if (ok) score++;
      $('#ex').innerHTML = `<div class="card"><div class="en cs-out" style="font-size:17px">${c.html}</div>${c.kinds.map(k => `<div class="small" style="margin-top:6px"><span class="cs" style="--cc:${CS_INFO[k][2]}">${CS_INFO[k][0]}</span> ${esc(CS_INFO[k][1])}</div>`).join('')}<button class="btn" id="nx" style="margin-top:10px">داهاتوو</button></div>`;
      $('#nx').onclick = () => { i++; show(); };
    });
  }
  show();
  return () => { alive = false; };
});
