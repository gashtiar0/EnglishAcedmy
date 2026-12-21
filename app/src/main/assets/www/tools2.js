/* ===================== SPEAKING TOOLS, GAMES, CALLS, PROFILE, SETTINGS, LOCK ===================== */

/* ---------------- PRONUNCIATION TRAINER ---------------- */
route('sounds', scr => {
  scr.innerHTML = topbar('👄 ڕاهێنەری دەربڕین') + '<div class="tip" style="margin-bottom:12px">ئەمانە ئەو دەنگانەن کە کورد زۆرترین کێشەی لەگەڵیان هەیە. گوێ بگرە، دووبارەی بکەرەوە و نمرە وەربگرە.</div>' +
    SOUNDS.map(s => `<div class="list-item tap" data-s="${s.id}"><div style="font-size:30px">${S.soundsDone[s.id] ? '✅' : s.icon}</div><div class="main"><b>${s.title}</b><div class="en small muted">${s.ipa}</div></div><div>◀</div></div>`).join('');
  $$('[data-s]').forEach(x => x.onclick = () => go('sound', { id: x.dataset.s }));
});
route('sound', (scr, p) => {
  const s = SOUNDS.find(x => x.id === p.id); let alive = true;
  const items = s.words.map(w => ({ en: w, t: 'w' })).concat(s.sentences.map(x => ({ en: x, t: 's' })));
  scr.innerHTML = topbar(s.icon + ' ' + s.title) + `<div class="card hero"><div class="en" style="font-size:30px;font-weight:900">${s.ipa}</div><div style="margin-top:6px">${esc(s.tip)}</div></div>` +
    items.map((it, k) => `<div class="list-item" data-k="${k}"><button class="iconbtn" data-say="${k}">🔊</button><div class="main"><div class="en" style="font-size:${it.t === 'w' ? 20 : 16}px;font-weight:700">${esc(it.en)}</div><div class="small" data-r="${k}"></div></div><button class="iconbtn" data-mic="${k}">🎙️</button></div>`).join('');
  let scores = {};
  $$('[data-say]').forEach(b => b.onclick = () => speak(items[+b.dataset.say].en, { slow: true }));
  $$('[data-mic]').forEach(b => b.onclick = async () => {
    const k = +b.dataset.mic, it = items[k]; b.textContent = '👂'; b.style.background = 'var(--bad)';
    const r = await listen(); if (!alive) return; b.textContent = '🎙️'; b.style.background = '';
    const out = $('[data-r="' + k + '"]');
    if (!r.ok) { out.textContent = speechErrText(r.err); return; }
    const bs = bestSim(it.en, r.alts), pct = Math.round(bs.score * 100); scores[k] = pct;
    out.innerHTML = `<span class="en">${esc(bs.text)}</span> · <b style="color:${pct >= 80 ? 'var(--ok)' : pct >= 60 ? 'var(--gold)' : 'var(--bad)'}">${pct}%</b> ${pct >= 80 ? '🌟' : ''}`;
    sfx(pct >= 70 ? 'ok' : 'bad'); S.stats.speaks++; questProgress('speak'); if (pct >= 90) S.stats.goodSpeaks++;
    if (Object.values(scores).filter(v => v >= 70).length >= 6 && !S.soundsDone[s.id]) { S.soundsDone[s.id] = 1; addXP(15); confetti(); toast('🌟 ئەم دەنگەت فێربوویت! +١٥ XP'); }
    save();
  });
  return () => { alive = false; };
});

/* ---------------- SHADOWING ---------------- */
route('shadow', scr => {
  const list = shuffle(allSentences(S.level)).slice(0, 8); let i = 0, alive = true, total = 0;
  function show() {
    if (i >= list.length) { addXP(12); confetti(); scr.innerHTML = topbar('🪞 سێبەر') + `<div class="center" style="padding-top:30px"><div class="mascot">🪞</div><h2>تەواو!</h2><div class="score" style="color:var(--gold)">${Math.round(total / list.length)}%</div><div class="muted">تێکڕای نمرە · +١٢ XP</div><button class="btn" style="margin-top:20px" onclick="back()">گەڕانەوە</button></div>`; return; }
    const s = list[i];
    scr.innerHTML = topbar('🪞 سێبەر (Shadowing)', `<span class="chip">${kuNum(i + 1)}/${kuNum(list.length)}</span>`) +
      `<div class="tip small">ڕێگای ئەکتەر و وەرگێڕە پیشەییەکان: گوێ بگرە، ڕێک وەک ئەو بیڵێ، هەمان خێرایی و هەمان ئاواز.</div>
      <div class="card center" style="margin-top:14px"><div class="en" style="font-size:22px;font-weight:800">${tapWords(s.en)}</div><div class="muted" style="margin-top:6px">${esc(s.ku)}</div></div>
      <div class="row" style="justify-content:center;gap:12px"><button class="btn sm ghost" id="a">🔊 ئاسایی</button><button class="btn sm ghost" id="b">🐢 هێواش</button></div>
      <button class="mic" id="mic">🎙️</button><div class="heard" id="hd"></div><div id="nx"></div>`;
    $('#a').onclick = () => speak(s.en); $('#b').onclick = () => speak(s.en, { slow: true });
    setTimeout(() => speak(s.en), 300);
    $('#mic').onclick = async () => {
      $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').classList.remove('on');
      if (!r.ok) { $('#hd').innerHTML = '<span class="small muted">' + speechErrText(r.err) + '</span>'; return; }
      const b = bestSim(s.en, r.alts), pct = Math.round(b.score * 100);
      S.stats.speaks++; questProgress('speak'); sfx(pct >= 70 ? 'ok' : 'bad');
      $('#hd').innerHTML = markWords(s.en, b.text) + `<div class="score" style="color:${pct >= 70 ? 'var(--ok)' : 'var(--bad)'}">${pct}%</div>`;
      $('#nx').innerHTML = '<div class="row"><button class="btn ghost grow" id="re">🔁 دووبارە</button><button class="btn grow" id="go">داهاتوو ◀</button></div>';
      $('#re').onclick = () => show(); $('#go').onclick = () => { total += pct; srsAdd(s.en, s.ku); i++; show(); };
    };
  }
  show();
  return () => { alive = false; };
});

/* ---------------- CONVERSATION PARTNER ---------------- */
route('partner', scr => {
  scr.innerHTML = topbar('🗣️ هاوڕێی گفتوگۆ') + '<div class="tip" style="margin-bottom:12px">گفتوگۆیەکی ڕاستەقینە بە دەنگ. کەسەکە قسەت لەگەڵ دەکات، تۆش بە دەنگی خۆت وەڵامی دەدەیتەوە. ئەگەر گیرت خوارد، پێشنیارەکان یارمەتیت دەدەن.</div>' +
    SCENARIOS.map(s => `<div class="list-item tap" data-s="${s.id}"><div style="font-size:34px">${s.icon}</div><div class="main"><b>${s.title}</b><div class="en small muted">${esc(s.who)}</div></div><span class="level-badge small" style="background:${levelColor(s.level)};font-size:11px;padding:1px 8px">${s.level}</span>${S.scenariosDone[s.id] ? '✅' : ''}</div>`).join('');
  $$('[data-s]').forEach(x => x.onclick = () => go('convo', { id: x.dataset.s }));
});
route('convo', (scr, p) => {
  const sc = SCENARIOS.find(x => x.id === p.id); let i = 0, alive = true, scores = [];
  scr.innerHTML = topbar(sc.icon + ' ' + sc.title) + '<div class="dlg" id="dlg"></div><div id="ctl"></div><div style="height:30px"></div>';
  const bub = (mine, html) => { const el = document.createElement('div'); el.className = 'msg ' + (mine ? 'b' : 'a'); el.innerHTML = `<div class="av">${mine ? '🫵' : charSVG(sc.who)}</div><div class="bub">${html}</div>`; $('#dlg').appendChild(el); el.scrollIntoView({ behavior: 'smooth', block: 'end' }); };
  async function step() {
    if (!alive) return;
    if (i >= sc.steps.length) return end();
    const st = sc.steps[i];
    bub(false, `<div class="who en">${esc(sc.who)}</div><div class="t en">${tapWords(st.bot[0])}</div><div class="k">${esc(st.bot[1])}</div>`);
    await speak(st.bot[0], { gender: genderOf(sc.who) });
    if (!alive) return;
    $('#ctl').innerHTML = `<div class="card"><div class="small muted">💡 دەتوانیت ئەمانە بڵێیت (یان هەر شتێکی گونجاو):</div>${st.replies.map(r => `<div class="row" style="margin:8px 0"><button class="iconbtn" data-say="${esc(r[0])}" style="width:36px;height:36px;font-size:16px">🔊</button><div><div class="en" style="font-weight:700">${esc(r[0])}</div><div class="small muted">${esc(r[1])}</div></div></div>`).join('')}<button class="mic" id="mic">🎙️</button><div class="heard" id="hd"></div><button class="btn sm ghost" id="rep" style="margin:auto">🔁 دووبارە بیڵێرەوە</button></div>`;
    $('#ctl').scrollIntoView({ behavior: 'smooth', block: 'end' });
    $$('[data-say]', $('#ctl')).forEach(b => b.onclick = () => speak(b.dataset.say));
    $('#rep').onclick = () => speak(st.bot[0], { slow: true });
    $('#mic').onclick = async () => {
      $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').classList.remove('on');
      if (!r.ok) { $('#hd').innerHTML = '<span class="small muted">' + speechErrText(r.err) + '</span>'; return; }
      let best = { score: 0, text: r.alts[0] }, target = st.replies[0][0];
      for (const rep of st.replies) { const b = bestSim(rep[0], r.alts); if (b.score > best.score) { best = b; target = rep[0]; } }
      const pct = Math.round(best.score * 100), said = r.alts[0];
      S.stats.speaks++; questProgress('speak');
      // free answer accepted if it is long enough (real conversation), graded answers if close to a suggestion
      const free = norm(said).split(' ').length >= 2;
      if (pct >= 55 || free) {
        scores.push(pct >= 55 ? pct : 70); sfx('ok');
        bub(true, `<div class="t en">${esc(said)}</div>${pct >= 55 ? `<div class="k">${pct}% ${pct >= 85 ? '🌟' : '👍'}</div>` : '<div class="k">وەڵامی خۆت 👍</div>'}`);
        const chk = checkText(said).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
        if (chk.length) bub(false, `<div class="small">🧑‍🏫 تێبینی: <span class="en"><s>${esc(chk[0].found)}</s> → <b>${esc(chk[0].r)}</b></span><div>${esc(chk[0].k)}</div></div>`);
        else if (typeof toneAnalyze === 'function') { const tr = toneAnalyze(said, /hotel|restaurant|shop|airport|doctor|interview|bank/i.test(sc.id) ? 'stranger' : 'friend'); if (tr.issues.length && tr.better.length) bub(false, `<div class="small">🎭 ${esc(tr.issues[0][1])}<div class="en">💡 ${esc(tr.better[0])}</div></div>`); }
        $('#ctl').innerHTML = ''; i++; await sleep(500); step();
      } else { sfx('bad'); $('#hd').innerHTML = `<span class="en">${esc(said)}</span><div class="small muted">تێنەگەیشتم 🤔 دووبارە هەوڵبدەرەوە یان یەکێک لە پێشنیارەکان بڵێ</div>`; }
    };
  }
  function end() {
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / Math.max(1, scores.length));
    S.scenariosDone[sc.id] = 1; addXP(20); confetti(); sfx('win');
    $('#ctl').innerHTML = `<div class="card center"><div class="mascot">${sc.icon}</div><h3>گفتوگۆکە تەواو بوو!</h3><div class="score" style="color:var(--gold)">${avg}%</div><div class="small muted">+٢٠ XP</div><div class="row" style="margin-top:12px"><button class="btn ghost grow" id="ag">🔁 دووبارە</button><button class="btn grow" onclick="back()">تەواو</button></div></div>`;
    $('#ag').onclick = () => go('convo', { id: sc.id }, { replace: true });
  }
  setTimeout(step, 400);
  return () => { alive = false; };
});

/* ---------------- PRACTICE CALLS ---------------- */
route('calls', scr => {
  scr.innerHTML = topbar('📞 پەیوەندی ڕاهێنان') + `<div class="card hero"><div class="row"><div style="font-size:46px">📲</div><div><b style="font-size:18px">تەلەفۆنەکەت لێدەدات!</b><div class="small" style="opacity:.9">ڕۆژانە لە کاتێکی هەڕەمەکیدا «ئوتێل، کۆمپانیا یان گەشتیارێک» پەیوەندیت پێوە دەکات و دەبێت بە ئینگلیزی وەڵام بدەیتەوە. باشترین ڕێگا بۆ شکاندنی ترسی قسەکردن.</div></div></div></div>
    <div class="card setting"><div class="grow"><b>پەیوەندی هەڕەمەکی ڕۆژانە</b><div class="small muted">ڕۆژانە یەک پەیوەندی لە نێوان ١١ی بەیانی تا ٩ی ئێوارە</div></div><button class="switch ${S.calls ? 'on' : ''}" id="sw"></button></div>
    <button class="btn" id="now">📞 ئێستا پەیوەندیم پێوە بکە</button><button class="btn ghost" id="test" style="margin-top:10px">⏱ ١٠ چرکەی تر تاقی بکەرەوە</button>
    <div class="section-title">🎭 یان کەسێک هەڵبژێرە</div>` +
    SCENARIOS.map(s => `<div class="list-item tap" data-c="${s.id}"><div style="font-size:30px">${s.icon}</div><div class="main"><b class="en">${esc(s.who)}</b><div class="small muted">${s.title}</div></div><div>📞</div></div>`).join('');
  $('#sw').onclick = () => { S.calls = !S.calls; save(); $('#sw').classList.toggle('on', S.calls); syncCalls(); toast(S.calls ? '📞 پەیوەندی ڕۆژانە چالاک کرا' : 'پەیوەندی ڕۆژانە ناچالاک کرا'); if (S.calls) try { A && A.requestNotifications(); } catch (e) {} };
  $('#now').onclick = () => go('call', { id: pick(SCENARIOS).id });
  $('#test').onclick = () => { try { A && A.requestNotifications(); A ? A.testCall() : toast('تەنها لەسەر مۆبایل'); toast('📲 ١٠ چرکەی تر تەلەفۆنەکەت لێدەدات. ئەپەکە دابخە!', 3500); } catch (e) {} };
  $$('[data-c]').forEach(x => x.onclick = () => go('call', { id: x.dataset.c }));
});
function syncCalls() { try { A && A.setFakeCalls(!!S.calls, JSON.stringify(SCENARIOS.map(s => ({ id: s.id, who: s.who })))); } catch (e) {} }
route('call', (scr, p) => {
  const sc = SCENARIOS.find(x => x.id === p.id) || SCENARIOS[0]; let alive = true, t0 = 0, timer = 0, subs = true, i = 0, ringI = 0;
  scr.className = 'full'; $('#nav').classList.add('hide');
  const wrap = document.createElement('div'); wrap.className = 'call'; scr.appendChild(wrap);
  function ringing() {
    wrap.innerHTML = `<div class="sub">📞 پەیوەندی دێت...</div><div class="avatar ring"><div style="position:relative;width:100%;height:100%;border-radius:50%;overflow:hidden">${charSVG(sc.who)}</div></div><div class="name en">${esc(sc.who)}</div><div class="sub en">+1 (555) 0${100 + Math.floor(Math.random() * 899)}</div>
      <div class="btns"><button class="cb dec" id="dec">📵</button><button class="cb acc" id="acc">📞</button></div><div class="small" style="opacity:.6;margin-top:18px">وەڵامی بدەرەوە و بە ئینگلیزی قسە بکە</div>`;
    ringI = setInterval(() => { sfx('tick'); vib(300); }, 1200);
    $('#dec').onclick = () => { clearInterval(ringI); back(); };
    $('#acc').onclick = () => { clearInterval(ringI); inCall(); };
  }
  function inCall() {
    t0 = Date.now();
    wrap.innerHTML = `<div class="avatar">${charSVG(sc.who)}</div><div class="name en">${esc(sc.who)}</div><div class="sub" id="tm">00:00</div><div class="subs" id="sb"></div><div class="heard" id="hd" style="color:#fff"></div>
      <div class="btns" style="gap:26px;align-items:center"><button class="cb" style="background:rgba(255,255,255,.15)" id="cc">💬</button><button class="cb" style="background:linear-gradient(135deg,#6366F1,#EC4899);width:86px;height:86px" id="mic">🎙️</button><button class="cb dec" id="end">📵</button></div>`;
    timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const el = $('#tm'); if (el) el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    $('#end').onclick = () => finish(true);
    $('#cc').onclick = () => { subs = !subs; $('#cc').style.opacity = subs ? 1 : .5; toast(subs ? 'ژێرنووس پیشان دەدرێت' : 'ژێرنووس شاردرایەوە — ئاستی سەخت!'); botTurn(true); };
    botTurn();
  }
  async function botTurn(redraw) {
    if (!alive) return;
    if (i >= sc.steps.length) return finish(false);
    const st = sc.steps[i];
    $('#sb').innerHTML = subs ? `<div class="en">${esc(st.bot[0])}</div><div class="small" style="opacity:.8">${esc(st.bot[1])}</div><div class="small" style="opacity:.6;margin-top:10px">💡 ${st.replies.map(r => '<span class="en">' + esc(r[0]) + '</span>').join(' / ')}</div>` : '<div style="font-size:40px">🔊</div>';
    if (redraw) return;
    await speak(st.bot[0], { gender: genderOf(sc.who) });
    if (!alive) return;
    $('#hd').innerHTML = '<span class="small" style="opacity:.7">🎙️ دەست لە مایکرۆفۆن بدە و وەڵام بدەرەوە</span>';
    $('#mic').onclick = async () => {
      $('#mic').style.boxShadow = '0 0 0 8px rgba(239,68,68,.5)';
      const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').style.boxShadow = '';
      if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; }
      const said = r.alts[0]; let best = 0; for (const rep of st.replies) best = Math.max(best, bestSim(rep[0], r.alts).score);
      S.stats.speaks++; questProgress('speak');
      if (best >= .5 || norm(said).split(' ').length >= 2) { $('#hd').innerHTML = '✅ <span class="en">' + esc(said) + '</span>'; sfx('ok'); i++; await sleep(700); botTurn(); }
      else { $('#hd').innerHTML = '<span class="en">' + esc(said) + '</span><div class="small">🤔 Sorry, could you say that again?</div>'; speak('Sorry, could you say that again?'); }
    };
  }
  function finish(early) {
    clearInterval(timer); stopSpeak(); stopListen();
    const secs = Math.floor((Date.now() - t0) / 1000);
    if (!early || i >= 2) { S.stats.calls++; addXP(early ? 8 : 20); }
    wrap.innerHTML = `<div class="avatar">${early && i < 2 ? '📵' : '🏆'}</div><div class="name">${early && i < 2 ? 'پەیوەندی کۆتایی هات' : 'پەیوەندییەکی سەرکەوتوو!'}</div><div class="sub">${kuNum(Math.floor(secs / 60))} خولەک و ${kuNum(secs % 60)} چرکە · ${kuNum(i)}/${kuNum(sc.steps.length)} وەڵام</div>
      <div class="btns" style="flex-direction:column;gap:12px;width:100%"><button class="btn" id="ag">📞 پەیوەندییەکی تر</button><button class="btn ghost" id="bk">گەڕانەوە</button></div>`;
    if (!early) { confetti(); sfx('win'); }
    $('#ag').onclick = () => go('call', { id: pick(SCENARIOS).id }, { replace: true });
    $('#bk').onclick = () => go('home', {}, { root: true });
  }
  ringing();
  return () => { alive = false; clearInterval(timer); clearInterval(ringI); };
});

/* ---------------- WORD RAIN (voice game) ---------------- */
route('rain', scr => {
  scr.className = 'full';
  const g = document.createElement('div'); g.className = 'game'; scr.appendChild(g);
  g.innerHTML = `<div class="center" style="padding:80px 24px"><div class="mascot" style="font-size:70px">🌧️</div><h1>بارانی وشە</h1><p style="opacity:.85">وشەکان لە ئاسمانەوە دادەبەزن. پێش ئەوەی بگەنە زەوی، بە دەنگی بەرز بیانڵێ تا بتەقێن! 💥</p><p class="small" style="opacity:.7">مایکرۆفۆن خۆکارانە گوێ دەگرێت. ٣ گیانت هەیە ❤️❤️❤️</p><div style="margin:10px 0">باشترین نمرەت: <b>${kuNum(S.gameBest)}</b></div><button class="btn" id="st">▶ دەستپێبکە</button><button class="btn ghost" id="bk" style="margin-top:10px">گەڕانەوە</button></div>`;
  let alive = true, drops = [], score = 0, lives = 3, speed = .55, loopT = 0, spawnT = 0, listening = false, id = 0;
  $('#bk', g).onclick = back;
  $('#st', g).onclick = start;
  const pool = allWords().filter(w => levelIndex(unitById(w.u).level) <= levelIndex(S.level) + 1 && !w.en.includes(' '));
  function start() {
    g.innerHTML = `<div class="hud"><span>❤️ <b id="lv">3</b></span><span>⭐ <b id="sc">0</b></span><button id="x" style="color:#fff;font-size:20px">✕</button></div><div class="ground"></div><div class="heard" id="hd" style="position:absolute;bottom:30px;left:0;right:0;color:#fff;z-index:5"></div><div style="position:absolute;bottom:70px;left:50%;transform:translateX(-50%);font-size:34px;z-index:5" id="mi">🎙️</div>`;
    $('#x', g).onclick = () => end();
    spawn(); spawnT = setInterval(spawn, 2600); loopT = setInterval(tick, 50); hear();
  }
  function spawn() {
    if (!alive || drops.length >= 4) return;
    const w = pick(pool); const el = document.createElement('div'); el.className = 'drop';
    el.innerHTML = `<div class="e">${esc(w.en)}</div><div class="k">${esc(w.ku)}</div>`;
    el.style.left = (8 + Math.random() * 60) + '%'; el.style.top = '60px'; g.appendChild(el);
    drops.push({ w, el, y: 60, id: ++id });
  }
  function tick() {
    const H = g.clientHeight - 140;
    for (const d of drops.slice()) {
      d.y += speed * 2.2; d.el.style.top = d.y + 'px';
      if (d.y > H) { drops = drops.filter(x => x !== d); d.el.remove(); lives--; sfx('bad'); $('#lv', g) && ($('#lv', g).textContent = lives); if (lives <= 0) return end(); }
    }
  }
  async function hear() {
    while (alive && lives > 0) {
      listening = true; $('#mi', g) && ($('#mi', g).style.opacity = 1);
      const r = await listen(t => { const h = $('#hd', g); if (h) h.textContent = t; check([t], true); });
      listening = false; if (!alive) return;
      if (r.ok) check(r.alts, false);
      else if (r.err === 'permission' || r.err === 'unavailable') { toast(speechErrText(r.err)); return end(); }
      await sleep(120);
    }
  }
  function check(alts, partial) {
    const said = new Set(alts.flatMap(a => norm(a).split(' ')));
    for (const d of drops.slice()) {
      const t = norm(d.w.en);
      if (said.has(t) || [...said].some(s => charSim(s, t) >= .8)) {
        drops = drops.filter(x => x !== d);
        const b = document.createElement('div'); b.className = 'boom'; b.textContent = '💥'; b.style.left = d.el.style.left; b.style.top = d.y + 'px'; g.appendChild(b); setTimeout(() => b.remove(), 600);
        d.el.remove(); score += 10; speed = Math.min(1.6, speed + .04); sfx('pop'); vib(40);
        $('#sc', g) && ($('#sc', g).textContent = score); srsAdd(d.w.en, d.w.ku);
      }
    }
  }
  function end() {
    if (!alive) return; alive = false; clearInterval(loopT); clearInterval(spawnT); stopListen();
    S.stats.games++; questProgress('game'); const best = score > S.gameBest; if (best) S.gameBest = score; addXP(Math.max(5, Math.round(score / 5)));
    g.innerHTML = `<div class="center" style="padding:90px 24px"><div class="mascot" style="font-size:70px">${best ? '🏆' : '🌧️'}</div><h1>${best ? 'ڕیکۆردی نوێ!' : 'یاری تەواو بوو'}</h1><div class="score">${kuNum(score)}</div><div style="opacity:.8">باشترین: ${kuNum(S.gameBest)}</div><button class="btn" id="ag" style="margin-top:24px">🔁 دووبارە</button><button class="btn ghost" id="bk" style="margin-top:10px">گەڕانەوە</button></div>`;
    if (best) confetti();
    $('#ag', g).onclick = () => go('rain', {}, { replace: true }); $('#bk', g).onclick = back;
  }
  return () => { alive = false; clearInterval(loopT); clearInterval(spawnT); stopListen(); };
});

/* ---------------- SPEAK QUIZ (asked by voice, answered by voice) ---------------- */
const VOICE_QA = [
  ['What color is the sky?', ['blue']], ['How many days are in a week?', ['seven', '7']], ['What do you drink when you are thirsty?', ['water', 'juice', 'tea']],
  ['What is the opposite of hot?', ['cold']], ['What is the opposite of big?', ['small', 'little']], ['What do bees make?', ['honey']],
  ['Which animal says meow?', ['cat', 'a cat']], ['What is the capital of Kurdistan Region?', ['erbil', 'hawler']], ['How many hours are in a day?', ['twenty four', '24']],
  ['What do you use to call someone?', ['phone', 'a phone', 'mobile']], ['What season comes after winter?', ['spring']], ['What is the opposite of happy?', ['sad']],
  ['Where do you sleep?', ['bed', 'in bed', 'bedroom']], ['What do you read?', ['book', 'books', 'a book']], ['What is two plus three?', ['five', '5']],
  ['What color is grass?', ['green']], ['Which meal do you eat in the morning?', ['breakfast']], ['What do you wear on your feet?', ['shoes', 'socks']],
  ['What is the opposite of early?', ['late']], ['Which month comes after January?', ['february']]
];
route('speakquiz', scr => {
  let alive = true, i = 0, score = 0; const qs = [];
  const ws = shuffle(allWords().filter(w => !w.en.includes(' ') && levelIndex(unitById(w.u).level) <= levelIndex(S.level) + 1)).slice(0, 4);
  ws.forEach(w => qs.push({ ask: 'How do you say this in English?', ku: w.ku, ans: [w.en], show: w.e }));
  shuffle(VOICE_QA).slice(0, 4).forEach(q => qs.push({ ask: q[0], ans: q[1] }));
  shuffle(allSentences(S.level)).slice(0, 2).forEach(s => qs.push({ ask: 'Repeat after me: ' + s.en, ans: [s.en], rep: true, ku: s.ku }));
  const list = shuffle(qs);
  function show() {
    if (!alive) return;
    if (i >= list.length) { S.stats.games++; questProgress('game'); const pct = Math.round(100 * score / list.length); if (score > S.quizBest) S.quizBest = score; addXP(10 + score * 2); confetti(); sfx('win'); scr.innerHTML = topbar('🎤 پێشبڕکێی دەنگی') + `<div class="center" style="padding-top:30px"><div class="mascot">🎤</div><h2>${score >= 8 ? 'ئەستێرەی شاشە!' : 'تەواو بوو!'}</h2><div class="score" style="color:var(--gold)">${kuNum(score)}/${kuNum(list.length)}</div><div class="muted">${pct}% · +${10 + score * 2} XP</div><button class="btn" id="ag" style="margin-top:20px">🔁 دووبارە</button></div>`; $('#ag').onclick = () => go('speakquiz', {}, { replace: true }); return; }
    const q = list[i];
    scr.innerHTML = topbar('🎤 پێشبڕکێی دەنگی', `<span class="chip gold">⭐ ${kuNum(score)}</span>`) + `<div class="pbar"><i style="width:${100 * i / list.length}%"></i></div>
      <div class="card hero center" style="margin-top:16px"><div style="font-size:13px;opacity:.85">پرسیاری ${kuNum(i + 1)}</div>${q.show ? `<div style="font-size:54px">${q.show}</div>` : ''}<div class="en" style="font-size:21px;font-weight:800">${esc(q.ask)}</div>${q.ku ? `<div style="margin-top:6px;font-size:18px">${esc(q.ku)}</div>` : ''}</div>
      <button class="mic" id="mic">🎙️</button><div class="heard" id="hd"><span class="small muted">گوێ بگرە، پاشان بە دەنگ وەڵام بدەرەوە</span></div><div class="row" style="justify-content:center"><button class="btn sm ghost" id="rp">🔊 دووبارە</button><button class="btn sm ghost" id="sk">⏭</button></div>`;
    $('#rp').onclick = () => speak(q.ask); $('#sk').onclick = () => { i++; show(); };
    speak(q.ask).then(() => { if (alive && $('#mic')) $('#mic').click(); });
    $('#mic').onclick = async () => {
      if ($('#mic').classList.contains('on')) return;
      $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').classList.remove('on');
      if (!r.ok) { $('#hd').innerHTML = '<span class="small muted">' + speechErrText(r.err) + '</span>'; return; }
      let ok = false;
      if (q.rep) ok = bestSim(q.ans[0], r.alts).score >= .7;
      else ok = r.alts.some(a => q.ans.some(x => { const n = norm(a), t = norm(x); return n === t || n.split(' ').includes(t) || n.includes(t) || charSim(n, t) >= .8; }));
      S.stats.speaks++; questProgress('speak');
      if (ok) { score++; sfx('ok'); $('#hd').innerHTML = '✅ <span class="en">' + esc(r.alts[0]) + '</span>'; speak(pick(['Correct!', 'Great job!', 'Excellent!', 'That\'s right!'])); }
      else { sfx('bad'); $('#hd').innerHTML = '❌ <span class="en">' + esc(r.alts[0]) + '</span><div class="en small">✓ ' + esc(q.ans[0]) + '</div>'; speak('The answer is ' + q.ans[0]); }
      await sleep(1900); if (alive) { i++; show(); }
    };
  }
  show();
  return () => { alive = false; };
});

/* ---------------- DUEL (two players, one phone) ---------------- */
route('duel', scr => {
  scr.className = 'full';
  let alive = true, round = 0, s1 = 0, s2 = 0, lock = false; const R = 10;
  const pool = allWords().filter(w => levelIndex(unitById(w.u).level) <= levelIndex(S.level) + 1);
  const d = document.createElement('div'); d.className = 'duel'; scr.appendChild(d);
  function half(cls, q, opts, sc) { return `<div class="half ${cls}"><div class="row between"><b>${cls === 'p1' ? '🔵 یاریزانی ١' : '🟣 یاریزانی ٢'}</b><span class="chip gold">${kuNum(sc)}</span></div><div class="center" style="font-size:24px;font-weight:800;margin:6px 0">${q.e || ''} ${esc(q.ku)}</div><div class="opts">${opts.map(o => `<button data-p="${cls}">${esc(o)}</button>`).join('')}</div></div>`; }
  function next() {
    if (!alive) return;
    if (round >= R) return end();
    lock = false; const q = pick(pool); const opts = shuffle([q.en, ...distractors(q.en, pool)]);
    d.innerHTML = half('p2', q, opts, s2) + `<div class="mid"></div>` + half('p1', q, opts, s1) + `<button id="x" style="position:absolute;top:50%;left:12px;transform:translateY(-50%);background:var(--card);width:36px;height:36px;border-radius:50%;z-index:3">✕</button>`;
    $('#x', d).onclick = back;
    $$('.opts button', d).forEach(b => b.onclick = () => {
      if (lock) return; const ok = b.textContent === q.en; const p = b.dataset.p;
      if (ok) { lock = true; b.style.background = 'var(--ok)'; if (p === 'p1') s1++; else s2++; sfx('ok'); speak(q.en); round++; setTimeout(next, 900); }
      else { b.style.background = 'var(--bad)'; b.disabled = true; sfx('bad'); if (p === 'p1') s1 = Math.max(0, s1 - 1); else s2 = Math.max(0, s2 - 1); }
    });
  }
  function end() {
    S.stats.duels++; addXP(10); confetti(); sfx('win');
    const w = s1 === s2 ? 'یەکسان! 🤝' : s1 > s2 ? '🔵 یاریزانی ١ بردییەوە!' : '🟣 یاریزانی ٢ بردییەوە!';
    d.innerHTML = `<div class="center" style="margin:auto;padding:30px"><div class="mascot">⚔️</div><h1>${w}</h1><div class="score">${kuNum(s1)} - ${kuNum(s2)}</div><button class="btn" id="ag" style="margin-top:20px">🔁 جەنگێکی تر</button><button class="btn ghost" id="bk" style="margin-top:10px">گەڕانەوە</button></div>`;
    $('#ag', d).onclick = () => go('duel', {}, { replace: true }); $('#bk', d).onclick = back;
  }
  d.innerHTML = `<div class="center" style="margin:auto;padding:30px"><div class="mascot">⚔️</div><h1>جەنگی دوو کەسی</h1><p class="muted">مۆبایلەکە لەسەر مێز دابنێ. هەر یەکەتان لە لایەکەوە. یەکەم کەس کە وەڵامی ڕاست بداتەوە خاڵ دەباتەوە! وەڵامی هەڵە خاڵێک کەم دەکاتەوە.</p><button class="btn" id="go">▶ دەستپێبکە</button><button class="btn ghost" id="bk" style="margin-top:10px">گەڕانەوە</button></div>`;
  $('#go', d).onclick = next; $('#bk', d).onclick = back;
  return () => { alive = false; };
});

/* ---------------- WEEKLY LEAGUE ---------------- */
function weekStart() { const d = new Date(); const day = (d.getDay() + 1) % 7; d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - day); return d; }
function weekXP() { const s = weekStart(); let t = 0; for (let i = 0; i < 7; i++) { const d = new Date(s); d.setDate(s.getDate() + i); t += S.xpByDay[today(d)] || 0; } return t; }
route('league', scr => {
  const ws = weekStart(), seed = ws.getTime() / 864e5;
  const rnd = k => { const x = Math.sin(seed * 9301 + k * 49297) * 233280; return x - Math.floor(x); };
  const names = [['ئاراس', 'هەولێر'], ['شیلان', 'سلێمانی'], ['ڕێبین', 'دهۆک'], ['ڤیان', 'کەرکووک'], ['هێمن', 'هەڵەبجە'], ['ڕۆژان', 'زاخۆ'], ['کاروان', 'ڕانیە'], ['نەسرین', 'کۆیە'], ['دیلان', 'قامیشلۆ'], ['سەردار', 'مەهاباد'], ['ژیلا', 'سنە'], ['بەختیار', 'ئامەد'], ['لانە', 'کفری'], ['زانا', 'چەمچەماڵ']];
  const daysIn = Math.min(7, (Date.now() - ws.getTime()) / 864e5);
  const tierIdx = Math.min(4, Math.floor(S.xp / 800));
  const tiers = ['🥉 برۆنز', '🥈 زیو', '🥇 زێڕ', '💎 ئەڵماس', '👑 پاڵەوان'];
  const scale = 40 + tierIdx * 30;
  const bots = shuffle(names.map((n, k) => ({ n: n[0], c: n[1], xp: Math.round(rnd(k) * scale * daysIn * (0.4 + rnd(k + 50))) }))).slice(0, 9);
  const me = { n: S.name || 'تۆ', c: 'تۆ', xp: weekXP(), me: true };
  const all = bots.concat([me]).sort((a, b) => b.xp - a.xp);
  const rank = all.indexOf(me) + 1, left = Math.ceil(7 - daysIn);
  scr.innerHTML = topbar('🏆 لیگی هەفتانە') + `<div class="card hero center"><div style="font-size:15px;opacity:.9">${tiers[tierIdx]}</div><div style="font-size:46px;font-weight:900">#${kuNum(rank)}</div><div class="small">${kuNum(left)} ڕۆژ ماوە بۆ کۆتایی هەفتە · ٣ ی یەکەم بەرز دەبنەوە</div></div>` +
    all.map((p, k) => `<div class="league-row ${p.me ? 'me' : ''}"><div class="rk">${k < 3 ? ['🥇', '🥈', '🥉'][k] : kuNum(k + 1)}</div><div style="font-size:24px">${p.me ? '🫵' : avatarFor(p.n, k % 2)}</div><div class="grow"><b>${esc(p.n)}</b><div class="small muted">${esc(p.c)}</div></div><b style="color:var(--gold)">${kuNum(p.xp)} XP</b></div>`).join('') +
    '<div class="tip small" style="margin-top:12px">ڕکابەرەکان لەسەر بنەمای ئاستی تۆ دروستکراون (بەبێ سێرڤەر). XP ی هەفتانەت لە هەر ڕاهێنانێکەوە زیاد دەبێت.</div>';
});

/* ---------------- MAGIC CAMERA ---------------- */
route('camera', scr => {
  let alive = true;
  scr.innerHTML = topbar('📷 کامێرای جادوویی') + `<div class="card hero center"><div class="mascot">📷</div><b style="font-size:18px">وێنەی هەر شتێک بگرە</b><div class="small" style="opacity:.9">ناوەکەی بە ئینگلیزی و کوردی پیشان دەدرێت. بەبێ ئینتەرنێت کار دەکات!</div></div><button class="btn" id="snap">📸 وێنە بگرە</button><div id="res" style="margin-top:16px"></div>`;
  window.__camera = json => {
    if (!alive) return;
    if (json === null) { $('#res').innerHTML = '<div class="tip small">وێنە نەگیرا.</div>'; return; }
    let arr = []; try { arr = JSON.parse(json); } catch (e) {}
    if (!arr.length) { $('#res').innerHTML = '<div class="tip">هیچ شتێک نەناسرایەوە. وێنەیەکی ڕوونتر بگرە 🔍</div>'; return; }
    S.stats.camera++; addXP(3);
    $('#res').innerHTML = '<div class="section-title">🔍 ئەوەی دۆزرایەوە</div>' + arr.map(l => { const ku = CAMERA_KU[l.text] || ''; return `<div class="list-item"><button class="iconbtn" data-say="${esc(l.text)}">🔊</button><div class="main"><div class="en" style="font-size:19px">${esc(l.text.toLowerCase())}</div><div class="ku" data-ku="${esc(l.text)}">${esc(ku || '...')}</div></div><span class="small muted">${Math.round(l.conf * 100)}%</span><button class="iconbtn" data-sv="${esc(l.text)}">⭐</button></div>`; }).join('');
    speak(arr[0].text);
    $$('[data-say]', scr).forEach(b => b.onclick = () => speak(b.dataset.say));
    $$('[data-sv]', scr).forEach(b => b.onclick = () => saveWord(b.dataset.sv.toLowerCase(), $('[data-ku="' + b.dataset.sv + '"]').textContent));
    $$('[data-ku]', scr).forEach(async el => { if (el.textContent === '...') { const t = online() ? await translate(el.dataset.ku.toLowerCase()) : null; if (alive) el.textContent = t || '—'; } });
  };
  $('#snap').onclick = () => { if (A) { $('#res').innerHTML = '<div class="spinner"></div>'; A.openCamera(); } else toast('تەنها لەسەر مۆبایل کار دەکات'); };
  return () => { alive = false; window.__camera = null; };
});

/* ---------------- APP LOCK (earn TikTok time) ---------------- */
route('lock', scr => {
  let cfg = { apps: [], q: 5, min: 15 }; try { if (A) cfg = JSON.parse(A.lockConfig()); } catch (e) {}
  let apps = []; try { apps = A ? JSON.parse(A.getApps()) : [{ pkg: 'com.zhiliaoapp.musically', name: 'TikTok' }, { pkg: 'com.instagram.android', name: 'Instagram' }]; } catch (e) {}
  const svcOn = A ? A.isLockServiceOn() : false;
  const popular = ['com.zhiliaoapp.musically', 'com.ss.android.ugc.trill', 'com.instagram.android', 'com.facebook.katana', 'com.snapchat.android', 'com.google.android.youtube', 'com.twitter.android', 'com.facebook.orca', 'com.whatsapp', 'org.telegram.messenger'];
  apps.sort((a, b) => (popular.includes(b.pkg) - popular.includes(a.pkg)));
  const sel = new Set(cfg.apps);
  const draw = () => {
    scr.innerHTML = topbar('🔒 کاتی تیکتۆک بەدەستبهێنە') + `<div class="card hero"><b style="font-size:17px">📵 ➜ 🧠 ➜ 📱</b><div class="small" style="opacity:.95;margin-top:4px">کاتێک ئەپێکی دیاریکراو دەکەیتەوە، سەرەتا دەبێت چەند پرسیارێکی ئینگلیزی وەڵام بدەیتەوە. دواتر بۆ ماوەیەک بەبێ پرسیار دەکرێتەوە. کاتی بەفیڕۆچوو دەبێتە کاتی فێربوون!</div></div>
      <div class="card"><div class="setting"><div class="grow"><b>١. ڕێگەپێدان</b><div class="small muted">${svcOn ? '✅ چالاکە' : 'لە Accessibility دا «ProfessorAcademy» چالاک بکە'}</div></div>${svcOn ? '' : '<button class="btn sm" id="en">چالاککردن</button>'}</div>
      <div class="setting"><div class="grow"><b>ژمارەی پرسیار</b></div><div class="seg" id="q">${[3, 5, 10].map(n => `<button data-v="${n}" class="${cfg.q == n ? 'on' : ''}">${kuNum(n)}</button>`).join('')}</div></div>
      <div class="setting"><div class="grow"><b>ماوەی کرانەوە (خولەک)</b></div><div class="seg" id="m">${[10, 15, 30, 60].map(n => `<button data-v="${n}" class="${cfg.min == n ? 'on' : ''}">${kuNum(n)}</button>`).join('')}</div></div></div>
      <div class="section-title">٢. ئەپەکان هەڵبژێرە</div>` +
      apps.map(a => `<div class="list-item"><div class="main"><b>${esc(a.name)}</b><div class="small muted en">${esc(a.pkg)}</div></div><button class="switch ${sel.has(a.pkg) ? 'on' : ''}" data-p="${esc(a.pkg)}"></button></div>`).join('') +
      '<div class="tip small" style="margin-top:12px">🔐 ئەم تایبەتمەندییە هیچ زانیارییەک کۆ ناکاتەوە و هیچ شتێک نانێرێت. تەنها ناوی ئەو ئەپەی کە دەکرێتەوە دەبینێت.</div>';
    if ($('#en')) $('#en').onclick = () => A && A.openLockSettings();
    $$('#q button').forEach(b => b.onclick = () => { cfg.q = +b.dataset.v; persist(); draw(); });
    $$('#m button').forEach(b => b.onclick = () => { cfg.min = +b.dataset.v; persist(); draw(); });
    $$('[data-p]').forEach(b => b.onclick = () => { const p = b.dataset.p; sel.has(p) ? sel.delete(p) : sel.add(p); b.classList.toggle('on'); persist(); });
  };
  const persist = () => { try { A && A.setLock(JSON.stringify([...sel]), cfg.q, cfg.min); } catch (e) {} };
  draw();
});
let GATE = null;
route('gate', (scr, p) => {
  $('#nav').classList.add('hide');
  let cfg = { q: 5, min: 15 }; try { if (A) cfg = JSON.parse(A.lockConfig()); } catch (e) {}
  const name = A ? A.appName(p.pkg) : p.pkg;
  const sp = allSentences(), wp = allWords();
  const learned = Object.values(S.srs);
  const src = learned.length >= 8 ? shuffle(learned).slice(0, cfg.q).map(c => c.en.includes(' ') ? EX.translate(c, sp) : EX.wordRev(c, wp)) : shuffle(allSentences(S.level)).slice(0, cfg.q).map(s => pick([EX.translate, EX.listen])(s, sp));
  let i = 0, right = 0;
  function show() {
    if (right >= cfg.q) { addXP(5); sfx('win'); scr.innerHTML = `<div class="center" style="padding-top:80px"><div class="mascot" style="font-size:70px">🔓</div><h2>کرایەوە!</h2><div class="muted">${esc(name)} بۆ ${kuNum(cfg.min)} خولەک کراوەیە</div></div>`; setTimeout(() => A && A.gateUnlock(p.pkg), 900); return; }
    const it = src[i % src.length]; i++;
    scr.innerHTML = `<div class="row between" style="margin-bottom:10px"><b>🔒 ${esc(name)}</b><span class="chip">${kuNum(right)}/${kuNum(cfg.q)} ✓</span></div><div class="pbar"><i style="width:${100 * right / cfg.q}%"></i></div>
      <div class="ex-q" style="margin-top:20px">${it.q}</div>${it.sub ? `<div class="ex-sub" style="font-size:19px">${esc(it.sub)}</div>` : ''}${it.audio ? '<button class="speaker-big" id="sp">🔊</button>' : ''}${it.emoji ? `<div style="font-size:50px;text-align:center">${it.emoji}</div>` : ''}` +
      it.choices.map((c, k) => `<button class="choice ${it.enChoices ? 'en' : ''}" data-k="${k}">${esc(c)}</button>`).join('') + '<button class="btn ghost" id="ex" style="margin-top:14px">🏠 نامەوێت، دەچمە دەرەوە</button>';
    if (it.audio) { $('#sp').onclick = () => speak(it.audio); setTimeout(() => speak(it.audio), 300); }
    $('#ex').onclick = () => A ? A.gateExit() : back();
    $$('.choice').forEach(b => b.onclick = () => {
      const ok = it.choices[+b.dataset.k] === it.answer; b.classList.add(ok ? 'right' : 'wrong'); sfx(ok ? 'ok' : 'bad');
      if (it.item) srsGrade(it.item.en, ok);
      if (ok) right++; else $$('.choice').forEach((x, k) => { if (it.choices[k] === it.answer) x.classList.add('right'); });
      setTimeout(show, ok ? 500 : 1400);
    });
  }
  show();
});

/* ---------------- PROFILE ---------------- */
route('me', scr => {
  const days = []; for (let k = 6; k >= 0; k--) { const d = new Date(); d.setDate(d.getDate() - k); days.push({ d, xp: S.xpByDay[today(d)] || 0 }); }
  const mx = Math.max(S.goal, ...days.map(x => x.xp));
  const dn = ['یەک', 'دوو', 'سێ', 'چوار', 'پێنج', 'هەینی', 'شەممە'];
  const acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) : 0;
  scr.innerHTML = `<div class="card hero center"><div style="font-size:56px">🧑‍🎓</div><div style="font-size:22px;font-weight:800">${esc(S.name || 'فێرخواز')}</div><div class="row" style="justify-content:center;gap:8px;margin-top:8px"><span class="chip" style="background:rgba(255,255,255,.2);border:0;color:#fff">ئاست: <span class="en">${S.level}</span></span><span class="chip" style="background:rgba(255,255,255,.2);border:0;color:#fff">🔥 ${kuNum(S.streak)}</span></div></div>
    <div class="grid3">
      <div class="card center"><div style="font-size:22px;font-weight:800;color:var(--gold)">${kuNum(S.xp)}</div><div class="small muted">XP</div></div>
      <div class="card center"><div style="font-size:22px;font-weight:800;color:var(--info)">${kuNum(Object.keys(S.srs).length)}</div><div class="small muted">وشە و ڕستە</div></div>
      <div class="card center"><div style="font-size:22px;font-weight:800;color:var(--ok)">${acc}%</div><div class="small muted">ڕاستی</div></div>
      <div class="card center"><div style="font-size:22px;font-weight:800;color:#FB923C">${kuNum(S.bestStreak)}</div><div class="small muted">باشترین زنجیرە</div></div>
      <div class="card center"><div style="font-size:22px;font-weight:800;color:var(--pink)">${kuNum(S.stats.speaks)}</div><div class="small muted">ڕستەی گوتراو</div></div>
      <div class="card center"><div style="font-size:22px;font-weight:800;color:var(--accent2)">${kuNum(S.stats.lessons)}</div><div class="small muted">وانە</div></div>
    </div>
    <div class="card"><b>📊 حەوت ڕۆژی ڕابردوو</b><div class="bars">${days.map(x => `<div class="b"><span>${x.xp ? kuNum(x.xp) : ''}</span><i style="height:${Math.max(4, 90 * x.xp / mx)}px;${x.xp >= S.goal ? '' : 'opacity:.55'}"></i><span>${dn[x.d.getDay()]}</span></div>`).join('')}</div></div>
    <div class="grid2"><button class="btn ghost" id="lg">🏆 لیگ</button><button class="btn ghost" id="rp">📤 ڕاپۆرتی پێشکەوتن</button></div>
    <div class="section-title">🎓 بڕوانامەکان</div><div class="row wrap">${LEVELS.map(L => `<button class="chip" data-c="${L.id}" style="${S.certs[L.id] ? 'background:' + L.color + ';color:#fff;border:0' : 'opacity:.5'}"><span class="en">${L.id}</span> ${S.certs[L.id] ? '🎓' : '🔒'}</button>`).join('')}</div>
    <div class="section-title">🏅 دەستکەوتەکان (${kuNum(Object.keys(S.ach).length)}/${kuNum(ACH.length)})</div>
    <div class="grid3">${ACH.map(([id, e, t]) => `<div class="ach ${S.ach[id] ? '' : 'off'}"><div class="e">${e}</div><div class="t">${t}</div></div>`).join('')}</div>
    <div class="section-title">⚙️</div>
    <button class="list-item tap" style="width:100%" id="st"><div style="font-size:24px">⚙️</div><div class="main" style="text-align:start"><b>ڕێکخستنەکان</b></div><div>◀</div></button>
    <button class="list-item tap" style="width:100%" id="tg"><div style="font-size:24px">✈️</div><div class="main" style="text-align:start"><b>کەناڵی تێلێگرام</b><div class="small muted">پرۆفیسۆر کوردیش</div></div><div>◀</div></button>
    <div class="center small muted" style="margin:20px 0">ProfessorAcademy · دروستکراوە لەلایەن گەشتیار یوسف و تیمی پرۆفیسۆر</div>`;
  $('#lg').onclick = () => go('league'); $('#st').onclick = () => go('settings');
  $('#tg').onclick = () => A ? A.openUrl('https://t.me/professorkurdish') : window.open('https://t.me/professorkurdish');
  $$('[data-c]').forEach(b => b.onclick = () => S.certs[b.dataset.c] ? go('cert', { level: b.dataset.c }) : toast('تاقیکردنەوەی کۆتایی ئاستی ' + b.dataset.c + ' لە «هەموو ئاستەکان» تەواو بکە'));
  $('#rp').onclick = shareReport;
});
function shareReport() {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350; const c = cv.getContext('2d');
  const g = c.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, '#4F46E5'); g.addColorStop(1, '#DB2777'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1350);
  c.fillStyle = '#fff'; c.textAlign = 'center';
  c.font = 'bold 70px NotoKu, Roboto'; c.fillText('ProfessorAcademy', 540, 160);
  c.font = 'bold 60px NotoKu, Roboto'; c.fillText(S.name || 'فێرخواز', 540, 290);
  const rows = [['🔥', S.streak + ' days streak'], ['⭐', S.xp + ' XP'], ['📚', Object.keys(S.srs).length + ' words & sentences'], ['🎙️', S.stats.speaks + ' sentences spoken'], ['🏅', 'Level ' + S.level]];
  c.font = '54px Roboto'; rows.forEach((r, k) => c.fillText(r[0] + '  ' + r[1], 540, 470 + k * 130));
  c.font = '36px NotoKu, Roboto'; c.globalAlpha = .85; c.fillText('گەشتیار یوسف و تیمی پرۆفیسۆر · t.me/professorkurdish', 540, 1260);
  const d = cv.toDataURL('image/png'); if (A) A.shareImage(d, 'پێشکەوتنم لە فێربوونی ئینگلیزی 💪'); else window.open(d);
}

/* ---------------- SETTINGS ---------------- */
route('settings', scr => {
  const draw = () => {
    scr.innerHTML = topbar('⚙️ ڕێکخستنەکان') + `<div class="card">
      <div class="setting"><div class="grow"><b>ناو</b></div><input id="nm" value="${esc(S.name)}" style="width:55%"></div>
      <div class="setting"><div class="grow"><b>🌐 زمانی فێربوون</b><div class="small muted">هەر زمانێک پێشکەوتنی جیای خۆی هەیە</div></div><div class="seg" id="lg">${Object.values(LANGS).map(L => `<button data-l="${L.id}" class="${L.id === APP_LANG ? 'on' : ''}">${L.flag} ${L.id === 'ar' ? 'عێراقی' : 'ئینگلیزی'}</button>`).join('')}</div></div>
      <div class="setting" style="${IS_AR ? 'display:none' : ''}"><div class="grow"><b>ئەکسێنت</b></div><div class="seg" id="ac"><button data-v="en-US" class="${S.accent === 'en-US' ? 'on' : ''}">🇺🇸 ئەمریکی</button><button data-v="en-GB" class="${S.accent === 'en-GB' ? 'on' : ''}">🇬🇧 بەریتانی</button></div></div>
      <div class="setting"><div class="grow"><b>خێرایی دەنگ</b></div><div class="seg" id="rt">${[[0.75, 'هێواش'], [0.95, 'ئاسایی'], [1.1, 'خێرا']].map(r => `<button data-v="${r[0]}" class="${S.rate == r[0] ? 'on' : ''}">${r[1]}</button>`).join('')}</div></div>
      <div class="setting"><div class="grow"><b>ئامانجی ڕۆژانە</b></div><div class="seg" id="gl">${[20, 30, 50, 80].map(n => `<button data-v="${n}" class="${S.goal == n ? 'on' : ''}">${kuNum(n)}</button>`).join('')}</div></div>
      <div class="setting"><div class="grow"><b>ڕووکاری ڕووناک</b></div><button class="switch ${S.theme === 'light' ? 'on' : ''}" id="th"></button></div>
      <div class="setting"><div class="grow"><b>وەرگێڕانی کوردی لە دیالۆگ</b></div><button class="switch ${S.showKu ? 'on' : ''}" id="ku"></button></div>
      <div class="setting"><div class="grow"><b>بیرخستنەوەی ڕۆژانە</b><div class="small muted">کاتژمێر ${kuNum(S.reminder.h)}:${kuNum(String(S.reminder.m).padStart(2, '0'))}</div></div><input type="time" id="tm" value="${String(S.reminder.h).padStart(2, '0')}:${String(S.reminder.m).padStart(2, '0')}" style="width:auto"><button class="switch ${S.reminder.on ? 'on' : ''}" id="rm"></button></div>
      <div class="setting"><div class="grow"><b>پەیوەندی ڕاهێنانی ڕۆژانە</b></div><button class="switch ${S.calls ? 'on' : ''}" id="cl"></button></div>
      </div>
      <div class="card"><div class="setting tap" id="tts"><div class="grow"><b>🔊 تاقیکردنەوەی دەنگ</b><div class="small muted">ئەگەر دەنگ نییە: Settings › Text-to-speech › Google</div></div></div>
      <div class="setting tap" id="plc" style="${IS_AR ? 'display:none' : ''}"><div class="grow"><b>🧭 تاقیکردنەوەی ئاست دووبارە</b></div></div>
      <div class="setting tap" id="bk"><div class="grow"><b>💾 لەبەرگرتنەوەی پێشکەوتن (Backup)</b><div class="small muted">کۆپی بکە و لە شوێنێکی پارێزراو دایبنێ</div></div></div>
      <div class="setting tap" id="rs"><div class="grow"><b>📥 گەڕاندنەوەی Backup</b></div></div>
      <div class="setting tap" id="rst"><div class="grow"><b style="color:var(--bad)">🗑 سڕینەوەی هەموو پێشکەوتن</b></div></div></div>`;
    $('#nm').onchange = e => { S.name = e.target.value.trim(); save(); };
    $$('#lg button').forEach(b => b.onclick = () => { if (b.dataset.l !== APP_LANG && confirm('زمانی فێربوون بگۆڕدرێت بۆ ' + LANGS[b.dataset.l].name + '؟ پێشکەوتنی ئێستات پارێزراو دەبێت.')) setLang(b.dataset.l); });
    $$('#ac button').forEach(b => b.onclick = () => { S.accent = b.dataset.v; save(); draw(); speak('Hello! How are you today?'); });
    $$('#rt button').forEach(b => b.onclick = () => { S.rate = +b.dataset.v; save(); draw(); speak(IS_AR ? 'هاي سرعة الصوت مالتي.' : 'This is my speaking speed.'); });
    $$('#gl button').forEach(b => b.onclick = () => { S.goal = +b.dataset.v; save(); draw(); });
    $('#th').onclick = () => { S.theme = S.theme === 'light' ? 'dark' : 'light'; applyTheme(); save(); draw(); };
    $('#ku').onclick = () => { S.showKu = !S.showKu; save(); draw(); };
    $('#rm').onclick = () => { S.reminder.on = !S.reminder.on; save(); syncReminder(); draw(); };
    $('#tm').onchange = e => { const [h, m] = e.target.value.split(':').map(Number); S.reminder.h = h; S.reminder.m = m; save(); syncReminder(); draw(); };
    $('#cl').onclick = () => { S.calls = !S.calls; save(); syncCalls(); draw(); };
    $('#tts').onclick = () => speak(IS_AR ? 'هلو! اهلاً بيك بأكاديمية البروفيسور. يلا نتعلم سوية.' : 'Hello! Welcome to Professor Academy. Let\'s learn together.');
    $('#plc').onclick = () => go('placement');
    $('#bk').onclick = () => { const t = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); A ? A.shareText('EA-BACKUP:' + t) : prompt('Backup', t); };
    $('#rs').onclick = () => sheet('<b>دەقی Backup لێرە دابنێ</b><textarea id="bt" rows="5" class="en" style="margin:10px 0"></textarea><button class="btn" id="bo">گەڕاندنەوە</button>', sh => { $('#bo', sh).onclick = () => { try { const t = $('#bt', sh).value.trim().replace(/^EA-BACKUP:/, ''); const o = JSON.parse(decodeURIComponent(escape(atob(t)))); if (!o || typeof o.xp !== 'number') throw 0; S = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), o); save(); closeSheet(); toast('✅ گەڕێندرایەوە'); go('home', {}, { root: true }); } catch (e) { toast('دەقەکە دروست نییە'); } }; });
    $('#rst').onclick = () => { if (confirm('دڵنیایت؟ هەموو XP، زنجیرە و وشەکانت دەسڕێنەوە و ناگەڕێنەوە.')) { S = JSON.parse(JSON.stringify(DEFAULT_STATE)); save(); go('welcome', {}, { root: true }); } };
  };
  draw();
});
function syncReminder() { try { A && A.setReminder(!!S.reminder.on, S.reminder.h, S.reminder.m); } catch (e) {} }
function applyTheme() { document.body.classList.toggle('light', S.theme === 'light'); }

/* ===================== BOOT ===================== */
window.__route = r => {
  if (!r) return;
  if (r.startsWith('gate:')) { GATE = r.slice(5); go('gate', { pkg: GATE }, { root: true }); }
  else if (r.startsWith('call:')) go('call', { id: r.slice(5) }, { root: true });
  else if (r === 'home') go('home', {}, { root: true });
  else if (r.startsWith('share:')) { if (!stack.length) go('home', {}, { root: true }); go('inbox', { add: r.slice(6) }); }
};
window.__resume = () => {
  // another screen (the app-lock gate) may have saved progress meanwhile — reload it
  if (GATE) return;
  clearTimeout(saveT); const s = JSON.stringify(S); try { A && A.saveState(s); } catch (e) {}
  loadState(); applyTheme();
  const top = stack[stack.length - 1]; if (top && top.name === 'home') render();
};
function boot() {
  loadState(); applyTheme(); streakAlive(); ensureQuests();
  $('#nav').innerHTML = [['home', 'home', 'سەرەکی'], ['course', 'graduation-cap', 'فێربوون'], ['videos', 'clapperboard', 'ڤیدیۆ'], ['practice', 'target', 'ڕاهێنان'], ['me', 'user', 'من']]
    .map(([r, i, t]) => r === 'videos' ? `<button data-go="${r}" class="mid"><span class="bubble">${ic(i, 26)}</span>${t}</button>` : `<button data-go="${r}">${ic(i, 24)}${t}</button>`).join('');
  $$('#nav button').forEach(b => b.onclick = () => go(b.dataset.go, {}, { root: true }));
  let r = ''; try { r = A ? A.startRoute() : (location.hash || '').slice(1); } catch (e) {}
  if (r) return window.__route(r);
  if (!S.onboarded) return go('welcome', {}, { root: true });
  go('home', {}, { root: true });
  // keep the home-screen widget fed with words the learner is studying
  try { const ws = allSentences(S.level).filter(s => s.en.length < 40).slice(0, 40).concat(allWords(S.level)).map(x => ({ en: x.en, ku: x.ku, ex: '' })); A && A.setWidgetWords(JSON.stringify(shuffle(ws).slice(0, 120))); } catch (e) {}
  syncReminder(); if (S.calls) syncCalls();
}
document.addEventListener('DOMContentLoaded', boot);
