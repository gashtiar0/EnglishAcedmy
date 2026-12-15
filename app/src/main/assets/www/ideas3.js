/* ===================== HARD SITUATIONS · THINK IN ENGLISH · MEETING REVIEW · MOUTH & PITCH · TEXTING ===================== */

/* ---------- 1. CONFLICT & EMERGENCY ROLEPLAY ---------- */
// each step: [who says, what you must achieve (ku), model answers]
const HARD = [
  { id: 'refund', e: '📦', t: 'کاڵای خراپ: داوای پارەکەت بکەرەوە', who: 'Clerk', kind: 'firm', steps: [
    ['Hi, how can I help you?', 'بڵێ کە ئەو مۆبایلەی دوێنێ کڕیوتە کار ناکات.', ["Hi. I bought this phone yesterday, and it doesn't turn on.", "Hello, I have a problem with a phone I bought here yesterday."]],
    ['Hmm, did you drop it? It looks fine to me.', 'بە ئارامی ڕەتی بکەرەوە، بەڵام پێداگر بە.', ["No, I didn't drop it. It stopped working on the first day.", "I understand, but it was like this when I opened the box."]],
    ['We can send it for repair. It takes about three weeks.', 'بڵێ کە پارەکەت دەوێتەوە یان مۆبایلێکی نوێ.', ["I'd prefer a full refund, please. I only had it for one day.", "I'm afraid three weeks isn't acceptable. I'd like a replacement or a refund."]],
    ['That\'s our policy, sorry.', 'بە ڕێزەوە داوای بەڕێوەبەر بکە.', ["I understand. Could I speak to the manager, please?", "In that case, I'd like to speak to someone who can help me."]],
    ['Okay, okay. I can give you a new one. Is that alright?', 'ڕازی بە و سوپاس بکە.', ["Yes, that works. Thank you for your help.", "That's fine, thank you. I appreciate it."]]] },
  { id: 'bill', e: '🧾', t: 'زیاد پارەیان لێوەرگرتوویت', who: 'Waiter', kind: 'firm', steps: [
    ['Here is your bill. Is everything okay?', 'بڵێ هەڵەیەک لە پسوولەکەدا هەیە.', ["Excuse me, I think there's a mistake on the bill.", "Sorry, I think we've been charged for something we didn't order."]],
    ['Really? What\'s wrong?', 'بڵێ دوو جار پارەی خواردنەوەیان لێوەرگرتوویت.', ["We only had two drinks, but there are four on the bill.", "We've been charged twice for the drinks."]],
    ['Oh, I see. Let me check with the kitchen.', 'سوپاس بکە و بە ئارامی چاوەڕێ بکە.', ["Sure, thank you. No problem.", "Thanks, I appreciate you checking."]]] },
  { id: 'flight', e: '✈️', t: 'گەشتەکەت هەڵوەشێنرایەوە', who: 'Advisor', kind: 'firm', steps: [
    ['Thank you for calling. How may I help you?', 'بڵێ گەشتەکەت هەڵوەشێنراوەتەوە و ژمارەی گەشتەکە بڵێ.', ["Hi, my flight was cancelled. The flight number is TK 791.", "Hello, I'm calling because my flight to Istanbul was cancelled."]],
    ['I\'m sorry about that. The next available flight is in two days.', 'بڵێ دوو ڕۆژ زۆرە و پرسیاری گەشتی تر بکە.', ["Two days is too long. Is there anything earlier, even with another airline?", "I'm sorry, but I need to travel today. What other options do I have?"]],
    ['I can put you on a flight tomorrow morning.', 'پرسیار بکە کە ئایا ئوتێل و خواردن دەدەن.', ["Okay. Will you cover the hotel tonight?", "Fine. Will the airline provide a hotel and meals?"]],
    ['Yes, we will give you a hotel voucher.', 'داوای پشتڕاستکردنەوە بە ئیمەیڵ بکە.', ["Great. Could you send me the confirmation by email, please?", "Thank you. Can I get that in writing?"]]] },
  { id: 'salary', e: '💰', t: 'مامەڵەکردن لەسەر مووچە', who: 'HR Manager', kind: 'negotiate', steps: [
    ['We\'d like to offer you the position. The salary is 900 dollars a month.', 'سوپاس بکە، بەڵام بڵێ چاوەڕێی زیاترت دەکرد.', ["Thank you so much for the offer. To be honest, I was expecting something higher.", "I'm really excited about the role. However, I was hoping for a bit more."]],
    ['What did you have in mind?', 'ژمارەیەک بڵێ و هۆکارەکەی ڕوون بکەرەوە.', ["Based on my experience and the market, I was thinking around 1,200.", "Given my five years of experience, I believe 1,200 would be fair."]],
    ['That\'s above our budget. We could do 1,000.', 'هەوڵی ڕێککەوتنێکی ناوەڕاست بدە.', ["Could we meet in the middle at 1,100?", "If we can agree on 1,100, I'm ready to accept today."]],
    ['Okay, 1,100 it is. Welcome to the team!', 'سوپاس بکە و دڵخۆشی دەرببڕە.', ["Thank you! I'm looking forward to starting.", "Great, I really appreciate it. Thank you!"]]] },
  { id: 'rent', e: '🏠', t: 'مامەڵەکردن لەسەر کرێی خانوو', who: 'Mike', kind: 'negotiate', steps: [
    ['The apartment is 600 a month. Do you want it?', 'بڵێ پێت خۆشە بەڵام نرخەکەی زۆرە.', ["I really like it, but 600 is a bit over my budget.", "It's a great place, but the price is a little high for me."]],
    ['Well, that\'s the price in this area.', 'پێشنیاری ٥٢٠ بکە و هۆکار بڵێ (ساڵێک دادەنیشیت).', ["Would you accept 520 if I sign a one-year contract?", "If I pay three months in advance, could you do 520?"]],
    ['Hmm, how about 550?', 'ڕازی بە.', ["550 works for me. Deal!", "Okay, 550 sounds fair. Let's do it."]]] },
  { id: 'doctor', e: '🚑', t: 'باسکردنی ئازار بۆ پزیشک (کتوپڕ)', who: 'Sara', kind: 'doctor', steps: [
    ['Hello, I\'m Dr. Sara. What seems to be the problem?', 'بڵێ لە کوێت دێشێت (بەکارهێنانی پێکهێنەرەکە لە خوارەوە).', ["I have a sharp pain in my chest.", "I've got a really bad pain in my stomach."]],
    ['When did it start?', 'بڵێ کەی دەستی پێکرد.', ["It started about two hours ago.", "It started this morning, suddenly."]],
    ['On a scale of one to ten, how bad is the pain?', 'ژمارەیەک بڵێ و چۆنییەتییەکەی.', ["It's about an eight. It comes and goes.", "About seven out of ten. It's getting worse."]],
    ['Do you have any other symptoms? Are you taking any medication?', 'نیشانەی تر بڵێ و دەرمانەکانت.', ["I feel dizzy and a bit sick. I'm not taking any medication.", "I have a fever. I take blood pressure pills."]],
    ['Okay. Are you allergic to anything?', 'وەڵام بدەرەوە.', ["Yes, I'm allergic to penicillin.", "No, I'm not allergic to anything."]]] }
];
const BODY = [['head', 'سەر'], ['chest', 'سنگ'], ['stomach', 'گەدە'], ['back', 'پشت'], ['throat', 'قوڕگ'], ['ear', 'گوێ'], ['tooth', 'ددان'], ['knee', 'ئەژنۆ'], ['arm', 'باسک'], ['side', 'تەنیشت']];
const PAIN = [['sharp', 'تیژ (وەک چەقۆ)'], ['dull', 'کز و بەردەوام'], ['throbbing', 'تەپەتەپ دەکات'], ['burning', 'دەسووتێت'], ['stabbing', 'دەچەقێت'], ['cramping', 'گرژ دەبێت'], ['aching', 'ژانی ماندوویی']];
const FIRM_RX = /\b(i'?d (like|prefer)|i'?m afraid|not acceptable|i expect|could i speak|i need|refund|replacement|manager|in writing|i understand,? but)\b/i;
const POLITE_RX = /\b(please|thank|sorry|excuse me|i understand|i appreciate|could|would)\b/i;
const RUDE_RX = /\b(you must|give me|stupid|bad service|now!|i want my money)\b/i;
route('hardtalk', (scr, p) => {
  if (!p.id) {
    scr.innerHTML = topbar('🛡️ دۆخە سەخت و هەستیارەکان') + `<div class="card hero"><b style="font-size:18px">ئینگلیزی بۆ ئەو کاتانەی گرنگە</b><div class="small" style="opacity:.9;margin-top:4px">چۆن بە ڕێزەوە بەڵام پێداگرانە مافی خۆت وەربگریتەوە، مامەڵە بکەیت، و لە کاتی کتوپڕدا ئازارەکەت بە وردی بۆ پزیشک باس بکەیت.</div></div>
      ${HARD.map(h => `<button class="list-item tap" style="width:100%" data-h="${h.id}"><div style="font-size:30px">${h.e}</div><div class="main" style="text-align:start"><b>${h.t}</b><div class="small muted">${h.steps.length} قۆناغ · ${h.kind === 'firm' ? 'پێداگری بە ڕێزەوە' : h.kind === 'negotiate' ? 'مامەڵەکردن' : 'تەندروستی'}</div></div>${ic('chevron-left', 20)}</button>`).join('')}
      <div class="section-title">🧰 ڕستەی زێڕین</div>${[["I'm afraid that's not acceptable.", 'بەداخەوە ئەمە قبووڵ ناکرێت.'], ["I understand, but...", 'تێدەگەم، بەڵام...'], ['Could I speak to the manager, please?', 'دەتوانم قسە لەگەڵ بەڕێوەبەر بکەم؟'], ["What I'd like is...", 'ئەوەی من دەمەوێت...'], ['Could we meet in the middle?', 'دەتوانین لە ناوەڕاستدا ڕێک بکەوین؟'], ['Can I get that in writing?', 'دەتوانم ئەوە بە نووسراوی وەربگرم؟'], ['It hurts when I...', 'کاتێک ... دەکەم دێشێت.']].map(x => `<div class="list-item"><button class="iconbtn" data-say="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')}`;
    $$('[data-h]').forEach(b => b.onclick = () => go('hardtalk', { id: b.dataset.h }));
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
    return;
  }
  const H = HARD.find(h => h.id === p.id); let i = 0, alive = true; const res = [];
  const draw = async () => {
    if (!alive) return;
    if (i >= H.steps.length) return end();
    const [q, goal, models] = H.steps[i];
    scr.innerHTML = topbar(H.e + ' ' + H.t, `<span class="chip">${i + 1}/${H.steps.length}</span>`) + `<div class="row" style="align-items:flex-start;margin-bottom:10px"><div class="tutor-head" style="width:60px;height:60px;flex:none">${charSVG(H.who)}</div><div class="cm them" style="max-width:none"><span class="en">${esc(q)}</span></div></div>
      <div class="tip small">🎯 <b>ئەرکەکەت:</b> ${esc(goal)}</div>
      ${H.kind === 'doctor' && i === 0 ? `<div class="card"><b>🩺 پێکهێنەری ئازار</b><div class="small muted">کوێ؟</div><div class="chips">${BODY.map(b => `<button class="pchip" data-b="${b[0]}">${b[1]} <span class="en">${b[0]}</span></button>`).join('')}</div><div class="small muted" style="margin-top:8px">چۆن؟</div><div class="chips">${PAIN.map(b => `<button class="pchip" data-pn="${b[0]}"><span class="en">${b[0]}</span> · ${b[1]}</button>`).join('')}</div><div class="en" id="pb" style="margin-top:10px;font-size:18px;font-weight:700;color:var(--gold)"></div></div>` : ''}
      <button class="mic" id="mic">${ic('mic', 40)}</button><div class="heard" id="hd"></div><div id="fb"></div>
      <div class="row"><button class="btn ghost grow" id="hint">💡 نموونە</button><button class="btn ghost grow" id="type">⌨️ نووسین</button></div>`;
    if (H.kind === 'doctor' && i === 0) { let bp = 'stomach', pn = 'sharp'; const upd = () => { $('#pb').textContent = `I have a ${pn} pain in my ${bp}.`; }; $$('[data-b]').forEach(b => b.onclick = () => { bp = b.dataset.b; $$('[data-b]').forEach(x => x.classList.toggle('on', x === b)); upd(); speak($('#pb').textContent); }); $$('[data-pn]').forEach(b => b.onclick = () => { pn = b.dataset.pn; $$('[data-pn]').forEach(x => x.classList.toggle('on', x === b)); upd(); speak($('#pb').textContent); }); upd(); }
    $('#hint').onclick = () => { $('#hd').innerHTML = models.map(m => `<div class="en" style="margin:4px 0">• ${esc(m)}</div>`).join(''); speak(models[0]); };
    $('#type').onclick = () => { const t = prompt('بە ئینگلیزی بنووسە:'); if (t) judge(t); };
    $('#mic').onclick = async () => { $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').classList.remove('on'); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } S.stats.speaks++; questProgress('speak'); judge(r.alts[0]); };
    await speak(q, { gender: genderOf(H.who) });
    function judge(t) {
      const best = bestSim(models[0], [t]).score > bestSim(models[1], [t]).score ? models[0] : models[1];
      const words = t.split(/\s+/).length, polite = POLITE_RX.test(t), firm = FIRM_RX.test(t), rude = RUDE_RX.test(t);
      const chk = checkText(t).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
      let notes = [];
      if (rude) notes.push(['😠', 'زۆر ڕەقە', 'بە ڕەقی مافەکەت وەرناگریتەوە؛ کەسەکە بەرگری دەکات. نەرم بە بەڵام پێداگر.']);
      else if (H.kind !== 'doctor' && !polite) notes.push(['🙂', 'کەمێک ڕێز زیاد بکە', 'please / I understand / could هەمان داواکاری بەهێزتر دەکات.']);
      if (H.kind === 'firm' && i > 0 && !firm && !rude) notes.push(['🪨', 'زۆر نەرمیت', 'ڕوون بڵێ چیت دەوێت: «I\'d like a refund» / «I\'m afraid that\'s not acceptable».']);
      if (words < 4) notes.push(['📏', 'زۆر کورتە', 'لە دۆخی هەستیاردا ڕستەی تەواو بەکاربهێنە.']);
      if (chk.length) notes.push(['🧩', chk[0].found + ' → ' + chk[0].r, chk[0].k]);
      const ok = !rude && words >= 3;
      res.push({ t, ok, notes: notes.length });
      sfx(ok ? 'ok' : 'bad');
      $('#hd').innerHTML = `<span class="en">${esc(t)}</span>`;
      $('#fb').innerHTML = (notes.length ? notes.map(n => `<div class="card" style="padding:10px 12px"><b>${n[0]} ${esc(n[1])}</b><div class="small">${esc(n[2])}</div></div>`).join('') : '<div class="card small">✅ نایاب! ڕێزدار و ڕوون بوو.</div>') + `<div class="small muted" style="margin:6px 4px">💡 خاوەن زمان دەیگوت:</div><div class="tone-better en" data-say="${esc(best)}">🔊 ${esc(best)}</div><button class="btn" id="nx" style="margin-top:10px">${ok ? 'بەردەوام بە' : 'دووبارە'} ▶</button>`;
      $('#fb [data-say]').onclick = () => speak(best);
      $('#nx').onclick = () => { if (ok) i++; draw(); };
    }
  };
  function end() {
    const good = res.filter(r => r.ok && !r.notes).length;
    addXP(20); confetti(); sfx('win');
    scr.innerHTML = topbar(H.e + ' ' + H.t) + `<div class="card hero center"><div style="font-size:52px">${H.e}</div><b style="font-size:20px">سەرکەوتوو بوویت!</b><div class="small" style="opacity:.85">${good}/${res.length} وەڵامی تەواو بێ تێبینی</div></div>${res.map(r => `<div class="card en" style="padding:10px 14px">${r.notes ? '🟡' : '🟢'} ${esc(r.t)}</div>`).join('')}<div class="row"><button class="btn ghost grow" id="ag">🔁</button><button class="btn grow" onclick="back()">تەواو</button></div>`;
    $('#ag').onclick = () => go('hardtalk', p, { replace: true });
  }
  draw();
  return () => { alive = false; stopSpeak(); stopListen(); };
});

/* real photos (Wikipedia, open licences) replace the emoji when online; emoji stays as the offline fallback */
const PHOTO_OK = {};
function photoTitle(t) { return t ? String(t).replace(/^(an?|the)\s+/i, '').replace(/[.!]$/, '') : ''; }
function photoPrefetch(titles) { if (!online()) return; titles.filter(Boolean).forEach(t => { if (PHOTO_OK[t] !== undefined) return; PHOTO_OK[t] = null; wikiImages(t, 1).then(l => { if (!l[0]) { PHOTO_OK[t] = false; return; } const im = new Image(); im.onload = () => PHOTO_OK[t] = l[0].u; im.onerror = () => PHOTO_OK[t] = false; im.src = l[0].u; }).catch(() => PHOTO_OK[t] = false); }); }
function photoHTML(t, emoji, size = 220) { const u = PHOTO_OK[t]; return u ? `<img src="${esc(u)}" alt="" style="width:${size}px;height:${size}px;object-fit:cover;border-radius:22px;box-shadow:0 12px 30px rgba(0,0,0,.4)">` : emoji; }
function photoInto(el, t, emoji, size) { if (!el || !t) return; if (PHOTO_OK[t]) { el.innerHTML = photoHTML(t, emoji, size); return; } photoPrefetch([t]); let n = 0; const iv = setInterval(() => { if (!document.body.contains(el) || ++n > 40 || PHOTO_OK[t] === false) return clearInterval(iv); if (PHOTO_OK[t]) { clearInterval(iv); el.innerHTML = photoHTML(t, emoji, size); } }, 150); }
const ACTION_PHOTO = { run: 'Running', sleep: 'Sleep', eat: 'Eating', 'shower|wash': 'Shower', read: 'Reading', swim: 'Swimming', cook: 'Cooking', writ: 'Handwriting', driv: 'Driving', 'call|talk|phone': 'Telephone call', 'clean|sweep': 'Broom', sing: 'Singing' };

/* ---------- 2. ZERO-TRANSLATION SPEED MODE ---------- */
// no Kurdish anywhere: picture → speak English immediately. [emoji scene, accepted answers (regex), model answer]
const ZT = {
  objects: [['🍎', /apple/, 'An apple'], ['🔑', /key/, 'A key'], ['☂️', /umbrella/, 'An umbrella'], ['🚲', /bike|bicycle/, 'A bike'], ['📱', /phone/, 'A phone'], ['🪑', /chair/, 'A chair'], ['🍞', /bread/, 'Bread'], ['👓', /glasses/, 'Glasses'], ['🧦', /socks?/, 'Socks'], ['🪥', /toothbrush/, 'A toothbrush'], ['🕰️', /clock/, 'A clock'], ['🧂', /salt/, 'Salt'], ['🛏️', /bed/, 'A bed'], ['🎒', /bag|backpack/, 'A backpack'], ['🥛', /milk/, 'Milk'], ['🍳', /egg|pan/, 'A fried egg']],
  actions: [['🏃‍♂️', /run/, "He's running."], ['😴', /sleep/, "She's sleeping."], ['🍽️👨', /eat/, "He's eating."], ['🚿', /shower|wash/, "He's taking a shower."], ['📖👩', /read/, "She's reading."], ['🏊', /swim/, "He's swimming."], ['🧑‍🍳', /cook/, "He's cooking."], ['✍️', /writ/, "She's writing."], ['🚗💨', /driv/, "He's driving."], ['☎️🗣️', /call|talk|phone/, "She's on the phone."], ['🧹', /clean|sweep/, "She's cleaning."], ['🎤', /sing/, "He's singing."]],
  situations: [['⏰😱', /late|overslept|alarm/, "Oh no, I'm late!"], ['🌧️👕💦', /wet|rain/, "I'm soaking wet!"], ['🍕😋', /delicious|good|tasty|yummy/, "This is delicious!"], ['🔑❌🚪', /lost|locked|keys?/, "I lost my keys!"], ['🔋📱0%', /battery|dead|charge/, 'My phone is dead.'], ['🎂🎉', /birthday/, 'Happy birthday!'], ['🥶❄️', /cold|freez/, "It's freezing!"], ['🚌💨🏃', /miss|bus/, 'I missed the bus!'], ['🤒🌡️', /sick|fever|ill/, 'I feel sick.'], ['💸🛍️', /expensive|money|cost/, "That's too expensive!"], ['🎁😮', /thank|wow|surprise/, 'Wow, thank you!'], ['🍽️❓', /hungry|eat/, "I'm hungry. Let's eat!"]]
};
route('thinken', scr => {
  let set = 'objects', alive = true;
  const draw = () => {
    scr.innerHTML = topbar('⚡ بیرکردنەوە بە ئینگلیزی') + `<div class="card hero"><b style="font-size:17px">وەرگێڕان بوەستێنە</b><div class="small" style="opacity:.9;margin-top:4px">وێنەیەک دەبینیت و تەنها ٢ چرکەت هەیە بۆ دەستپێکردن. کاتت نییە بە کوردی بیر بکەیتەوە؛ مێشکت ڕادێت ڕاستەوخۆ وێنەکە ببەستێتەوە بە ئینگلیزییەوە. هیچ کوردییەک لەم ڕاهێنانەدا نییە.</div></div>
      <div class="seg" style="margin:12px 0">${[['objects', '🍎 شت'], ['actions', '🏃 کردار'], ['situations', '🎭 دۆخ']].map(([k, t]) => `<button data-s="${k}" class="${k === set ? 'on' : ''}">${t}</button>`).join('')}</div>
      <button class="btn" id="go">${ic('zap', 18)} دەستپێبکە</button>${S.zt ? `<div class="card small center" style="margin-top:12px">باشترین تێکڕای کاتت: <b class="en">${S.zt.toFixed(2)}s</b></div>` : ''}`;
    $$('[data-s]').forEach(b => b.onclick = () => { set = b.dataset.s; draw(); });
    $('#go').onclick = () => run(shuffle(ZT[set].slice()).slice(0, 8).map(x => x.concat([set === 'objects' ? photoTitle(x[2]) : set === 'actions' ? ACTION_PHOTO[x[1].source] : ''])));
  };
  function run(items) {
    let i = 0, ok = 0; const lats = [];
    photoPrefetch(items.map(x => x[3]));
    scr.className = 'full';
    const one = async () => {
      if (!alive) return;
      if (i >= items.length) return end();
      const [em, rx, model, ph] = items[i];
      scr.innerHTML = `<div class="press"><div class="press-top"><button class="back" id="bk">${ic('x', 20)}</button><div class="grow"></div><div class="chip">${i + 1}/${items.length}</div></div><div class="press-stage"><div id="em" style="font-size:110px;line-height:1.1;text-align:center">${ph ? photoHTML(ph, em) : em}</div><div class="press-bub en" id="hd" style="min-width:60%"></div></div><div class="press-bottom"><div class="press-meter"><i id="m"></i></div><div class="center small" id="st" style="color:var(--gold)">🎙️ GO!</div></div></div>`;
      $('#bk').onclick = () => { scr.className = ''; back(); };
      sfx('tick'); let first = 0; const t0 = Date.now();
      const mt = setInterval(() => { const m = $('#m'); if (!m) return; const pct = first ? 100 : Math.min(100, (Date.now() - t0) / 20); m.style.width = pct + '%'; m.style.background = first ? 'var(--ok)' : pct >= 100 ? 'var(--bad)' : 'var(--gold)'; if (!first && pct >= 100 && $('#st')) $('#st').textContent = '⏰ Too slow! Just say anything!'; }, 50);
      const r = await listen(t => { if (!first) first = Date.now(); const h = $('#hd'); if (h) h.textContent = t; });
      clearInterval(mt); if (!$('#hd')) return;
      const said = r.ok ? r.alts.join(' ').toLowerCase() : '', lat = first ? (first - t0) / 1000 : 5, hit = rx.test(said), fast = lat <= 2;
      if (hit && fast) ok++; lats.push(lat);
      sfx(hit && fast ? 'ok' : 'bad');
      $('#st').innerHTML = `${hit ? '✅' : '❌'} <span class="en">${esc(model)}</span> · <span class="en">${lat.toFixed(1)}s</span>`;
      speak(model);
      await sleep(1700); if (!alive || !$('#hd')) return; i++; one();
    };
    const end = () => {
      scr.className = '';
      const avg = lats.reduce((a, b) => a + b, 0) / Math.max(1, lats.length);
      if (!S.zt || avg < S.zt) S.zt = avg; addXP(8 + ok); save();
      scr.innerHTML = topbar('⚡ ئەنجام') + `<div class="card hero center"><div class="disp" style="font-size:48px;font-weight:800">${ok}/${items.length}</div><div class="small" style="opacity:.85">تێکڕای کاتی کاردانەوە: <b class="en">${avg.toFixed(2)}s</b></div></div><div class="card small">${avg <= 1.5 ? '🧠 مێشکت ڕاستەوخۆ بە ئینگلیزی بیر دەکاتەوە!' : avg <= 2.5 ? '👍 نزیکیت. هەر ڕۆژێک ٢ خولەک ئەمە بکە.' : '🐢 هێشتا وەردەگێڕیت. وشەی یەکەم کە دێتە مێشکت بیڵێ، تەنانەت ئەگەر هەڵەش بێت.'}</div><div class="row"><button class="btn ghost grow" id="ag">🔁</button><button class="btn grow" onclick="back()">تەواو</button></div>`;
      $('#ag').onclick = () => run(shuffle(items));
    };
    one();
  }
  draw();
  return () => { alive = false; scr.className = ''; stopListen(); };
});

/* ---------- 3. MEETING POST-MORTEM (your real speech) ---------- */
const WORDY = [[/\bin order to\b/gi, 'to'], [/\bdue to the fact that\b/gi, 'because'], [/\bat this point in time\b/gi, 'now'], [/\bin the event that\b/gi, 'if'], [/\bwith regards? to\b/gi, 'about'], [/\bin spite of the fact that\b/gi, 'although'], [/\ba large number of\b/gi, 'many'], [/\bmake a decision\b/gi, 'decide'], [/\bgive consideration to\b/gi, 'consider'], [/\bfor the purpose of\b/gi, 'for'], [/\bit is important to note that\b/gi, ''], [/\bbasically,?\s*/gi, ''], [/\bvery very\b/gi, 'very']];
function simplify(s) { let o = s; for (const [re, r] of WORDY) o = o.replace(re, r); return o.replace(/\s{2,}/g, ' ').trim(); }
function splitLong(s) { const w = s.split(/\s+/); if (w.length <= 22) return null; const m = s.match(/^(.{20,}?)\b(and|but|so|because|which)\b\s(.+)$/i); return m ? [m[1].trim().replace(/,$/, '') + '.', (m[2].toLowerCase() === 'which' ? 'This ' : m[2].toLowerCase() === 'but' ? 'But ' : m[2].toLowerCase() === 'so' ? 'So ' : m[2].toLowerCase() === 'because' ? 'This is because ' : '') + m[3]] : null; }
function postMortem(segs) {
  // segs: [{t (seconds), text}] → per-minute report
  const out = [];
  segs.forEach(sg => {
    const sents = sg.text.split(/(?<=[.!?])\s+/).filter(Boolean); const items = [];
    sents.forEach(s => {
      const errs = checkText(s).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
      const sim = simplify(s), sp = splitLong(sim);
      const tone = typeof toneAnalyze === 'function' ? toneAnalyze(s, 'boss') : { issues: [], better: [] };
      if (errs.length || sp || sim !== s.trim() || tone.issues.length) items.push({ s, errs, sp, sim: sim !== s.trim() ? sim : '', tone: tone.issues.length ? [tone.issues[0][1], tone.better[0] || ''] : null });
    });
    out.push({ t: sg.t, text: sg.text, items, wpm: sg.dur ? Math.round(sg.text.split(/\s+/).length / (sg.dur / 60)) : 0 });
  });
  return out;
}
route('meeting', scr => {
  let rec = false, segs = [], t0 = 0;
  const draw = () => {
    scr.innerHTML = topbar('🧾 شیکاری کۆبوونەوەکەت') + `<div class="tip small">قسەکانی خۆت لە کۆبوونەوەیەکی ڕاستەقینەدا شیکار دەکات: هەڵە، ڕستەی زۆر درێژ یان ئاڵۆز، تۆنی ناگونجاو، و پێت دەڵێت چۆن سادەتر بیڵێیت.</div>
      <div class="card"><b>دوو ڕێگا:</b><div class="small" style="margin-top:6px">🎙️ <b>تۆمارکردنی ڕاستەوخۆ:</b> بۆ کۆبوونەوەی ڕووبەڕوو یان پەیوەندی بە بڵندگۆ. مۆبایلەکە دابنێ و قسەکانی خۆت دەنووسێتەوە.</div><div class="small" style="margin-top:6px">📋 <b>Zoom / Teams / Meet:</b> ئەندرۆید ڕێگە نادات ئەپێک دەنگی Zoom تۆمار بکات. بۆیە لە کۆتایی کۆبوونەوەکەدا Transcript (ژێرنووس) دابەزێنە و لێرە دایبنێ.</div></div>
      <div class="row"><button class="btn grow" id="rc">${rec ? '⏹️ وەستاندن و شیکاری' : '🎙️ دەستپێکردنی تۆمار'}</button><button class="btn ghost grow" id="ps">📋 دانانی Transcript</button></div>
      <div id="live" class="card en" style="direction:ltr;text-align:left;min-height:60px;margin-top:12px;${rec ? '' : 'display:none'}"></div><div id="mo"></div>
      ${(S.meetings || []).length ? `<div class="section-title">📚 کۆبوونەوەکانی پێشوو</div>${S.meetings.slice(0, 8).map((m, k) => `<button class="list-item tap" style="width:100%" data-m="${k}"><div style="font-size:22px">🧾</div><div class="main" style="text-align:start"><b>${m.d}</b><div class="small muted">${m.n} وشە · ${m.issues} تێبینی</div></div></button>`).join('')}` : ''}`;
    $('#rc').onclick = () => rec ? stop() : start();
    $('#ps').onclick = () => sheet(`<b>Transcriptەکە لێرە دابنێ</b><div class="small muted">ئەگەر ناوی قسەکەرەکان تێدایە، ناوی خۆت بنووسە تا تەنها قسەکانی تۆ شیکار بکرێن.</div><input id="nm" placeholder="ناوی تۆ لە Zoom (ئارەزوومەندانە)" style="margin-top:8px"><textarea id="tx" rows="8" class="en" style="direction:ltr;margin-top:8px"></textarea><button class="btn" id="ok" style="margin-top:8px">شیکاری</button>`, sh => { $('#ok', sh).onclick = () => { const nm = $('#nm', sh).value.trim().toLowerCase(), tx = $('#tx', sh).value; closeSheet(); let lines = tx.split(/\n+/).map(l => l.trim()).filter(l => l && !/^\d+$/.test(l) && !/-->/.test(l)); if (nm) { const mine = []; lines.forEach((l, k) => { const m = l.match(/^([^:]{2,40}):\s*(.+)$/); if (m && m[1].toLowerCase().includes(nm)) mine.push(m[2]); }); if (mine.length) lines = mine; } else lines = lines.map(l => l.replace(/^[^:]{2,40}:\s*/, '')); const per = 6; segs = []; for (let k = 0; k < lines.length; k += per) segs.push({ t: k * 20, text: lines.slice(k, k + per).join(' ') }); report(); }; });
    $$('[data-m]').forEach(b => b.onclick = () => { segs = S.meetings[+b.dataset.m].segs; report(true); });
  };
  async function start() {
    rec = true; segs = []; t0 = Date.now(); draw(); $('#live').textContent = '...';
    while (rec && $('#live')) {
      const s0 = Date.now(); const r = await listen(t => { const l = $('#live'); if (l) l.textContent = segs.map(x => x.text).join(' ').slice(-300) + ' ' + t; });
      if (r.ok && r.alts[0]) segs.push({ t: Math.round((s0 - t0) / 1000), text: r.alts[0], dur: (Date.now() - s0) / 1000 });
      if (!r.ok && r.err !== 'nomatch' && r.err !== 'timeout') { toast(speechErrText(r.err)); break; }
    }
  }
  function stop() { rec = false; stopListen(); if (!segs.length) { draw(); toast('هیچ قسەیەک تۆمار نەکرا'); return; } report(); }
  function report(old) {
    // group into ~1-minute blocks
    const blocks = []; segs.forEach(s => { const k = Math.floor(s.t / 60); (blocks[k] = blocks[k] || { t: k * 60, text: '', dur: 0 }); blocks[k].text += ' ' + s.text; blocks[k].dur += s.dur || 0; });
    const pm = postMortem(blocks.filter(Boolean).map(b => ({ ...b, text: b.text.trim() })));
    const n = segs.reduce((a, s) => a + s.text.split(/\s+/).length, 0), issues = pm.reduce((a, b) => a + b.items.length, 0);
    if (!old) { S.meetings = [{ d: today(), n, issues, segs }].concat(S.meetings || []).slice(0, 15); addXP(15); save(); logWriting(segs.map(s => s.text).join('. '), 'meeting'); }
    rec = false; draw();
    const mm = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
    $('#mo').innerHTML = `<div class="card hero"><div class="row between"><b>📊 کورتە</b><span class="chip">${n} وشە</span></div><div class="small" style="margin-top:6px;opacity:.9">${issues ? `${issues} شوێن هەیە کە دەتوانرا ڕوونتر یان سادەتر بوترێت.` : 'نایاب! قسەکانت ڕوون و سادە بوون.'}</div></div>` +
      pm.map(b => `<div class="card"><div class="row between"><b class="en">⏱️ ${mm(b.t)}</b>${b.wpm ? `<span class="small muted">${b.wpm} وشە/خولەک ${b.wpm > 170 ? '· 🐇 زۆر خێرا' : ''}</span>` : ''}</div>${b.items.length ? b.items.map(it => `<div style="margin-top:10px;border-top:1px solid var(--line2);padding-top:8px"><div class="en small" style="direction:ltr;text-align:left;opacity:.8">"${esc(it.s)}"</div>${it.errs.map(e => `<div class="small">🧩 <span class="en"><s>${esc(e.found)}</s> → <b>${esc(e.r)}</b></span> · ${esc(e.k)}</div>`).join('')}${it.sp ? `<div class="small">📏 ئەم ڕستەیە زۆر درێژە؛ بەرامبەرەکەت لەوانەیە ون ببێت. بیکە بە دووان:</div><div class="tone-better en">${esc(it.sp[0])} ${esc(it.sp[1])}</div>` : ''}${it.sim && !it.sp ? `<div class="small">✂️ سادەتر:</div><div class="tone-better en">${esc(it.sim)}</div>` : ''}${it.tone ? `<div class="small">🎭 ${esc(it.tone[0])}${it.tone[1] ? ` → <span class="en">${esc(it.tone[1])}</span>` : ''}</div>` : ''}</div>`).join('') : '<div class="small" style="margin-top:6px">✅ ئەم بەشە ڕوون بوو.</div>'}</div>`).join('');
    $$('#mo .tone-better').forEach(x => x.onclick = () => speak(x.textContent));
  }
  draw();
  return () => { rec = false; stopListen(); };
});

/* ---------- 4. MOUTH PLACEMENT & PITCH MIRROR ---------- */
// side-view mouth diagrams: tongue path + lip shape per sound. coordinates in a 200x160 box
const MOUTH = {
  th: { t: 'th (think / this)', ku: 'نووکی زمانت بخەرە نێوان ددانەکانی سەرەوە و خوارەوە، کەمێک بیهێنە دەرەوە و هەوا فوو بکە. ددان مەگرە بە زمانەوە!', bad: 'کوردەکان دەڵێن «s» یان «t»: sink لە جیاتی think.', ex: ['think', 'three', 'this', 'mother', 'thank you'], tongue: 'M40 118 Q80 120 120 108 Q150 98 168 84 L178 82', lipsOpen: 10, teeth: true },
  v: { t: 'v (very)', ku: 'ددانەکانی سەرەوە بخەرە سەر لێوی خوارەوە و دەنگ دەربکە (قوڕگ دەلەرێتەوە).', bad: 'لەگەڵ w تێکەڵی مەکە: لێوەکانت خڕ مەکە.', ex: ['very', 'video', 'seven', 'love', 'visit'], tongue: 'M40 120 Q90 124 130 116 Q150 110 160 106', lipsOpen: 4, teeth: true, lipBite: true },
  w: { t: 'w (water)', ku: 'لێوەکانت خڕ بکە وەک ئەوەی ماچ بکەیت، ددانەکان لێوت ناگرن. پاشان خێرا بیکەرەوە.', bad: 'زۆرجار w دەگۆڕدرێت بۆ v: «vater» هەڵەیە.', ex: ['water', 'we', 'window', 'one', 'would'], tongue: 'M40 120 Q90 116 130 110 Q150 108 158 110', lipsOpen: 6, round: true },
  r: { t: 'r (red) - ئەمریکی', ku: 'زمانت بە هیچ شوێنێک مەگرە! نووکی زمان بەرەو دواوە بنووشتێنەوە و لێوەکانت کەمێک خڕ بکە. r ی کوردی نییە (لەرزین نییە).', bad: 'r ی کوردی دەلەرێتەوە؛ ئینگلیزی ناڵەرزێت.', ex: ['red', 'right', 'car', 'very', 'world'], tongue: 'M40 120 Q80 112 110 92 Q128 76 140 80 Q146 84 142 90', lipsOpen: 8, round: true },
  l: { t: 'l (light / ball)', ku: 'نووکی زمان بخەرە پشت ددانەکانی سەرەوە. لە کۆتایی وشەدا (ball) دواوەی زمانیش بەرز دەبێتەوە.', bad: '', ex: ['light', 'love', 'ball', 'feel', 'hello'], tongue: 'M40 120 Q80 116 120 100 Q150 80 166 66', lipsOpen: 12 },
  p: { t: 'p (people) vs b', ku: 'هەردوو لێو بگرە بە یەکەوە و بە هێز هەوا بتەقێنەوە. لە دەستپێکی وشەدا p هەوای زۆری لەگەڵە (کاغەزێک لەبەردەم دەمت بجووڵێت).', bad: 'p و b جیاوازن: pear / bear.', ex: ['people', 'park', 'pen', 'happy', 'stop'], tongue: 'M40 122 Q90 124 130 118 Q150 114 160 114', lipsOpen: 0 },
  i: { t: 'ship /ɪ/ vs sheep /iː/', ku: 'sheep: لێوەکانت بکێشە وەک پێکەنین و درێژی بکە. ship: کورت و شل، دەم کەمێک کراوەتر.', bad: 'ship و sheep جیا بکەرەوە، ئەگەرنا مانا دەگۆڕێت!', ex: ['ship / sheep', 'live / leave', 'sit / seat', 'full / fool'], tongue: 'M40 116 Q90 96 130 92 Q150 94 162 100', lipsOpen: 6, smile: true }
};
function mouthSVG(m, anim) {
  const lo = m.lipsOpen;
  return `<svg viewBox="0 0 200 160" class="mouth ${anim ? 'anim' : ''}" style="width:100%;max-width:300px;display:block;margin:0 auto">
    <defs><linearGradient id="skin" x1="0" x2="1"><stop offset="0" stop-color="#f2c9a5"/><stop offset="1" stop-color="#e3a982"/></linearGradient></defs>
    <path d="M10 20 Q60 0 120 14 Q170 26 186 60 L190 ${70 - lo / 2} Q192 ${72} 186 74 L186 ${86 + lo / 2} Q192 92 184 100 Q172 140 120 150 Q60 158 20 150 Z" fill="url(#skin)" stroke="#b97a56" stroke-width="2"/>
    <path d="M30 70 Q90 50 150 66 Q170 70 178 72" fill="none" stroke="#c77" stroke-width="5" opacity=".5"/>
    <text x="70" y="46" font-size="9" fill="#7a4a30">palate · سەقفی دەم</text>
    ${m.teeth ? `<rect x="172" y="${72}" width="8" height="10" rx="2" fill="#fff" stroke="#bbb"/><rect x="170" y="${86 + lo / 2 - 2}" width="8" height="9" rx="2" fill="#fff" stroke="#bbb"/>` : `<rect x="172" y="72" width="7" height="9" rx="2" fill="#fff" stroke="#bbb"/><rect x="171" y="${84 + lo / 2}" width="7" height="8" rx="2" fill="#fff" stroke="#bbb"/>`}
    <ellipse cx="${m.round ? 190 : 187}" cy="${68}" rx="${m.round ? 8 : m.smile ? 5 : 7}" ry="5" fill="#d9667a"/>
    <ellipse cx="${m.round ? 190 : 187}" cy="${m.lipBite ? 80 : 90 + lo / 2}" rx="${m.round ? 8 : m.smile ? 5 : 7}" ry="5.5" fill="#d9667a"/>
    <path class="tg" d="${m.tongue}" fill="none" stroke="#e05a6e" stroke-width="13" stroke-linecap="round"/>
    <text x="60" y="140" font-size="9" fill="#7a4a30">tongue · زمان</text>
    ${m.round ? '<text x="150" y="20" font-size="11">💋 خڕ</text>' : m.smile ? '<text x="150" y="20" font-size="11">😁 کێشراو</text>' : ''}${m.lipBite ? '<text x="140" y="118" font-size="10">🦷 ددان لەسەر لێو</text>' : ''}</svg>`;
}
/* pitch: read the microphone, estimate pitch by autocorrelation, draw contour against a model intonation shape */
const PITCH_MODELS = [
  ['Are you coming?', 'rise', 'پرسیاری بەڵێ/نەخێر: کۆتایی بەرەو سەرەوە ↗'],
  ['Where are you going?', 'fall', 'پرسیاری Wh: کۆتایی دادەبەزێت ↘'],
  ["I'm from Kurdistan.", 'fall', 'ڕستەی ئاسایی: دادەبەزێت ↘'],
  ['Really?', 'rise', 'سەرسوڕمان: زۆر بەرز دەبێتەوە ↗'],
  ['I like tea, coffee, and juice.', 'list', 'لیست: هەموو بەرز دەبنەوە، دواین دادەبەزێت ↗↗↘'],
  ["That's amazing!", 'risefall', 'سەرسامی: بەرز دەبێت پاشان دادەبەزێت ↗↘']
];
function modelCurve(kind, n = 40) { return Array.from({ length: n }, (_, i) => { const x = i / (n - 1); return kind === 'rise' ? .35 + .1 * Math.sin(x * 3) + (x > .65 ? (x - .65) * 1.6 : 0) : kind === 'fall' ? .55 + .12 * Math.sin(x * 4) - (x > .6 ? (x - .6) * 1.1 : 0) : kind === 'list' ? (x < .7 ? .4 + .2 * Math.abs(Math.sin(x * 7)) : .6 - (x - .7) * 1.2) : (x < .5 ? .3 + x * .9 : .75 - (x - .5) * 1.1); }); }
async function recordPitch(ms) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } });
  const ac = new (window.AudioContext || window.webkitAudioContext)(), src = ac.createMediaStreamSource(stream), an = ac.createAnalyser(); an.fftSize = 2048; src.connect(an);
  const buf = new Float32Array(an.fftSize), out = [];
  const t0 = performance.now();
  await new Promise(res => { const step = () => { an.getFloatTimeDomainData(buf); out.push(detectPitch(buf, ac.sampleRate)); if (performance.now() - t0 < ms) requestAnimationFrame(step); else res(); }; step(); });
  stream.getTracks().forEach(t => t.stop()); ac.close();
  return out;
}
function detectPitch(b, sr) {
  let rms = 0; for (const v of b) rms += v * v; rms = Math.sqrt(rms / b.length); if (rms < 0.015) return 0;
  let best = 0, bestLag = 0; for (let lag = Math.floor(sr / 400); lag < Math.floor(sr / 70); lag++) { let c = 0; for (let i = 0; i < b.length - lag; i += 2) c += b[i] * b[i + lag]; if (c > best) { best = c; bestLag = lag; } }
  return bestLag ? sr / bestLag : 0;
}
function normCurve(raw, n = 40) {
  const v = raw.filter(x => x > 70 && x < 400); if (v.length < 8) return null;
  // trim silence at start/end, smooth, resample, normalise 0..1
  const lo = Math.min(...v), hi = Math.max(...v), rs = Array.from({ length: n }, (_, i) => v[Math.floor(i * (v.length - 1) / (n - 1))]);
  const sm = rs.map((x, i) => (rs[Math.max(0, i - 1)] + x + rs[Math.min(n - 1, i + 1)]) / 3);
  return sm.map(x => hi > lo ? .15 + .7 * (x - lo) / (hi - lo) : .5);
}
function curveSVG(model, mine) {
  const W = 300, H = 120, pts = c => c.map((y, i) => `${i * W / (c.length - 1)},${H - y * H}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:130px;direction:ltr;background:rgba(127,127,127,.06);border-radius:14px"><polyline points="${pts(model)}" fill="none" stroke="#D4AF37" stroke-width="5" stroke-linecap="round" opacity=".85"/>${mine ? `<polyline points="${pts(mine)}" fill="none" stroke="#38BDF8" stroke-width="3" stroke-dasharray="1 0" stroke-linecap="round"/>` : ''}</svg><div class="small center"><span style="color:#D4AF37">━ خاوەن زمان</span> &nbsp; <span style="color:#38BDF8">━ تۆ</span></div>`;
}
route('mouth', scr => {
  let tab = 'mouth', snd = 'th';
  const draw = () => {
    scr.innerHTML = topbar('👄 جووڵەی دەم و شەپۆلی دەنگ') + `<div class="seg" style="margin-bottom:12px">${[['mouth', '👄 شوێنی زمان و لێو'], ['pitch', '📈 ئاوازی دەنگ']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div id="mb"></div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    tab === 'mouth' ? mouth($('#mb')) : pitch($('#mb'));
  };
  function mouth(mb) {
    const m = MOUTH[snd];
    mb.innerHTML = `<div class="chips" style="margin-bottom:10px">${Object.entries(MOUTH).map(([k, v]) => `<button class="pchip en ${k === snd ? 'on' : ''}" data-s="${k}">${v.t.split(' (')[0].split(' /')[0]}</button>`).join('')}</div>
      <div class="card"><b class="en" style="font-size:19px">${esc(m.t)}</b><div style="margin:10px 0">${mouthSVG(m, true)}</div><div class="small muted center">بینینی لاتەنیشتی دەم: زمانی سوور و لێوەکان</div></div>
      <div class="card"><b>📍 چۆن؟</b><div style="margin-top:6px">${esc(m.ku)}</div>${m.bad ? `<div class="small" style="margin-top:8px;color:var(--bad)">⚠️ ${esc(m.bad)}</div>` : ''}</div>
      <div class="section-title">🎯 تاقیکردنەوە</div>${m.ex.map(w => `<div class="list-item"><button class="iconbtn" data-say="${esc(w)}">${ic('volume-2', 18)}</button><div class="main en" style="font-size:18px">${esc(w)}</div><button class="iconbtn" data-mic="${esc(w.split(' / ')[0])}">${ic('mic', 18)}</button></div>`).join('')}<div class="heard" id="hd"></div>`;
    $$('[data-s]', mb).forEach(b => b.onclick = () => { snd = b.dataset.s; mouth(mb); });
    $$('[data-say]', mb).forEach(b => b.onclick = () => speak(b.dataset.say.replace(' / ', '. '), { rate: .75 }));
    $$('[data-mic]', mb).forEach(b => b.onclick = async () => { const w = b.dataset.mic; const r = await listen(); if (!$('#hd')) return; if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const hit = r.alts.some(a => norm(a).includes(norm(w))); sfx(hit ? 'ok' : 'bad'); S.stats.speaks++; $('#hd').innerHTML = hit ? `✅ <span class="en">${esc(w)}</span>` : `❌ گوێی لێبوو: <span class="en">${esc(r.alts[0])}</span><div class="small">${esc(m.ku)}</div>`; });
  }
  function pitch(mb) {
    let k = 0;
    const one = () => {
      const [s, kind, ku] = PITCH_MODELS[k];
      mb.innerHTML = `<div class="tip small">لە ئینگلیزیدا ئاوازی دەنگ مانا دەگۆڕێت. گوێ لە ڕستەکە بگرە، پاشان بیڵێ؛ شەپۆلی دەنگت لەگەڵ شێوەی ئاوازی ڕەسەن بەراورد دەکرێت.</div>
        <div class="card hero center"><div class="en" style="font-size:22px;font-weight:700">${esc(s)}</div><div class="small" style="opacity:.85;margin-top:4px">${esc(ku)}</div></div><div id="cv">${curveSVG(modelCurve(kind))}</div>
        <div class="row" style="margin-top:10px"><button class="btn ghost grow" id="pl">${ic('volume-2', 18)} گوێ بگرە</button><button class="btn grow" id="rc">${ic('mic', 18)} بیڵێ (٣ چرکە)</button></div><div id="pr"></div>
        <div class="row" style="margin-top:10px"><button class="btn ghost grow" id="pv">◀</button><span class="chip">${k + 1}/${PITCH_MODELS.length}</span><button class="btn ghost grow" id="nx">▶</button></div>`;
      $('#pl').onclick = () => speak(s, { rate: .85 });
      $('#pv').onclick = () => { k = (k + PITCH_MODELS.length - 1) % PITCH_MODELS.length; one(); };
      $('#nx').onclick = () => { k = (k + 1) % PITCH_MODELS.length; one(); };
      $('#rc').onclick = async () => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast('ئەم مۆبایلە ڕێگە بە شیکاری دەنگ نادات'); return; }
        $('#rc').disabled = true; $('#pr').innerHTML = '<div class="center" style="margin-top:8px">🔴 قسە بکە...</div>';
        try {
          const raw = await recordPitch(3000), mine = normCurve(raw);
          if (!$('#cv')) return;
          if (!mine) { $('#pr').innerHTML = '<div class="tip small" style="margin-top:8px">دەنگەکەت زۆر کز بوو؛ بە دەنگی بەرزتر و نزیکتر لە مۆبایل بیڵێ.</div>'; }
          else {
            const model = modelCurve(kind), endM = model.slice(-10).reduce((a, b) => a + b) / 10 - model.slice(-20, -10).reduce((a, b) => a + b) / 10, endU = mine.slice(-10).reduce((a, b) => a + b) / 10 - mine.slice(-20, -10).reduce((a, b) => a + b) / 10;
            const same = Math.sign(endM) === Math.sign(endU) && Math.abs(endU) > .03, flat = Math.max(...mine) - Math.min(...mine) < .25;
            $('#cv').innerHTML = curveSVG(model, mine); addXP(3);
            $('#pr').innerHTML = `<div class="card small" style="margin-top:10px">${same ? '✅ ئاوازی کۆتایی ڕستەکەت ڕاستە (' + (endU > 0 ? 'بەرز بووەوە ↗' : 'دابەزی ↘') + ')' : '❌ کۆتایی ڕستەکەت ' + (endU > 0 ? 'بەرز بووەوە' : 'دابەزی') + '، بەڵام دەبوو ' + (endM > 0 ? 'بەرز ببێتەوە ↗' : 'دابەزێت ↘')}${flat ? '<br>🤖 دەنگت زۆر تەخت بوو (وەک ڕۆبۆت). ئینگلیزی زیاتر بەرز و نزم دەبێتەوە.' : ''}</div>`;
          }
        } catch (e) { $('#pr').innerHTML = '<div class="tip small" style="margin-top:8px">ڕێگەی مایکرۆفۆن نەدراوە.</div>'; }
        if ($('#rc')) $('#rc').disabled = false;
      };
    };
    one();
  }
  draw();
});

/* ---------- 5. TEXTING & CHAT NUANCE ---------- */
const TXT_LESSONS = [
  ['🔴 «Ok.» بە خاڵەوە', [['ok', 'ئاسایی، باشە'], ['okay!', 'دڵخۆش و گەرم'], ['Ok.', 'سارد یان تووڕە! (خاڵ لە نامەی کورتدا = ساردی)'], ['k', 'زۆر سارد، وەک «بەسە، گوێم پێ نییە»'], ['okayyy', 'گاڵتەئامێز یان دوودڵ']]],
  ['✅ وەڵامی ڕازیبوون', [['Sure', 'بەڵێ (ئاسایی). «Sure.» بە خاڵ دەکرێت کەمێک بێزار دەربکەوێت'], ['Sounds good!', 'ڕازیم و دڵخۆشم، بۆ پلان دانان'], ['Got it', 'تێگەیشتم (بۆ زانیاری یان ئەرک)'], ['Noted', 'تێبینیم کرد؛ فەرمی، لە کاردا، دەکرێت سارد دەربکەوێت'], ['Will do!', 'دەیکەم! (گەرم، لە کاردا)'], ['No worries', 'کێشە نییە (وەڵامی سوپاس یان ببورە)']]],
  ['🔤 کورتکراوەکان', [['lol', 'پێکەنین'], ['btw', 'by the way: بە بۆنەیەوە'], ['tbh', 'to be honest: ڕاستیت دەوێت'], ['idk', "I don't know"], ['np', 'no problem'], ['ty / thx', 'thank you'], ['omw', "on my way: لە ڕێگادام"], ['brb', 'be right back: ئێستا دێمەوە'], ['wdym', 'what do you mean'], ['ngl', 'not gonna lie: درۆ ناکەم'], ['fyi', 'for your information'], ['asap', 'as soon as possible'], ['eod', 'end of day: تا کۆتایی ڕۆژی کار'], ['lmk', 'let me know'], ['imo', 'in my opinion']]],
  ['😀 ئیمۆجی و خاڵبەندی', [['!', 'هێمای گەرمی و دۆستایەتی؛ لە ئیمەیڵی کاریشدا ئاساییە (Thanks!)'], ['...', 'دەکرێت وەک دوودڵی یان ناڕەزایی تێبگات'], ['🙂', 'لای گەنجان زۆرجار وەک پێکەنینی زۆرەملێ یان ساردی'], ['😂 / 💀', '💀 لای گەنجان مانای «لە پێکەنیندا مردم»'], ['👍', 'لە کاردا ئاسایی، بەڵام لە نێوان هاوڕێیاندا دەکرێت سارد دەربکەوێت'], ['ALL CAPS', 'هاوارکردن! خۆتی لێ بپارێزە']]],
  ['💼 Slack / ئیمەیڵی کار', [['Hi! Quick question: ...', 'تەنها «Hi» مەنێرە و چاوەڕێ مەکە؛ پرسیارەکە لەگەڵ سڵاوەکە بنێرە'], ['Just following up on...', 'شوێنکەوتنی نەرم کاتێک وەڵامیان نەداوەتەوە'], ['Happy to help!', 'بە خۆشحاڵییەوە (وەڵامی سوپاس)'], ['Let me check and get back to you.', 'با بپشکنم و وەڵامت دەدەمەوە'], ['Thanks in advance!', 'پێشوەختە سوپاس']]]
];
const TXT_QUIZ = [
  ['Your friend: "Want to grab pizza tonight?" 🍕', ['Sounds good!', 'Ok.', 'Noted.'], 0, '«Sounds good!» گەرم و دڵخۆشە. «Ok.» بە خاڵ سارد دەردەکەوێت و «Noted» زۆر فەرمییە.'],
  ['Boss on Slack: "Please send the report by 5."', ['k', 'Will do!', 'lol ok'], 1, '«Will do!» پیشەیی و گەرمە. «k» بێڕێزییە لەگەڵ بەڕێوەبەر.'],
  ['Friend: "Sorry I\'m late!!"', ['Ok.', 'No worries!', 'Noted'], 1, '«No worries!» دڵنیایی دەداتێ کە کێشە نییە. «Ok.» وا دەردەخات تووڕەیت.'],
  ['Colleague explains a new process to you.', ['Got it, thanks!', 'Sure.', 'omw'], 0, '«Got it» واتە تێگەیشتم. omw مانای «لە ڕێگادام»ـە.'],
  ['You get a message: "k"', ['They are happy', 'They might be annoyed or busy', 'They want to meet'], 1, 'یەک پیتی «k» زۆرجار نیشانەی ساردی، بێزاری یان زۆر سەرقاڵییە.'],
  ['Friend sends a funny meme.', ['💀💀', 'Noted.', 'Ok.'], 0, 'لای گەنجان 💀 یانی «زۆر پێکەنیم».'],
  ['You need a coworker\'s help on Slack.', ['Hi', 'Hi! Quick question: where is the Q3 file?', 'HELLO??'], 1, 'لە Slack تەنها «Hi» مەنێرە؛ ڕاستەوخۆ پرسیارەکەت لەگەڵ سڵاو بنێرە. CAPS = هاوار.'],
  ['Your client hasn\'t replied in 3 days.', ['WHY NO ANSWER', 'Just following up on my last email. 🙂', 'Just following up on my last email. Thanks!'], 2, '«Just following up» نەرمە. 🙂 لێرە دەکرێت پاسیڤ-ئەگرێسیڤ دەربکەوێت.']
];
function textTone(t) {
  const s = t.trim(), n = s.split(/\s+/).length, notes = [];
  if (/^(ok|k|sure|fine|noted|yes|no)\.$/i.test(s)) notes.push(['🧊', 'سارد دەردەکەوێت', 'وشەیەکی کورت لەگەڵ خاڵ وەک تووڕەیی تێدەگات. خاڵەکە لابەرە یان «!» زیاد بکە.', s.replace(/\.$/, '!')]);
  if (/^k$/i.test(s)) notes.push(['🧊', '«k» زۆر ساردە', 'لە جیاتی ئەوە بنووسە:', 'Okay, sounds good!']);
  if (s.length > 6 && s === s.toUpperCase() && /[A-Z]/.test(s)) notes.push(['📢', 'وەک هاوارکردنە', 'پیتی گەورە = هاوار. بە پیتی ئاسایی بنووسە.', s.charAt(0) + s.slice(1).toLowerCase()]);
  if (/\.\.\.$/.test(s) && n < 6) notes.push(['😶', '«...» نیگەرانی دروست دەکات', 'وەرگر وا تێدەگات شتێک ناخۆشت هەیە.', s.replace(/\.\.\.$/, '!')]);
  if (/^(hi|hello|hey)[!.]?$/i.test(s)) notes.push(['⏳', 'تەنها سڵاو', 'لە نامەی کاردا (Slack) پرسیارەکەش بنووسە تا وەرگر چاوەڕێ نەکات.', 'Hi! Quick question: ...']);
  if (/🙂$/.test(s)) notes.push(['🙂', 'ئەم ئیمۆجییە دەکرێت پاسیڤ-ئەگرێسیڤ بێت', 'بۆ گەرمی 😊 یان «!» باشترە.', s.replace(/🙂$/, '😊')]);
  return notes;
}
route('texting', scr => {
  let tab = 'learn';
  const draw = () => {
    scr.innerHTML = topbar('💬 زمانی نامە و سۆشیال میدیا') + `<div class="tip small">ئینگلیزیی واتسئاپ و Slack جیاوازە لە ئینگلیزیی کتێب. خاڵێک یان ئیمۆجییەک دەتوانێت تۆنی نامەکەت تەواو بگۆڕێت.</div><div class="seg" style="margin:12px 0">${[['learn', '📚 فێربوون'], ['quiz', '🎯 کام وەڵام؟'], ['check', '🔍 نامەکەم چۆن دەخوێنرێتەوە؟']].map(([k, t]) => `<button data-t="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div><div id="tb"></div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    const tb = $('#tb');
    if (tab === 'learn') tb.innerHTML = TXT_LESSONS.map(([t, l]) => `<div class="section-title">${t}</div><div class="card" style="padding:6px 14px">${l.map(x => `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line2);align-items:flex-start"><div class="cm me en" style="margin:0;flex:none;max-width:45%;padding:6px 10px">${esc(x[0])}</div><div class="small grow">${esc(x[1])}</div></div>`).join('')}</div>`).join('');
    else if (tab === 'quiz') { let i = 0, ok = 0; const qs = shuffle(TXT_QUIZ.slice()); const one = () => { if (i >= qs.length) { addXP(8 + ok); tb.innerHTML = `<div class="card center"><div style="font-size:44px">💬</div><b>${ok}/${qs.length}</b><button class="btn" id="ag" style="margin-top:10px">🔁</button></div>`; $('#ag').onclick = draw; return; } const [q, o, a, ex] = qs[i]; tb.innerHTML = `<div class="small muted">${i + 1}/${qs.length}</div><div class="cm them en" style="max-width:none;margin:8px 0 14px">${esc(q)}</div><div class="small muted" style="margin-bottom:6px">باشترین وەڵام؟</div>${o.map((x, k) => `<button class="choice en" data-k="${k}">${esc(x)}</button>`).join('')}`; $$('.choice', tb).forEach(b => b.onclick = () => { const r = +b.dataset.k === a; if (r) ok++; sfx(r ? 'ok' : 'bad'); $$('.choice', tb).forEach((x, k) => { x.onclick = null; if (k === a) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); }); tb.insertAdjacentHTML('beforeend', `<div class="tip small" style="margin-top:10px">${esc(ex)}</div><button class="btn" id="nx" style="margin-top:10px">داهاتوو</button>`); $('#nx').onclick = () => { i++; one(); }; }); }; one(); }
    else { tb.innerHTML = `<div class="small muted">نامەیەک بنووسە (وەک ئەوەی بۆ هاوڕێ یان هاوکار دەینێریت):</div><textarea id="tm" rows="2" class="en" style="direction:ltr;margin-top:6px" placeholder="Ok."></textarea><div class="seg" id="to" style="margin:8px 0">${[['friend', '😄 هاوڕێ'], ['boss', '👔 کار']].map(([k, t], n) => `<button data-c="${k}" class="${n ? '' : 'on'}">${t}</button>`).join('')}</div><button class="btn" id="ck">🔍 پشکنین</button><div id="co"></div>`;
      let ctx = 'friend'; $$('[data-c]', tb).forEach(b => b.onclick = () => { ctx = b.dataset.c; $$('[data-c]', tb).forEach(x => x.classList.toggle('on', x === b)); });
      $('#ck').onclick = () => { const t = $('#tm').value.trim(); if (!t) return; const n = textTone(t), tn = typeof toneAnalyze === 'function' && ctx === 'boss' ? toneAnalyze(t, 'boss') : null, g = checkText(t).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i'); addXP(2);
        $('#co').innerHTML = `<div class="cm me en" style="margin:12px 0 8px auto">${esc(t)}</div>` + (n.length || (tn && tn.issues.length) || g.length ? n.map(x => `<div class="card"><b>${x[0]} ${x[1]}</b><div class="small">${esc(x[2])}</div>${x[3] ? `<div class="tone-better en">${esc(x[3])}</div>` : ''}</div>`).join('') + (tn && tn.issues.length ? toneHTML(tn) : '') + (g.length ? `<div class="card small">🧩 <span class="en"><s>${esc(g[0].found)}</s> → ${esc(g[0].r)}</span></div>` : '') : '<div class="card small">✅ نامەکەت سروشتی و دۆستانەیە.</div>'); };
    }
  };
  draw();
});
