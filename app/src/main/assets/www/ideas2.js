/* ===================== HIDDEN MEANING · GROUP TALK · FLUENCY · LEARN FROM YOUR PHONE · WRITING GROWTH ===================== */

/* ---------- 1. SARCASM & SUBTEXT ---------- */
// each line: the same words said in different tones. say = how the TTS says it (punctuation + speed + pitch shape the tone)
const TONES = {
  happy: ['😄', 'دڵخۆشی ڕاستەقینە', '#16A34A', 'دەنگ بەرز و خێرا، کۆتایی بەرەو سەرەوە دەچێت.'],
  sarcastic: ['🙄', 'توانج (پێچەوانەی ماناکەی)', '#9333EA', 'هێواش و درێژ، وشەی سەرەکی دەکێشرێت، دەنگ دادەبەزێت، زۆرجار چاو دەسووڕێنن.'],
  annoyed: ['😤', 'بێزاری / تووڕەیی', '#E11D48', 'کورت و ووشک، هەر وشەیەک جیا، دەنگ نزم.'],
  sad: ['😔', 'خەمبار / ناڕازی بە ئارامی', '#0891B2', 'هێواش و نزم، بێ هێز.'],
  polite: ['🙂', 'ڕێزلێنان، بەڵام مانای ڕاستەقینەی تر', '#D4AF37', 'نەرم، بەڵام ناڕوون؛ مانای ڕاستەقینە لە پشتی وشەکانە.']
};
const SUBTEXT = [
  { en: 'Oh, great!', v: [['happy', 'Oh, great!', 1.08, 1.3, 'هاوڕێکەت دەڵێت بلیتی کۆنسێرتی بۆ کڕیویت.', 'زۆر باشە! دڵخۆشم.'], ['sarcastic', 'Oh... greeeat.', 0.72, 0.8, 'لە باراندا ئۆتۆمبێلەکەت پەنچەر دەبێت.', 'ئەمەم کەم بوو! (زۆر خراپە)'], ['annoyed', 'Oh. Great.', 0.9, 0.75, 'بەڕێوەبەرەکەت دەڵێت هەینیش دەبێت کار بکەیت.', 'ئەمە زۆر بێزارکەرە.']] },
  { en: 'Nice job.', v: [['happy', 'Nice job!', 1.05, 1.3, 'منداڵەکەت نمرەی ١٠٠ی هێناوە.', 'دەستت خۆش، زۆر باش بوو.'], ['sarcastic', 'Nice... job.', 0.72, 0.8, 'هاوکارەکەت قاوە بەسەر لاپتۆپەکەدا دەڕێژێت.', 'چ کارێکی خراپت کرد!']] },
  { en: 'Thanks a lot.', v: [['happy', 'Thanks a lot!', 1.05, 1.25, 'یەکێک یارمەتیت دەدات جانتاکانت هەڵبگریت.', 'زۆر سوپاس، بەڕاستی.'], ['sarcastic', 'Thanks... a lot.', 0.72, 0.8, 'برادەرەکەت هەموو پیتزاکەی خواردووە و هیچی بۆ تۆ نەهێشتووە.', 'سوپاس بۆ هیچ! (تۆ کێشەت بۆ دروست کردم)']] },
  { en: "I'm fine.", v: [['happy', "I'm fine, thanks!", 1.05, 1.25, 'لە ڕێگا هاوڕێیەک دەپرسێت چۆنیت.', 'باشم، هیچ کێشەیەک نییە.'], ['annoyed', "I'm. Fine.", 0.85, 0.72, 'دوای دەمەقاڵێ هاوسەرەکەت دەپرسێت: باشیت؟', 'باش نیم و تووڕەم، بەڵام نامەوێت قسە بکەم.'], ['sad', "I'm fine...", 0.75, 0.85, 'هاوڕێیەکت دوای ئەوەی لە کارەکەی دەرکرا.', 'باش نیم، خەمبارم.']] },
  { en: 'Sure.', v: [['happy', 'Sure!', 1.1, 1.3, 'دەپرسیت: دەتوانی یارمەتیم بدەیت؟', 'بەڵێ، بە دڵخۆشییەوە.'], ['sarcastic', 'Suuure.', 0.7, 0.8, 'هاوڕێکەت دەڵێت: سبەینێ کاتژمێر ٥ی بەیانی هەڵدەستم بۆ وەرزش.', 'باوەڕت پێ ناکەم!']] },
  { en: "That's interesting.", v: [['happy', "Oh, that's interesting!", 1.05, 1.3, 'یەکێک باسی گەشتەکەی بۆ ئایسلەند دەکات.', 'بەڕاستی سەرنجڕاکێشە، زیاترم پێ بڵێ.'], ['polite', "Hmm. That's... interesting.", 0.78, 0.9, 'هاوکارێک بیرۆکەیەکی سەیر بۆ پڕۆژەکە پێشنیار دەکات.', 'پێم باش نییە، بەڵام بە ئەدەبەوە دەیڵێم.']] },
  { en: "Wow, you're early.", v: [['happy', "Wow, you're early!", 1.05, 1.3, 'هاوڕێکەت ١٠ خولەک زووتر گەیشت.', 'دڵخۆشم، سەرسام بووم.'], ['sarcastic', "Wow... you're early.", 0.72, 0.8, 'هاوکارەکەت یەک کاتژمێر دواکەوت.', 'زۆر دواکەوتوویت!']] },
  { en: 'Fine.', v: [['happy', 'Fine, sounds good!', 1.05, 1.2, 'دەڵێیت با سبەینێ یەکتر ببینین.', 'باشە، ڕازیم.'], ['annoyed', 'Fine.', 0.85, 0.7, 'دوای مشتومڕێکی درێژ.', 'ڕازی نیم، بەڵام وازم هێنا.']] },
  { en: 'I love Mondays.', v: [['happy', 'I love Mondays!', 1.05, 1.3, 'کەسێک کە کارەکەی زۆر خۆشدەوێت.', 'بەڕاستی دووشەممەی خۆشدەوێت.'], ['sarcastic', 'I just looove Mondays.', 0.72, 0.8, 'بەیانی دووشەممە، بارانە و پاسەکەش ڕۆیشتووە.', 'ڕقی لە دووشەممەیە.']] },
  { en: 'Really?', v: [['happy', 'Really?!', 1.1, 1.4, 'پێی دەڵێیت بردتەوە.', 'سەرسام و دڵخۆش.'], ['annoyed', 'Really?', 0.85, 0.75, 'منداڵەکەت دیسان ژوورەکەی پیس کردووە.', 'تووڕەم، ئەمە باوەڕپێنەکراوە.']] }
];
// British/American indirect phrases: what they say vs what they mean
const HIDDEN = [
  ['With all due respect...', 'لەگەڵ ڕێزم...', 'لەگەڵت ڕازی نیم (و ڕەنگە پێم وابێت هەڵەیت).'],
  ["I'll think about it.", 'بیری لێ دەکەمەوە.', 'زۆربەی جار: نەخێر.'],
  ['Not bad.', 'خراپ نییە.', 'زۆرجار: باشە، بەڵام زۆر دڵخۆش نیم. (بە دەنگی بەرز: زۆر باشە!)'],
  ["No offense, but...", 'مەبەستم ئازاردانت نییە، بەڵام...', 'ئێستا شتێک دەڵێم کە ڕەنگە ئازارت بدات.'],
  ["Let's agree to disagree.", 'با ڕازی بین کە ڕازی نین.', 'با ئەم مشتومڕە بوەستێنین.'],
  ["I hear you.", 'گوێم لێتە.', 'لێت تێدەگەم، بەڵام ڕەنگە ڕاکەم نەگۆڕم.'],
  ["It's not my cup of tea.", 'پیاڵە چای من نییە.', 'حەزم لێی نییە (بە ئەدەبەوە).'],
  ["Correct me if I'm wrong, but...", 'ئەگەر هەڵەم ڕاستم بکەرەوە، بەڵام...', 'دڵنیام کە من ڕاستم و تۆ هەڵەیت.'],
  ["Let's touch base later.", 'دواتر پەیوەندی بکەین.', 'ئێستا کاتم نییە، ڕەنگە هەرگیز دووبارە نەبێتەوە.'],
  ['Bless your heart.', 'خوا دڵت بپارێزێت.', 'لە باشووری ئەمریکا: زۆرجار مانای «چەند گەمژەیت» دەدات!'],
  ["Interesting choice.", 'هەڵبژاردنێکی سەرنجڕاکێشە.', 'ئەگەر من بام وام نەدەکرد.'],
  ["You might want to...", 'ڕەنگە بتەوێت...', 'دەبێت ئەمە بکەیت (فەرمانێکی نەرم).']
];
function sayTone(v) { return speak(v[1], { rate: v[2], pitch: v[3] }); }
route('subtext', scr => {
  let tab = 'learn';
  const draw = () => {
    scr.innerHTML = topbar('🎭 مانای شاراوە و توانج') + `<div class="tip small">لە ئینگلیزیدا هەمان وشە بە ئاوازی جیاواز مانای پێچەوانە دەدات. گوێ لە ئاواز بگرە، سەیری ڕووخسار بکە و بارودۆخەکە بخوێنەوە.</div>
      <div class="seg" style="margin:12px 0">${[['learn', '🎧 فێربوون'], ['quiz', '🎯 تاقیکردنەوە'], ['hidden', '🕵️ مانای پشت وشە']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div id="sb"></div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    const sb = $('#sb');
    if (tab === 'learn') {
      sb.innerHTML = SUBTEXT.map((s, i) => `<div class="card"><div class="en" style="font-size:20px;font-weight:700">"${esc(s.en)}"</div>${s.v.map((v, k) => `<button class="list-item tap" style="width:100%;margin-top:8px;border-inline-start:4px solid ${TONES[v[0]][2]}" data-p="${i}:${k}"><div style="font-size:30px">${TONES[v[0]][0]}</div><div class="main" style="text-align:start"><b>${TONES[v[0]][1]}</b><div class="small muted">${esc(v[4])}</div><div class="small">← ${esc(v[5])}</div></div>${ic('volume-2', 18)}</button>`).join('')}</div>`).join('') +
        `<div class="card"><b>🎤 نۆرەی تۆیە</b><div class="small muted">ڕستەیەک هەڵبژێرە و بە ئاوازی جیاواز بیڵێ (بە دەنگی بەرز). ئاوازەکەت تۆمار نابێت، بەڵام لاساییکردنەوە فێرت دەکات.</div></div>`;
      $$('[data-p]', sb).forEach(b => b.onclick = () => { const [i, k] = b.dataset.p.split(':').map(Number); const v = SUBTEXT[i].v[k]; b.querySelector('div').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], 600); sayTone(v); toast('🎵 ' + TONES[v[0]][3]); });
    } else if (tab === 'quiz') quiz(sb);
    else sb.innerHTML = HIDDEN.map(h => `<div class="card"><div class="row between"><div class="en" style="font-size:18px;font-weight:700">${esc(h[0])}</div><button class="iconbtn" data-say="${esc(h[0])}">${ic('volume-2', 18)}</button></div><div class="small muted">وشە بە وشە: ${esc(h[1])}</div><div style="margin-top:6px">🕵️ <b>مانای ڕاستەقینە:</b> ${esc(h[2])}</div></div>`).join(''), $$('[data-say]', sb).forEach(b => b.onclick = () => speak(b.dataset.say, { rate: .85 }));
  };
  function quiz(sb) {
    const pool = shuffle(SUBTEXT.flatMap(s => s.v.map(v => ({ s, v })))).slice(0, 8); let i = 0, ok = 0;
    const one = () => {
      if (i >= pool.length) { addXP(10 + ok); confetti(); sb.innerHTML = `<div class="card center"><div style="font-size:48px">🎭</div><b style="font-size:22px">${ok}/${pool.length}</b><div class="small muted">ئێستا باشتر هەست بە مانای شاراوە دەکەیت</div><button class="btn" id="ag" style="margin-top:10px">🔁 دووبارە</button></div>`; $('#ag').onclick = () => quiz(sb); return; }
      const { s, v } = pool[i], opts = shuffle(s.v.map(x => x[5]).concat(s.v.length < 3 ? [pick(['هیچ مانایەکی تایبەتی نییە.', 'پرسیار دەکات و وەڵام دەوێت.'])] : []));
      sb.innerHTML = `<div class="card hero"><div class="small" style="opacity:.8">${i + 1}/${pool.length} · بارودۆخ</div><div style="margin-top:4px">${esc(v[4])}</div><div class="center" style="font-size:56px;margin:10px 0" id="fc">🤔</div><button class="btn" id="pl">${ic('volume-2', 18)} گوێ بگرە: "${esc(s.en)}"</button></div>
        <div class="small muted" style="margin:6px 4px">مەبەستی ئەم کەسە چییە؟</div>${opts.map(o => `<button class="choice" data-o="${esc(o)}">${esc(o)}</button>`).join('')}`;
      $('#pl').onclick = () => sayTone(v); setTimeout(() => sayTone(v), 300);
      $$('.choice', sb).forEach(b => b.onclick = () => {
        const right = b.dataset.o === v[5]; if (right) ok++; sfx(right ? 'ok' : 'bad');
        $$('.choice', sb).forEach(x => { x.onclick = null; if (x.dataset.o === v[5]) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        $('#fc').textContent = TONES[v[0]][0];
        sb.insertAdjacentHTML('beforeend', `<div class="tip small" style="margin-top:10px">${TONES[v[0]][0]} <b>${TONES[v[0]][1]}</b>: ${TONES[v[0]][3]}</div><button class="btn" id="nx" style="margin-top:10px">داهاتوو</button>`);
        $('#nx').onclick = () => { i++; one(); };
      });
    };
    one();
  }
  draw();
});

/* ---------- 2. GROUP CONVERSATION SIMULATOR ---------- */
// line: [speaker, text, flag]  flags: 'gap' (a pause = your chance), 'ask' (they ask you directly), 'opinion' (a claim you can politely disagree with)
const GROUPS = [
  { id: 'friends', e: '☕', t: 'دانیشتن لەگەڵ هاوڕێیان', ppl: ['Emma', 'Jake', 'Sara'], task: ['ڕای خۆت بڵێ', 'بە ئەدەبەوە ڕازی نەبە', 'پرسیار لە کەسێک بکە'],
    lines: [['Emma', "So, we need to decide where to go this weekend."], ['Jake', "I say we go to the mountains. Camping, fire, the whole thing.", 'opinion'], ['Sara', "Hmm, camping in December? It's freezing!"], ['Jake', "That's what makes it fun!"], ['Emma', "Well, what about a city trip instead?", 'gap'], ['Sara', "I'd love that. Shopping and good food."], ['Jake', "Shopping is the most boring thing in the world.", 'opinion'], ['Emma', "You haven't said anything yet. What do you think?", 'ask'], ['Sara', "Okay, so it's between the mountains and the city.", 'gap'], ['Jake', "Let's vote. Who wants the mountains?"], ['Emma', "And you? Mountains or city? Why?", 'ask']] },
  { id: 'meeting', e: '💼', t: 'کۆبوونەوەی کار', ppl: ['Mr. Collins', 'Lisa', 'Tom'], task: ['قسە وەربگرە', 'ڕای پێچەوانە بە ڕێزەوە بڵێ', 'پێشنیارێک بکە'],
    lines: [['Mr. Collins', "Okay team, sales dropped ten percent this month. We need ideas."], ['Lisa', "I think we should cut prices. Customers think we're too expensive.", 'opinion'], ['Tom', "But if we cut prices, we lose money on every sale."], ['Lisa', "Not if we sell twice as much.", 'gap'], ['Tom', "That's a big if. I think the problem is marketing. Nobody knows us.", 'opinion'], ['Mr. Collins', "Interesting. Anyone else?", 'gap'], ['Lisa', "Social media ads are cheap. We could start next week."], ['Mr. Collins', "You've been quiet. What's your view on this?", 'ask'], ['Tom', "I still think prices aren't the real issue.", 'gap'], ['Mr. Collins', "Okay. Before we finish, what's one thing we should do first?", 'ask']] },
  { id: 'family', e: '🍽️', t: 'نانخواردن لەگەڵ خێزانێکی ئەمریکی', ppl: ['Rachel', 'Mike', 'Emily'], task: ['بێیتە ناو قسەکە', 'باسی وڵاتەکەت بکە', 'پرسیار بکە'],
    lines: [['Rachel', "This is our guest from Kurdistan! Welcome!"], ['Mike', "Have you tried American barbecue before?", 'ask'], ['Emily', "Dad, not everyone loves barbecue as much as you."], ['Mike', "Barbecue is the best food in the world. Period.", 'opinion'], ['Rachel', "Well, I heard Kurdish food is amazing too.", 'gap'], ['Emily', "Is it true you drink a lot of tea there?", 'ask'], ['Mike', "Tea? Coffee is way better.", 'opinion'], ['Rachel', "Mike! Let our guest talk.", 'gap'], ['Emily', "What's your favorite thing about living there?", 'ask']] }
];
const GROUP_PH = {
  jump: [['Sorry, can I just add something?', 'ببورە، دەتوانم شتێک زیاد بکەم؟'], ['If I could jump in here...', 'ئەگەر ڕێگە بدەن قسەیەک بکەم...'], ['Can I say something?', 'دەتوانم شتێک بڵێم؟'], ['Just to add to that...', 'تەنها بۆ زیادکردن لەسەر ئەوە...']],
  agree: [['I totally agree with Sara.', 'تەواو لەگەڵ سارا ڕازیم.'], ['That\'s a good point.', 'خاڵێکی باشە.'], ['Exactly!', 'ڕێک وایە!']],
  disagree: [['I see your point, but...', 'لە خاڵەکەت تێدەگەم، بەڵام...'], ['I\'m not sure I agree.', 'دڵنیا نیم ڕازی بم.'], ['That\'s true, but on the other hand...', 'ڕاستە، بەڵام لە لایەکی ترەوە...'], ['I\'d see it a bit differently.', 'من کەمێک بە جۆرێکی تر دەیبینم.']],
  floor: [['What do you think, Jake?', 'تۆ چی دەڵێیت، جەیک؟'], ['Sorry, go ahead.', 'ببورە، فەرموو بەردەوام بە.'], ['As I was saying...', 'وەک دەمگوت...']]
};
const RX = { jump: /\b(can i (just )?(add|say|jump)|if i (could|may) (jump|add)|just to add|sorry,? (but|can)|can i come in)\b/i, disagree: /\b(but|not sure|disagree|differently|on the other hand|i see your point|i don'?t think)\b/i, agree: /\b(agree|good point|exactly|true|you'?re right)\b/i, ask: /\?|\b(what do you think|how about you|what about you|do you)\b/i, opinion: /\b(i think|in my opinion|i believe|i'?d say|personally|i feel)\b/i };
route('group', (scr, p) => {
  if (!p.id) {
    scr.innerHTML = topbar('👥 گفتوگۆی بەکۆمەڵ') + `<div class="card hero"><b style="font-size:18px">٣ کەس قسە دەکەن، تۆ چوارەمیت</b><div class="small" style="opacity:.9;margin-top:4px">لە ژیانی ڕاستەقینەدا کەس پێت ناڵێت «ئێستا نۆرەی تۆیە». فێربە کەی بێیتە ناو قسەکە (لە وەستانەکاندا)، چۆن قسە وەربگریت و چۆن بە ئەدەبەوە ڕای جیاواز بڵێیت.</div></div>
      ${GROUPS.map(g => `<button class="list-item tap" style="width:100%" data-g="${g.id}"><div style="font-size:32px">${g.e}</div><div class="main" style="text-align:start"><b>${g.t}</b><div class="small muted en">${g.ppl.join(' · ')}</div></div>${ic('chevron-left', 20)}</button>`).join('')}
      ${Object.entries({ jump: '✋ هاتنە ناو قسە', disagree: '🤝 ڕای جیاواز بە ئەدەبەوە', agree: '👍 ڕازیبوون', floor: '🎤 دانەوەی قسە بە کەسی تر' }).map(([k, t]) => `<div class="section-title">${t}</div>${GROUP_PH[k].map(x => `<div class="list-item"><button class="iconbtn" data-say="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')}`).join('')}`;
    $$('[data-g]').forEach(b => b.onclick = () => go('group', { id: b.dataset.g }));
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    return;
  }
  const G = GROUPS.find(g => g.id === p.id); let alive = true, i = 0, speaking = false, inGap = false, wantJump = false;
  const st = { turns: 0, goodJump: 0, rude: 0, missed: 0, used: new Set() };
  scr.innerHTML = topbar(G.e + ' ' + G.t) + `<div class="grp">${G.ppl.map((n, k) => `<div class="gp" id="gp${k}"><div class="tutor-head" style="width:64px;height:64px">${charSVG(n)}</div><div class="small en">${esc(n)}</div></div>`).join('')}<div class="gp me" id="gpme"><div class="tutor-head" style="width:64px;height:64px;display:grid;place-items:center;font-size:30px">🙋</div><div class="small">تۆ</div></div></div>
    <div class="card" style="padding:10px 14px"><div class="small muted">ئەرکەکانت:</div>${G.task.map((t, k) => `<span class="chip" id="tk${k}" style="margin:4px 2px">⬜ ${t}</span>`).join('')}</div>
    <div class="chat" id="gl" style="height:34vh;overflow:auto"></div><div class="center small" id="gs" style="min-height:22px;color:var(--gold)"></div>
    <div class="row"><button class="btn" id="jump" style="flex:1">✋ بێمە ناو قسەکە</button><button class="btn ghost" id="ph" style="width:56px;flex:0 0 56px">💡</button></div>`;
  const line = (who, t, me) => { if (!$('#gl')) return; $('#gl').insertAdjacentHTML('beforeend', `<div class="cm ${me ? 'me' : 'them'}"><b class="small en" style="display:block;color:var(--gold)">${esc(who)}</b><span class="en">${esc(t)}</span></div>`); $('#gl').scrollTop = 1e6; };
  const gsx = { set textContent(v) { const e = $('#gs'); if (e) e.textContent = v; }, set innerHTML(v) { const e = $('#gs'); if (e) e.innerHTML = v; } };
  const hi = k => $$('.gp').forEach((g, n) => g.classList.toggle('on', n === k));
  $('#ph').onclick = () => sheet(Object.entries(GROUP_PH).map(([k, l]) => l.slice(0, 2).map(x => `<div class="list-item"><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')).join(''));
  const tasks = () => { const d = [st.used.has('opinion') || st.used.has('jump'), st.used.has('disagree'), st.used.has('ask')]; d.forEach((x, k) => { const c = $('#tk' + k); if (c && x) c.innerHTML = '✅ ' + G.task[k]; }); };
  $('#jump').onclick = () => {
    if (!alive) return;
    if (speaking) { st.rude++; sfx('bad'); stopSpeak(); gsx.textContent = '✋ لە ناوەڕاستی قسەکەدا هاتیتە ناوەوە! بڵێ: «Sorry, can I just add something?»'; }
    else if (inGap) { st.goodJump++; sfx('ok'); gsx.textContent = '👏 کاتێکی گونجاو بوو!'; }
    wantJump = true;
  };
  async function myTurn(why) {
    if (!$('#jump')) return; hi(3); $('#jump').disabled = true; gsx.textContent = why === 'ask' ? '🎙️ پرسیاریان لێکردیت، وەڵام بدەرەوە' : '🎙️ قسە بکە...';
    const r = await listen(t => { gsx.textContent = '🎙️ ' + t; }); if (!alive || !$('#jump')) return;
    $('#jump').disabled = false; hi(-1);
    if (!r.ok) { gsx.textContent = speechErrText(r.err); if (why === 'ask') { st.missed++; line(G.ppl[0], 'Hello? Earth to you!'); } return; }
    const t = r.alts[0]; line('You', t, true); st.turns++; S.stats.speaks++; questProgress('speak');
    for (const k of Object.keys(RX)) if (RX[k].test(t)) st.used.add(k);
    tasks();
    const chk = checkText(t).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
    if (chk.length) gsx.innerHTML = `🧑‍🏫 <span class="en"><s>${esc(chk[0].found)}</s> → ${esc(chk[0].r)}</span>`;
    const react = RX.disagree.test(t) ? ["Hmm, fair point.", "Okay, I hadn't thought of that.", "That's true, actually."] : RX.agree.test(t) ? ['See? Even our friend agrees!', 'Exactly!'] : ['Oh, nice.', 'Good point.', 'Interesting!'];
    const who = G.ppl[Math.floor(Math.random() * 3)]; line(who, pick(react)); hi(G.ppl.indexOf(who)); speaking = true; await speak(pick(react), { gender: voiceFor(G.ppl, G.ppl.indexOf(who)) }); speaking = false;
  }
  async function run() {
    for (i = 0; i < G.lines.length && alive; i++) {
      const [who, t, flag] = G.lines[i], k = G.ppl.indexOf(who);
      hi(k); line(who, t); speaking = true; await speak(t, { gender: voiceFor(G.ppl, k), rate: 1.05 }); speaking = false; hi(-1);
      if (!alive) return;
      if (wantJump) { wantJump = false; await myTurn('jump'); continue; }
      if (flag === 'ask') { await myTurn('ask'); continue; }
      if (flag === 'gap' || flag === 'opinion') {
        inGap = true; gsx.textContent = flag === 'opinion' ? '💭 ئەگەر ڕازی نیت، ئێستا کاتیەتی!' : '⏸️ وەستانێک... دەرفەتی تۆیە!';
        const gm = $('#gpme'); gm && gm.classList.add('pulse'); await sleep(2600); inGap = false; gm && gm.classList.remove('pulse'); if (!alive) return;
        if (wantJump) { wantJump = false; await myTurn('jump'); } else { st.missed++; gsx.textContent = ''; }
      } else await sleep(350);
    }
    if (alive) end();
  }
  function end() {
    const doneT = [st.used.has('opinion') || st.used.has('jump'), st.used.has('disagree'), st.used.has('ask')].filter(Boolean).length;
    const score = Math.max(0, Math.min(100, st.turns * 15 + st.goodJump * 10 + doneT * 12 - st.rude * 10 - st.missed * 3));
    addXP(15 + doneT * 3); confetti(); sfx('win');
    const tips = [];
    if (st.rude) tips.push('لە ناوەڕاستی قسەی کەسێکدا مەبڕە. چاوەڕێی وەستانێک بکە، یان بڵێ «Sorry, can I just add something?»');
    if (st.missed > 3) tips.push('زۆر دەرفەتت لەدەستدا. لە گروپدا کەس بانگت ناکات؛ لە یەکەم وەستاندا بێ ناو قسەکە.');
    if (!st.used.has('disagree')) tips.push('ڕای جیاوازت نەگوت. «I see your point, but...» تاقی بکەرەوە، ئەمریکییەکان ڕێز لە ڕای جیاواز دەگرن.');
    if (!st.used.has('ask')) tips.push('پرسیار لە کەسانی تر بکە: «What do you think, Jake?»، ئەمە تۆ دەکاتە بەشێکی ڕاستەقینەی گروپەکە.');
    $('#jump').parentElement.outerHTML = `<div class="card center"><div class="disp" style="font-size:44px;font-weight:800;color:var(--gold)">${score}%</div><div class="small muted">${st.turns} جار قسەت کرد · ${st.goodJump} هاتنە ناوەوەی گونجاو · ${st.rude} پچڕاندن</div>${tips.map(t => `<div class="small" style="text-align:start;margin-top:8px">• ${esc(t)}</div>`).join('')}<div class="row" style="margin-top:12px"><button class="btn ghost grow" id="ag">🔁</button><button class="btn grow" onclick="back()">تەواو</button></div></div>`;
    $('#ag').onclick = () => go('group', p, { replace: true });
  }
  run();
  return () => { alive = false; stopSpeak(); stopListen(); };
});

/* ---------- 3. FLUENCY & FILLER WORDS ---------- */
const FILLERS = [
  ['🤔 کاتی بیرکردنەوە', [['Let me see...', 'با بزانم...'], ['Well...', 'باشە...'], ['Hmm, let me think.', 'هممم، با بیر بکەمەوە.'], ["That's a good question.", 'پرسیارێکی باشە.'], ['How can I put this?', 'چۆن بیڵێم؟']]],
  ['🧩 کاتێک وشەکەت بیر ناکەوێتەوە', [["What's the word...", 'وشەکە چییە...'], ["It's like a...", 'وەک ... وایە'], ['kind of / sort of', 'جۆرێک لە...'], ["You know, the thing you use to...", 'دەزانیت، ئەو شتەی بەکاری دەهێنیت بۆ...']]],
  ['🔗 بۆ بەستنەوە و درێژکردنەوە', [['The thing is...', 'مەسەلەکە ئەوەیە...'], ['I mean...', 'مەبەستم ئەوەیە...'], ['Actually...', 'لە ڕاستیدا...'], ['Anyway...', 'هەرچۆنێک بێت...'], ['What I\'m trying to say is...', 'ئەوەی دەمەوێت بیڵێم ئەوەیە...']]],
  ['✅ بۆ پشکنینی تێگەیشتن', [['You know what I mean?', 'دەزانیت مەبەستم چییە؟'], ['Does that make sense?', 'تێگەیشتیت؟'], ['If you know what I mean.', 'ئەگەر تێگەیشتبیت.']]]
];
const FILLER_RX = /\b(let me (see|think)|well|hmm|good question|how can i put|what'?s the word|it'?s like|kind of|sort of|you know|the thing is|i mean|actually|anyway|what i'?m trying to say|does that make sense|basically)\b/gi;
const FLUENCY_TOPICS = ['Describe your perfect weekend.', 'Talk about your job or your studies.', 'What is the best place you have ever visited?', 'Describe your best friend.', 'What would you do with a million dollars?', 'Talk about a film you like.', 'What do you usually do in the evening?', 'Describe your city to a tourist.', 'What is a skill you want to learn and why?', 'Talk about your favourite food and how to make it.'];
route('fluency', scr => {
  let mode = 'learn';
  const draw = () => {
    scr.innerHTML = topbar('🌊 قسەکردنی ڕەوان') + `<div class="tip small">کەسانی ڕەسەن کاتێک بیر دەکەنەوە بێدەنگ نابن؛ بە دەستەواژەی وەک «Let me see...» کات دەکڕن. ئەمانە فێربە تا مێشکت نەوەستێت.</div>
      <div class="seg" style="margin:12px 0">${[['learn', '📚 دەستەواژەکان'], ['quick', '⚡ وەڵامی خێرا'], ['talk', '⏱️ قسەکردنی ٦٠ چرکە']].map(([k, t]) => `<button data-m="${k}" class="${k === mode ? 'on' : ''}">${t}</button>`).join('')}</div><div id="fb"></div>`;
    $$('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    const fb = $('#fb');
    if (mode === 'learn') {
      fb.innerHTML = FILLERS.map(([t, l]) => `<div class="section-title">${t}</div>${l.map(x => `<div class="list-item"><button class="iconbtn" data-say="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')}`).join('') + '<div class="tip small" style="margin-top:12px">⚠️ زۆر بەکارمەهێنە! «like» و «you know» لە هەموو ڕستەیەکدا ناخۆش دەردەکەوێت. ١-٢ جار لە هەر وەڵامێکدا بەسە.</div>';
      $$('[data-say]', fb).forEach(b => b.onclick = () => speak(b.dataset.say));
    } else if (mode === 'quick') quick(fb); else talk(fb);
  };
  function quick(fb) {
    // hard questions: you must START speaking within 3 seconds, ideally with a filler
    const qs = shuffle(['Why do people learn languages?', 'What is the meaning of success?', 'Is social media good or bad?', 'What would you change about your city?', 'Should children have phones?', 'What makes a good teacher?', 'Is it better to rent or buy a house?', 'What will life be like in 50 years?']).slice(0, 4);
    let i = 0, good = 0;
    const one = async () => {
      if (i >= qs.length) { addXP(8 + good * 2); fb.innerHTML = `<div class="card center"><div style="font-size:44px">⚡</div><b>${good}/${qs.length}</b> جار بە بێ وەستان دەستت پێکرد<button class="btn" id="ag" style="margin-top:12px">🔁</button></div>`; $('#ag').onclick = () => quick(fb); return; }
      fb.innerHTML = `<div class="card hero center"><div class="small" style="opacity:.8">${i + 1}/${qs.length} · پرسیارێکی قورس</div><div class="en" style="font-size:20px;font-weight:700;margin-top:6px">${esc(qs[i])}</div></div><div class="press-meter"><i id="qm"></i></div><div class="heard" id="qh"></div><div class="tip small">لە ٣ چرکەدا دەست پێبکە! نازانیت چی بڵێیت؟ بڵێ: <b class="en">That's a good question. Let me think...</b></div>`;
      await speak(qs[i]); let first = 0; const t0 = Date.now();
      const mt = setInterval(() => { const m = $('#qm'); if (m) { const pct = first ? 100 : Math.min(100, (Date.now() - t0) / 30); m.style.width = pct + '%'; m.style.background = first ? 'var(--ok)' : pct > 70 ? 'var(--bad)' : 'var(--gold)'; } }, 80);
      const r = await listen(t => { if (!first) first = Date.now(); const h = $('#qh'); if (h) h.innerHTML = esc(t).replace(FILLER_RX, m => `<b style="color:var(--gold)">${m}</b>`); });
      clearInterval(mt); if (!$('#qh')) return;
      const lat = first ? (first - t0) / 1000 : 9, said = r.ok ? r.alts[0] : '', fill = (said.match(FILLER_RX) || []).length;
      if (lat <= 3 && said) { good++; sfx('ok'); } else sfx('bad');
      $('#qh').insertAdjacentHTML('afterend', `<div class="card small">${lat <= 3 && said ? '✅' : '⏰'} ${lat.toFixed(1)} چرکە بۆ دەستپێکردن · ${fill ? '🌊 ' + fill + ' دەستەواژەی ڕەوانی' : 'هیچ دەستەواژەیەکی ڕەوانیت بەکارنەهێنا'}</div><button class="btn" id="nx">داهاتوو</button>`);
      $('#nx').onclick = () => { i++; one(); };
    };
    one();
  }
  function talk(fb) {
    const topic = pick(FLUENCY_TOPICS);
    fb.innerHTML = `<div class="card hero center"><div class="small" style="opacity:.8">بابەتەکەت</div><div class="en" style="font-size:20px;font-weight:700;margin-top:6px">${esc(topic)}</div><div class="disp" id="tm" style="font-size:44px;font-weight:800;margin-top:8px">60</div></div><div class="heard" id="th" style="min-height:90px;text-align:left;direction:ltr"></div><button class="btn" id="st">${ic('mic', 18)} دەستپێبکە</button>`;
    $('#st').onclick = async () => {
      $('#st').classList.add('hide'); const end = Date.now() + 60000; let text = '', freezes = 0, last = Date.now(), maxGap = 0;
      const tm = setInterval(() => { const e = $('#tm'); if (e) e.textContent = Math.max(0, Math.ceil((end - Date.now()) / 1000)); }, 250);
      while (Date.now() < end && $('#th')) {
        let partial = '';
        const r = await listen(t => { partial = t; const now = Date.now(); maxGap = Math.max(maxGap, (now - last) / 1000); last = now; const h = $('#th'); if (h) h.innerHTML = esc(text + ' ' + t).replace(FILLER_RX, m => `<b style="color:var(--gold)">${m}</b>`); });
        if (!$('#th')) break;
        if (r.ok) text += ' ' + r.alts[0]; else { freezes++; if (partial) text += ' ' + partial; }
        if (!r.ok && r.err !== 'nomatch' && r.err !== 'timeout') break;
      }
      clearInterval(tm); if (!$('#th')) return;
      const words = text.trim().split(/\s+/).filter(Boolean).length, fill = (text.match(FILLER_RX) || []).length, wpm = words;
      addXP(10 + Math.min(10, Math.round(words / 10))); S.flu = (S.flu || []).concat([{ d: today(), wpm, freezes, fill }]).slice(-30); save();
      const prev = S.flu.length > 1 ? S.flu[S.flu.length - 2] : null;
      fb.innerHTML = `<div class="grid3"><div class="card center"><div class="en" style="font-size:24px;font-weight:800;color:var(--gold)">${wpm}</div><div class="small muted">وشە لە خولەکێکدا</div></div><div class="card center"><div class="en" style="font-size:24px;font-weight:800;color:var(--bad)">${freezes}</div><div class="small muted">وەستان</div></div><div class="card center"><div class="en" style="font-size:24px;font-weight:800;color:var(--ok)">${fill}</div><div class="small muted">دەستەواژەی ڕەوانی</div></div></div>
        <div class="card small">${wpm < 50 ? '🐢 هێشتا هێواشیت. ئامانج: ٨٠-١٢٠ وشە لە خولەکێکدا.' : wpm < 90 ? '👍 خێرایی باشە. هەوڵبدە کەمتر بوەستیت.' : '🔥 خێرایی وەک خاوەن زمان!'}<br>${freezes > 2 ? '⏸️ زۆر وەستایت. لە کاتی بیرکردنەوەدا بڵێ «Let me see...» یان «The thing is...».' : '✅ وەستانەکانت کەم بوون.'}<br>${fill > 8 ? '⚠️ زۆر دەستەواژەی پڕکەرەوەت بەکارهێنا، کەمی بکەرەوە.' : !fill ? '💡 هیچ دەستەواژەیەکی ڕەوانیت بەکارنەهێنا، فێریان بە.' : ''}${prev ? `<br>📈 بەراورد بە جاری پێشوو: ${wpm - prev.wpm >= 0 ? '+' : ''}${wpm - prev.wpm} وشە، ${prev.freezes - freezes >= 0 ? '−' + (prev.freezes - freezes) : '+' + (freezes - prev.freezes)} وەستان` : ''}</div>
        <div class="card en" style="direction:ltr;text-align:left">${esc(text.trim()).replace(FILLER_RX, m => `<b style="color:var(--gold)">${m}</b>`)}</div><button class="btn" id="ag">🔁 بابەتێکی تر</button>`;
      if (text.trim()) logWriting(text.trim(), 'speech');
      $('#ag').onclick = () => talk(fb);
    };
  }
  draw();
});

/* ---------- 4. LEARN FROM WHAT YOU SEE ON YOUR PHONE (share from Chrome / YouTube / news) ---------- */
const STOP = new Set('the a an and or but if of to in on at for with from by is are was were be been being have has had do does did this that these those it its they them their we our you your he she his her him i me my not no yes so very just can could will would should may might must about into over after before than then there here what which who whom when where why how all any some more most other such only own same too also each few many much both up down out off again once new one two three said says like get got make made know see go going come'.split(' '));
async function sharedSource(raw) {
  const url = (raw.match(/https?:\/\/\S+/) || [])[0]; let title = raw.replace(url || '', '').trim(), body = '';
  if (url && online()) {
    if (/youtu\.?be/.test(url)) { const j = await httpJSON('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(url)); if (j) title = j.title + (j.author_name ? ' — ' + j.author_name : ''); }
    else { const h = await httpGet(url, 'text/html'); if (h) { const g = re => (h.match(re) || [])[1] || ''; title = title || g(/<title[^>]*>([^<]{3,200})/i); body = g(/<meta[^>]+(?:name|property)=["'](?:og:)?description["'][^>]+content=["']([^"']{10,400})/i); } }
  }
  const d = document.createElement('textarea'); d.innerHTML = (title + '\n' + body).trim();
  return { url, text: d.value.trim() || raw.trim() };
}
function hardWords(t) {
  const known = new Set((S.saved || []).map(x => (x.en || '').toLowerCase()));
  return [...new Set((t.toLowerCase().match(/[a-z][a-z'-]{3,}/g) || []))].filter(w => !STOP.has(w) && !known.has(w)).sort((a, b) => b.length - a.length).slice(0, 12);
}
route('inbox', (scr, p) => {
  S.inbox = S.inbox || [];
  const draw = () => {
    scr.innerHTML = topbar('📥 فێربوون لە مۆبایلەکەت') + `<div class="card hero"><b style="font-size:17px">هەر شتێک دەبینیت، بیکە بە وانە</b><div class="small" style="opacity:.9;margin-top:6px">لە یوتیوب، کرۆم، هەواڵ یان هەر ئەپێک: <b>Share ← ProfessorAcademy</b> دابگرە. یان دەقێک کۆپی بکە و لێرە دایبنێ. وشە نوێکان دەچنە ناو پێداچوونەوەی ڕۆژانەت.</div></div>
      <textarea id="ib" rows="3" placeholder="دەقێکی ئینگلیزی یان بەستەرێک لێرە دابنێ..." class="en" style="direction:ltr"></textarea>
      <div class="row" style="margin:8px 0 14px"><button class="btn ghost grow" id="pc">📋 لکاندن</button><button class="btn grow" id="go">${ic('sparkles', 18)} بیکە بە وانە</button></div><div id="io"></div>
      ${S.inbox.length ? `<div class="section-title">📚 ئەوەی پێشتر هێناوتە (${S.inbox.length})</div>` + S.inbox.slice(0, 20).map((x, k) => `<button class="list-item tap" style="width:100%" data-k="${k}"><div style="font-size:24px">${x.url && /youtu/.test(x.url) ? '▶️' : x.url ? '🌐' : '📝'}</div><div class="main" style="text-align:start"><div class="en" style="font-size:14px">${esc(x.text.slice(0, 80))}</div><div class="small muted">${x.d} · ${x.words.length} وشە</div></div></button>`).join('') + `<button class="btn ghost" id="rv" style="margin-top:8px">🔁 ڕاهێنان لەسەر وشەکانی خۆم</button>` : ''}`;
    $('#pc').onclick = () => { let t = ''; try { t = A && A.readClipboard ? A.readClipboard() : ''; } catch (e) {} if (t) $('#ib').value = t; else if (navigator.clipboard) navigator.clipboard.readText().then(x => $('#ib').value = x).catch(() => toast('کلیپبۆرد بەتاڵە')); else toast('کلیپبۆرد بەتاڵە'); };
    $('#go').onclick = () => process($('#ib').value);
    $$('[data-k]').forEach(b => b.onclick = () => show(S.inbox[+b.dataset.k]));
    if ($('#rv')) $('#rv').onclick = () => { const ws = S.inbox.flatMap(x => x.saved || []).slice(0, 30); if (ws.length < 2) { toast('سەرەتا چەند وشەیەک پاشەکەوت بکە'); return; } runSession(makeSet([], ws, { words: Math.min(8, ws.length), noMatch: ws.length < 4 }), { xp: 10 }); };
  };
  async function process(raw) {
    raw = (raw || '').trim(); if (!raw) return;
    $('#io') && ($('#io').innerHTML = '<div class="spinner"></div>');
    const src = await sharedSource(raw);
    const item = { d: today(), url: src.url || '', text: src.text, words: hardWords(src.text), saved: [] };
    S.inbox.unshift(item); S.inbox = S.inbox.slice(0, 60); save(); addXP(3);
    show(item);
  }
  function show(item) {
    if (!$('#io')) return;
    const sents = item.text.split(/(?<=[.!?])\s+/).filter(s => /[a-z]/i.test(s)).slice(0, 6);
    $('#io').innerHTML = `<div class="card"><div class="small muted">${item.url ? '🔗 ' + esc(item.url.replace(/^https?:\/\//, '').slice(0, 40)) : '📝 دەق'}</div><div class="en" style="font-size:17px;margin-top:6px;direction:ltr;text-align:left">${tapWords(item.text.slice(0, 600))}</div>
      <div class="row" style="margin-top:8px"><button class="btn sm ghost" id="ls">${ic('volume-2', 16)} گوێگرتن</button><button class="btn sm ghost" id="tk">🔄 وەرگێڕان</button></div><div id="tko"></div></div>
      ${item.words.length ? `<div class="section-title">🆕 وشە نوێکان، دەست لێبدە بۆ فێربوون</div><div class="chips">${item.words.map(w => `<button class="pchip en ${item.saved.some(s => s.en === w) ? 'on' : ''}" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>` : ''}
      ${sents.length > 1 ? `<div class="section-title">💬 ڕستەکان</div>${sents.map(s => `<div class="list-item"><button class="iconbtn" data-say="${esc(s)}">${ic('volume-2', 18)}</button><div class="main en" style="direction:ltr;text-align:left">${esc(s)}</div><button class="iconbtn" data-ss="${esc(s)}">⭐</button></div>`).join('')}` : ''}`;
    $('#ls').onclick = () => speak(item.text.slice(0, 400));
    $('#tk').onclick = async () => { if (!online()) { toast('📡 ئینتەرنێت نییە'); return; } $('#tko').innerHTML = '<div class="spinner"></div>'; const k = await translate(item.text.slice(0, 500)); $('#tko').innerHTML = k ? `<div class="ku" style="margin-top:8px">${esc(k)}</div>` : ''; };
    $$('[data-w]').forEach(b => b.onclick = async () => {
      const w = b.dataset.w; speak(w); let ku = '';
      if (online()) ku = await translate(w) || '';
      const ex = sents.find(s => s.toLowerCase().includes(w)) || '';
      srsAdd(w, ku || '?'); if (!item.saved.some(s => s.en === w)) item.saved.push({ en: w, ku: ku || '?', e: '📥' });
      save(); b.classList.add('on'); toast(`⭐ ${w}${ku ? ' = ' + ku : ''} · زیادکرا بۆ پێداچوونەوە`); questProgress('word');
      if (ex) setTimeout(() => speak(ex), 900);
    });
    $$('[data-say]', $('#io')).forEach(b => b.onclick = () => speak(b.dataset.say));
    $$('[data-ss]').forEach(b => b.onclick = async () => { const s = b.dataset.ss; const k = online() ? await translate(s) : ''; srsAdd(s, k || '?'); b.textContent = '✅'; toast('ڕستەکە زیادکرا بۆ پێداچوونەوە'); });
  }
  draw();
  if (p.add) { $('#ib').value = p.add; process(p.add); }
});

/* ---------- 5. WRITING STYLE GROWTH (not just error fixing) ---------- */
const SUBORD = /\b(because|although|though|which|who|whose|when|while|if|unless|since|whereas|so that|even though|as soon as|until|after|before)\b/gi;
const WEAK = { good: ['great', 'excellent', 'impressive', 'helpful'], bad: ['terrible', 'awful', 'disappointing', 'poor'], very: ['extremely', 'really', 'incredibly'], nice: ['pleasant', 'lovely', 'friendly', 'beautiful'], big: ['huge', 'large', 'enormous', 'significant'], thing: ['issue', 'idea', 'object', 'aspect'], get: ['receive', 'become', 'obtain', 'reach'], said: ['explained', 'mentioned', 'claimed', 'replied'], happy: ['delighted', 'pleased', 'thrilled'], sad: ['upset', 'disappointed', 'heartbroken'], important: ['essential', 'crucial', 'vital'], lot: ['plenty', 'a great deal', 'numerous'], interesting: ['fascinating', 'intriguing', 'eye-opening'], small: ['tiny', 'minor', 'compact'] };
function styleMetrics(t) {
  const sents = t.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(s => (s.match(/[a-z]+/gi) || []).length >= 2);
  const words = (t.toLowerCase().match(/[a-z']+/g) || []); const n = words.length;
  const avg = n / Math.max(1, sents.length), ttr = new Set(words).size / Math.max(1, n);
  const sub = (t.match(SUBORD) || []).length, subR = sub / Math.max(1, sents.length);
  const starts = sents.map(s => (s.match(/^[a-z']+/i) || [''])[0].toLowerCase()); const startI = starts.filter(s => s === 'i').length / Math.max(1, starts.length);
  const startVar = new Set(starts).size / Math.max(1, starts.length);
  const linkers = (typeof LINKERS !== 'undefined' ? LINKERS : ['however', 'moreover', 'therefore']).filter(l => (' ' + t.toLowerCase() + ' ').includes(' ' + l)).length;
  const weak = words.filter(w => WEAK[w]); const long = words.filter(w => w.length >= 8).length / Math.max(1, n);
  // simple 0-100 style score mapped to CEFR
  const sc = Math.round(Math.min(100, Math.min(avg, 18) / 18 * 25 + Math.min(ttr, .75) / .75 * 20 + Math.min(subR, 1) * 20 + Math.min(linkers, 4) / 4 * 15 + Math.min(long, .15) / .15 * 10 + startVar * 10 - Math.min(10, weak.length * 2)));
  let lvl = sc < 30 ? 'A2' : sc < 45 ? 'B1' : sc < 62 ? 'B2' : sc < 82 ? 'C1' : 'C2';
  if (n < 60 && (lvl === 'C1' || lvl === 'C2')) lvl = 'B2+'; else if (n < 120 && lvl === 'C2') lvl = 'C1';
  return { n, sents: sents.length, avg: +avg.toFixed(1), ttr: +ttr.toFixed(2), subR: +subR.toFixed(2), startI: +startI.toFixed(2), startVar: +startVar.toFixed(2), linkers, weak: [...new Set(weak)], sc, lvl, short: sents.filter(s => s.split(/\s+/).length <= 6) };
}
function logWriting(t, src) {
  if (!t || (t.match(/[a-z]+/gi) || []).length < 12) return null;
  const m = styleMetrics(t); S.wlog = (S.wlog || []).concat([{ d: today(), src: src || 'write', sc: m.sc, lvl: m.lvl, avg: m.avg, ttr: m.ttr, subR: m.subR, startI: m.startI, linkers: m.linkers, weak: m.weak.length, n: m.n, sample: t.slice(0, 300) }]).slice(-80); save();
  return m;
}
function styleAdvice(m) {
  const a = [];
  if (m.avg < 9) a.push(['📏', 'ڕستەکانت زۆر کورتن', `تێکڕای ڕستەکانت ${m.avg} وشەیە. نووسەرانی B2+ ڕستەی کورت و درێژ تێکەڵ دەکەن. دوو ڕستەی کورت بە «because / which / although» بلکێنە.`]);
  if (m.subR < .3) a.push(['🔗', 'ڕستەی ئاڵۆزت کەمە', 'هەموو ڕستەکانت سادەن (subject + verb + object). ڕستەی لاوەکی بەکاربهێنە: «I stayed home because it was raining.»']);
  if (m.startI > .45) a.push(['🔁', 'زۆربەی ڕستەکانت بە «I» دەست پێدەکەن', `${Math.round(m.startI * 100)}%ی ڕستەکانت بە I دەستپێدەکەن. بە کات یان ڕووداو دەستپێبکە: «Last weekend, ...»، «After work, ...»، «Luckily, ...»`]);
  if (m.ttr < .5 && m.n > 40) a.push(['🎨', 'وشەکانت دووبارە دەبنەوە', 'هەمان وشە زۆر دووبارە دەکەیتەوە. هاوواتا بەکاربهێنە.']);
  if (!m.linkers) a.push(['🧵', 'هیچ وشەی بەستنەوەت نییە', '«However, Moreover, As a result, On the other hand» نووسینەکەت ڕێکخراو و پێشکەوتوو دەکەن.']);
  if (m.weak.length) a.push(['💪', 'وشەی لاواز', m.weak.map(w => `${w} ← ${WEAK[w].slice(0, 3).join(' / ')}`).join(' · ')]);
  if (!a.length) a.push(['🌟', 'شێوازێکی پێشکەوتوو', 'ڕستەکانت جۆراوجۆرن و وشەکانت دەوڵەمەندن. ئێستا هەوڵی ئیدیۆم و collocation بدە.']);
  return a;
}
function sparkSVG(vals, color) {
  if (vals.length < 2) return '';
  const W = 300, H = 90, mx = 100, pts = vals.map((v, i) => [i * W / (vals.length - 1), H - v / mx * (H - 10) - 5]);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:90px;direction:ltr"><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${[30, 45, 60, 75].map((y, k) => `<line x1="0" x2="${W}" y1="${H - y / mx * (H - 10) - 5}" y2="${H - y / mx * (H - 10) - 5}" stroke="rgba(127,127,127,.18)" stroke-dasharray="4 4"/><text x="${W - 2}" y="${H - y / mx * (H - 10) - 8}" font-size="9" text-anchor="end" fill="rgba(160,160,180,.8)">${['B1', 'B2', 'C1', 'C2'][k]}</text>`).join('')}${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${color}"/>`).join('')}</svg>`;
}
route('style', scr => {
  const L = S.wlog || [];
  const first = L[0], last = L[L.length - 1];
  const avgOf = (arr, k) => arr.length ? arr.reduce((a, x) => a + x[k], 0) / arr.length : 0;
  const recent = L.slice(-5), old = L.slice(0, Math.min(5, Math.max(0, L.length - 5)));
  const row = (lbl, k, fmt, good) => { const a = avgOf(old, k), b = avgOf(recent, k), up = good ? b >= a : b <= a; return old.length ? `<div class="row between small" style="padding:6px 0;border-bottom:1px solid var(--line2)"><span>${lbl}</span><span class="en">${fmt(a)} → <b style="color:${up ? 'var(--ok)' : 'var(--bad)'}">${fmt(b)} ${up ? '▲' : '▼'}</b></span></div>` : ''; };
  scr.innerHTML = topbar('📈 گەشەی شێوازی نووسین') + `<div class="tip small">ئەمە تەنها هەڵە چاک ناکاتەوە؛ سەیری شێوازی نووسینت دەکات: درێژی ڕستە، جۆراوجۆری، وشەی بەستنەوە، دەوڵەمەندی وشە، و دەڵێت لە کاتدا بەرەو پێش دەچیت یان نا. هەر نووسینێک لە «نووسین»، «تاقیکردنەوە» و «قسەکردنی ٦٠ چرکە» لێرە تۆمار دەبێت.</div>
    ${L.length ? `<div class="card hero"><div class="row between"><div><div class="small" style="opacity:.8">ئاستی شێوازی ئێستات</div><div class="disp" style="font-size:40px;font-weight:800">${last.lvl}</div></div><div class="center"><div class="en" style="font-size:26px;font-weight:800">${last.sc}</div><div class="small" style="opacity:.8">/١٠٠</div></div></div>${sparkSVG(L.slice(-20).map(x => x.sc), '#D4AF37')}<div class="small" style="opacity:.85">${L.length} نووسین${first && L.length > 1 ? ` · لە ${first.lvl}ەوە بۆ ${last.lvl}` : ''}</div></div>
      ${old.length ? `<div class="card"><b>🔍 ئێستا بەراورد بە سەرەتا</b>${row('درێژی ڕستە', 'avg', x => x.toFixed(1), 1)}${row('جۆراوجۆری وشە', 'ttr', x => Math.round(x * 100) + '%', 1)}${row('ڕستەی ئاڵۆز', 'subR', x => Math.round(x * 100) + '%', 1)}${row('ڕستە بە «I» دەستپێدەکات', 'startI', x => Math.round(x * 100) + '%', 0)}${row('وشەی بەستنەوە', 'linkers', x => x.toFixed(1), 1)}${row('وشەی لاواز', 'weak', x => x.toFixed(1), 0)}</div>` : ''}` : '<div class="card center"><div style="font-size:44px">✍️</div><b>هێشتا هیچ نووسینێکت نییە</b><div class="small muted">لە خوارەوە یەکەم پەرەگرافت بنووسە (لانیکەم ١٢ وشە).</div></div>'}
    <div class="section-title">✍️ بنووسە و شیکاری بکە</div><div class="small muted en" style="margin:-6px 4px 8px">${esc(pick(['Describe your last holiday.', 'Write about someone who inspires you.', 'What are the pros and cons of living in a big city?', 'Describe a typical day at your job.', 'Write an email to a friend about your plans.']))}</div>
    <textarea id="wt" rows="6" class="en" style="direction:ltr"></textarea><button class="btn" id="an" style="margin-top:8px">${ic('sparkles', 18)} شیکاری شێواز</button><div id="wo"></div>`;
  $('#an').onclick = () => {
    const t = $('#wt').value.trim(); const m = logWriting(t, 'style');
    if (!m) { toast('لانیکەم ١٢ وشە بنووسە'); return; }
    addXP(8);
    const errs = checkText(t).filter(x => x.w !== 'i');
    const pair = m.short.length >= 2 ? m.short.slice(0, 2) : null;
    $('#wo').innerHTML = `<div class="card"><div class="row between"><b>ئەنجام</b><span class="chip">${m.lvl} · ${m.sc}</span></div><div class="grid3" style="margin-top:8px"><div class="center"><b class="en">${m.avg}</b><div class="small muted">وشە/ڕستە</div></div><div class="center"><b class="en">${Math.round(m.ttr * 100)}%</b><div class="small muted">جۆراوجۆری</div></div><div class="center"><b class="en">${m.linkers}</b><div class="small muted">بەستنەوە</div></div></div></div>
      ${styleAdvice(m).map(a => `<div class="card"><div class="row" style="align-items:flex-start"><span style="font-size:24px">${a[0]}</span><div><b>${a[1]}</b><div class="small" style="margin-top:4px">${esc(a[2])}</div></div></div></div>`).join('')}
      ${pair ? `<div class="card"><b>🧪 ڕاهێنانی بەرزکردنەوە</b><div class="small muted">ئەم دوو ڕستە کورتەی خۆت بلکێنە بە یەک ڕستەی پێشکەوتوو (because / which / although / when):</div><div class="en" style="margin:8px 0;direction:ltr;text-align:left">1) ${esc(pair[0])}<br>2) ${esc(pair[1])}</div><textarea id="cb" rows="2" class="en" style="direction:ltr"></textarea><button class="btn sm" id="cbk" style="margin-top:6px">پشکنین</button><div id="cbo"></div></div>` : ''}
      ${errs.length ? `<div class="card small"><b>🧩 هەڵەکان</b>${errs.slice(0, 5).map(x => `<div class="en"><s style="color:var(--bad)">${esc(x.found)}</s> → <b style="color:var(--ok)">${esc(x.r)}</b></div>`).join('')}</div>` : ''}`;
    if ($('#cbk')) $('#cbk').onclick = () => { const c = $('#cb').value.trim(); const ok = new RegExp(SUBORD.source, 'i').test(c) && c.split(/\s+/).length > Math.max(pair[0].split(/\s+/).length, pair[1].split(/\s+/).length); sfx(ok ? 'ok' : 'bad'); if (ok) addXP(5); $('#cbo').innerHTML = `<div class="small" style="margin-top:6px">${ok ? '✅ نایاب! ئەمە ڕستەیەکی ئاستی B2یە.' : '💡 وشەیەکی وەک because / which / although / when بەکاربهێنە بۆ لکاندنیان.'}</div>`; };
  };
});
