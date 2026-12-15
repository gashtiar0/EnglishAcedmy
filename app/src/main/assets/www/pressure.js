/* ===================== SPEAKING UNDER PRESSURE =====================
   Real conversations are messy: people interrupt, change topic, talk fast, and it is noisy.
   This simulator trains exactly that. */
const PRESSURE_SCENES = [
  { id: 'party', e: '🎉', t: 'ئاهەنگی قەرەباڵغ', who: 'Jake', noise: 'party', q: ['So, what do you do?', 'How do you know Sarah?', 'Have you been to one of her parties before?', 'What kind of music are you into?', 'Oh, did you see the match last night?', 'Where are you from originally?', 'Do you like living here?', 'What are your plans for the summer?'] },
  { id: 'interview', e: '💼', t: 'چاوپێکەوتنی کاری خێرا', who: 'Mr. Collins', noise: 'office', q: ['Tell me about yourself. Briefly.', 'Why should we hire you and not someone else?', 'What is your biggest weakness?', 'Give me an example of a problem you solved.', 'Where do you see yourself in five years?', 'Why are you leaving your current job?', 'What salary are you expecting?', 'Do you have any questions for me?'] },
  { id: 'market', e: '🛒', t: 'فرۆشگای قەرەباڵغ', who: 'Shopkeeper', noise: 'street', q: ['Yes? What do you need?', 'Which size? Small, medium or large?', 'That one is forty dollars. Okay?', 'Cash or card?', 'Anything else? Quickly, there\'s a line behind you.', 'Do you want a bag for that?'] },
  { id: 'street', e: '🚦', t: 'شەقامی پڕ ژاوەژاو', who: 'Tourist', noise: 'street', q: ['Excuse me! Do you know where the train station is?', 'Is it far? I\'m really late!', 'Which bus should I take?', 'Wait, where can I buy a ticket?', 'Sorry, can you say that again? It\'s so loud here!', 'Is there a taxi stand near here?'] },
  { id: 'cafe', e: '☕', t: 'کافێی پڕ لە خەڵک', who: 'Emma', noise: 'cafe', q: ['Hey! Long time no see! How have you been?', 'What are you up to these days?', 'Wait, did you move? Where do you live now?', 'How is your English going, by the way?', 'Have you watched anything good recently?', 'We should travel together. Where would you go?'] }
];
const INTERRUPTS = ['Sorry, sorry, can I just jump in?', 'Wait, wait. Before you finish,', 'Oh! That reminds me,', 'Sorry, quick question,', 'Hang on, hang on.', 'Oh really? Hmm, anyway,'];
const SWITCHES = ['Totally random, but', 'Anyway, changing the subject,', 'By the way,', 'Oh, I almost forgot,'];
const SURVIVAL = [['Sorry, could you say that again?', 'ببورە، دەتوانیت دووبارەی بکەیتەوە؟'], ['As I was saying...', 'وەک دەمگوت...'], ['Can I just finish my point?', 'دەتوانم قسەکەم تەواو بکەم؟'], ['Let me think for a second...', 'با چرکەیەک بیر بکەمەوە...'], ['Sorry, it\'s really loud here.', 'ببورە، لێرە زۆر ژاوەژاوە.'], ['Good question! Well...', 'پرسیارێکی باشە! باشە...'], ['Sorry, I lost my train of thought.', 'ببورە، قسەکەم لەبیرچوو.'], ['Hold on, what were you saying?', 'چاوەڕێ بکە، چیت دەگوت؟']];
const LEVELS_P = { calm: ['😌 ئارام', 0, 9000, 0.95, 0], medium: ['😬 مامناوەند', 0.06, 6000, 1.1, 0.35], hard: ['🔥 سەخت', 0.12, 4000, 1.25, 0.7] };

/* procedural background noise (no audio files needed) */
function noiseStart(kind, vol) {
  if (!vol) return () => {};
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const len = actx.sampleRate * 2, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0);
    let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = kind === 'street' ? last * 3.5 : w; }
    const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = actx.createBiquadFilter(); f.type = kind === 'street' ? 'lowpass' : 'bandpass'; f.frequency.value = kind === 'street' ? 500 : kind === 'party' ? 900 : 700; f.Q.value = kind === 'street' ? .7 : 1.2;
    const g = actx.createGain(); g.gain.value = vol;
    // babble: amplitude wobble like many people talking
    const lfo = actx.createOscillator(), lg = actx.createGain(); lfo.frequency.value = kind === 'party' ? 5.5 : 3.2; lg.gain.value = kind === 'street' ? vol * .2 : vol * .6; lfo.connect(lg); lg.connect(g.gain);
    src.connect(f); f.connect(g); g.connect(actx.destination); src.start(); lfo.start();
    const extras = setInterval(() => { // horns, cups, laughter-like chirps
      const o = actx.createOscillator(), og = actx.createGain(); const t = actx.currentTime;
      if (kind === 'street') { o.type = 'square'; o.frequency.value = 380 + Math.random() * 120; og.gain.setValueAtTime(vol * .5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + .45); }
      else { o.type = 'sine'; o.frequency.value = 2200 + Math.random() * 1800; og.gain.setValueAtTime(vol * .35, t); og.gain.exponentialRampToValueAtTime(0.0001, t + .12); }
      o.connect(og); og.connect(actx.destination); o.start(t); o.stop(t + .5);
    }, kind === 'street' ? 5200 : 2600);
    return () => { try { src.stop(); lfo.stop(); clearInterval(extras); g.disconnect(); } catch (e) {} };
  } catch (e) { return () => {}; }
}

route('pressure', scr => {
  let lv = S.pressureLv || 'medium';
  const draw = () => {
    scr.innerHTML = topbar('😤 قسەکردن لەژێر فشاردا') + `<div class="card hero"><b style="font-size:18px">ئامادەبە بۆ گفتوگۆی ڕاستەقینە</b><div class="small" style="opacity:.9;margin-top:4px">لە ژیانی ڕاستەقینەدا خەڵک چاوەڕێت ناکەن: قسەت پێدەبڕن، لەپڕ بابەت دەگۆڕن، خێرا قسە دەکەن و شوێنەکە ژاوەژاوە. ئەم ڕاهێنانە هەمان فشارت بۆ دروست دەکات تا لە ژیانی ڕاستەقینەدا نەشڵەژێیت.</div></div>
      <div class="small muted" style="margin:4px 4px 6px">ئاستی فشار</div><div class="seg" id="lv" style="margin-bottom:14px">${Object.entries(LEVELS_P).map(([k, v]) => `<button data-l="${k}" class="${k === lv ? 'on' : ''}">${v[0]}</button>`).join('')}</div>
      <div class="small muted" style="margin-bottom:12px">${lv === 'calm' ? 'بێ ژاوەژاو، بێ پچڕاندن، کاتی زۆر.' : lv === 'medium' ? 'ژاوەژاوی مامناوەند، هەندێکجار قسەت پێدەبڕن، ٦ چرکە کات بۆ دەستپێکردن.' : 'ژاوەژاوی بەرز، زۆرجار قسەت پێدەبڕن، قسەی خێرا، تەنها ٤ چرکە بۆ وەڵام.'}</div>
      ${PRESSURE_SCENES.map(s => `<button class="list-item tap" style="width:100%" data-s="${s.id}"><div style="font-size:32px">${s.e}</div><div class="main" style="text-align:start"><b>${s.t}</b><div class="small muted en">${esc(s.who)} · ${s.q.length} questions</div></div>${ic('chevron-left', 20)}</button>`).join('')}
      <div class="section-title">${ic('shield', 18)} ڕستەکانی ڕزگاربوون</div><div class="small muted" style="margin:-6px 4px 8px">ئەمانە لەبەر بکە بۆ کاتێک قسەت پێدەبڕن یان تێناگەیت:</div>
      ${SURVIVAL.map(x => `<div class="list-item"><button class="iconbtn" data-say="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')}`;
    $$('#lv button').forEach(b => b.onclick = () => { lv = b.dataset.l; S.pressureLv = lv; save(); draw(); });
    $$('[data-s]').forEach(b => b.onclick = () => go('pressurerun', { id: b.dataset.s, lv }));
    $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  };
  draw();
});

route('pressurerun', (scr, p) => {
  const sc = PRESSURE_SCENES.find(x => x.id === p.id), L = LEVELS_P[p.lv];
  const [, vol, patience, rate, pInt] = L;
  let alive = true, stopNoise = () => {}, i = 0; const log = [];
  const qs = shuffle(sc.q).slice(0, 6);
  scr.className = 'full';
  scr.innerHTML = `<div class="press"><div class="press-top"><button class="back" id="bk">${ic('x', 20)}</button><div class="grow"><b>${sc.e} ${sc.t}</b><div class="small" style="opacity:.7">${L[0]}</div></div><div class="chip" id="cnt">1/${qs.length}</div></div>
    <div class="press-stage"><div class="tutor-head" id="av" style="width:110px;height:110px;margin:0 auto">${charSVG(sc.who)}</div><div class="en press-name">${esc(sc.who)}</div><div class="press-bub en" id="bub"></div></div>
    <div class="press-bottom"><div class="press-meter"><i id="meter"></i></div><div class="center small" id="st" style="min-height:22px;color:var(--gold)"></div><div class="heard" id="hd" style="min-height:52px"></div><button class="btn" id="go">${ic('play', 20)} دەستپێبکە</button></div></div>`;
  $('#bk').onclick = back;
  const talk = on => $('#av') && $('#av').classList.toggle('talk', on);
  async function say(t) { $('#bub').textContent = t; talk(true); await speak(t, { rate, gender: voiceFor([sc.who], 0) }); talk(false); }
  async function turn(q, k) {
    if (!alive) return;
    $('#cnt').textContent = (k + 1) + '/' + qs.length; $('#hd').textContent = '';
    await say(q); if (!alive) return;
    let first = null, interrupted = false, poked = false; const t0 = Date.now();
    $('#st').textContent = '🎙️ ئێستا وەڵام بدەرەوە!'; sfx('tick');
    const meterStart = Date.now(); const mt = setInterval(() => { const m = $('#meter'); if (!m) return; const pct = first ? 100 : Math.min(100, 100 * (Date.now() - meterStart) / patience); m.style.width = pct + '%'; m.style.background = first ? 'var(--ok)' : pct > 70 ? 'var(--bad)' : 'var(--gold)'; }, 100);
    const pat = setTimeout(() => { if (!first) { poked = true; stopListen(); } }, patience);
    let r = await listen(t => { $('#hd').textContent = t; if (!first) { first = Date.now(); if (Math.random() < pInt && k < qs.length - 1) setTimeout(() => { if (alive && !interrupted) { interrupted = true; stopListen(); } }, 2200 + Math.random() * 1600); } });
    clearTimeout(pat);
    if (!alive) { clearInterval(mt); return; }
    if (poked && !first) {
      $('#st').textContent = '⏰ زۆر بێدەنگ بوویت!'; await say(pick(['Hello? Are you still there?', 'Um... did you hear me?', 'Hey, you okay?'])); if (!alive) return;
      $('#st').textContent = '🎙️ خێرا وەڵام بدەرەوە!';
      r = await listen(t => { $('#hd').textContent = t; if (!first) first = Date.now(); });
    }
    clearInterval(mt);
    const said = r.ok ? r.alts[0] : ($('#hd').textContent || '');
    log.push({ q, said, lat: first ? (first - t0) / 1000 : patience / 1000, interrupted, poked, words: said.split(/\s+/).filter(Boolean).length });
    S.stats.speaks++; questProgress('speak');
    if (interrupted) { sfx('bad'); $('#st').textContent = '✋ قسەکەیان پێبڕیت!'; await say(pick(INTERRUPTS)); }
    else if (k < qs.length - 1 && Math.random() < pInt * .5) { await say(pick(SWITCHES)); }
  }
  async function run() {
    $('#go').classList.add('hide');
    stopNoise = noiseStart(sc.noise, vol);
    for (let k = 0; k < qs.length && alive; k++) await turn(qs[k], k);
    stopNoise();
    if (alive) finish();
  }
  function finish() {
    const answered = log.filter(l => l.words >= 2).length, lat = log.reduce((a, l) => a + l.lat, 0) / Math.max(1, log.length);
    const ints = log.filter(l => l.interrupted).length, words = log.reduce((a, l) => a + l.words, 0);
    const score = Math.round(Math.max(0, Math.min(100, answered / log.length * 60 + Math.max(0, 25 - lat * 4) + Math.min(15, words / 5))));
    addXP(15 + Math.round(score / 10)); confetti(); sfx('win');
    const tips = [];
    if (lat > 3) tips.push('هێواش دەست بە وەڵام دەکەیت. بۆ کڕینی کات بڵێ: «Good question! Well...» یان «Let me think...»');
    if (ints) tips.push('کاتێک قسەت پێدەبڕن، مەشڵەژێ: بڵێ «Sorry, as I was saying...» و بەردەوام بە.');
    if (answered < log.length) tips.push('هەندێک پرسیارت بێ وەڵام مایەوە. وەڵامی کورتیش باشترە لە بێدەنگی: «Yeah, I think so!»');
    if (words / Math.max(1, log.length) < 6) tips.push('وەڵامەکانت کورتن. هەوڵبدە یەک ڕستەی زیاتر بڵێیت: وەڵام + هۆکار.');
    if (!tips.length) tips.push('نایاب بوو! ئاستی فشار بەرزتر بکەرەوە 🔥');
    scr.className = '';
    scr.innerHTML = topbar('😤 ئەنجام') + `<div class="card hero center"><div class="small" style="opacity:.8">ئاستی بەرگەگرتن</div><div class="disp" style="font-size:52px;font-weight:800">${score}%</div></div>
      <div class="grid3"><div class="card center"><div class="en" style="font-size:22px;font-weight:800;color:var(--gold)">${lat.toFixed(1)}s</div><div class="small muted">کاتی دەستپێکردن</div></div><div class="card center"><div class="en" style="font-size:22px;font-weight:800;color:var(--ok)">${answered}/${log.length}</div><div class="small muted">وەڵام</div></div><div class="card center"><div class="en" style="font-size:22px;font-weight:800;color:var(--bad)">${ints}</div><div class="small muted">پچڕان</div></div></div>
      <div class="card"><b>🧑‍🏫 ئامۆژگاری</b>${tips.map(t => `<div class="small" style="margin-top:8px">• ${esc(t)}</div>`).join('')}</div>
      ${log.map(l => `<div class="card" style="padding:10px 14px"><div class="small en" style="color:var(--gold)">${esc(l.q)}</div><div class="en">${esc(l.said || '—')}</div><div class="small muted">${l.lat.toFixed(1)}s ${l.interrupted ? '· ✋ پچڕا' : ''} ${l.poked ? '· ⏰ بێدەنگی' : ''}</div></div>`).join('')}
      <div class="row"><button class="btn ghost grow" id="ag">🔁 دووبارە</button><button class="btn grow" onclick="back()">تەواو</button></div>`;
    $('#ag').onclick = () => go('pressurerun', p, { replace: true });
  }
  $('#go').onclick = run;
  return () => { alive = false; stopNoise(); stopListen(); stopSpeak(); };
});
