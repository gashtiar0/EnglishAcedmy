/* ===================== ROYAL HOME + FEATURE HUB ===================== */
function tileHTML(to, icn, t, s, col, badge) {
  const iconHTML = ICONS[icn] ? ic(icn, 24) : `<span style="font-size:24px">${icn}</span>`;
  return `<button class="tile" data-to="${to}" style="--c:${col}">${badge ? `<span class="badge">${badge}</span>` : ''}<div class="ic">${iconHTML}</div><div class="t">${t}</div><div class="s">${s}</div></button>`;
}
// Every feature of the app, visible in one place.
const FEATURES = [
  ['مامۆستای زیرەک 🧠', [
    ['myprogram', 'briefcase', 'پرۆگرامی تایبەتی من', '#D4AF37'], ['l1coach', 'target', 'هەڵەکانی کورد (خاڵی لاوازت)', '#C8102E'], ['tone', 'drama', 'ڕاهێنەری تۆن و ڕەفتار', '#9333EA'], ['decoder', 'ear', 'کردنەوەی قسەی خێرا', '#0891B2'],
    ['cstrain', 'audio-lines', 'ڕاهێنانی گوێگرتنی خێرا', '#0F766E'], ['pressure', 'flame', 'قسەکردن لەژێر فشاردا', '#E11D48'],
    ['subtext', 'drama', 'توانج و مانای شاراوە', '#7C3AED'], ['group', 'users', 'گفتوگۆی بەکۆمەڵ (٣ کەس)', '#2563EB'], ['fluency', 'audio-lines', 'قسەکردنی ڕەوان بێ وەستان', '#0EA5E9'], ['inbox', 'share-2', 'فێربوون لە مۆبایلەکەت', '#16A34A'], ['style', 'chart-column', 'گەشەی شێوازی نووسین', '#B45309']]],
  ['ژیانی ڕاستەقینە 🌍', [
    ['hardtalk', 'shield', 'دۆخی سەخت و کتوپڕ', '#C8102E'], ['thinken', 'zap', 'بیرکردنەوە بە ئینگلیزی', '#F59E0B'], ['meeting', 'briefcase', 'شیکاری کۆبوونەوە', '#0F766E'], ['mouth', 'audio-lines', 'جووڵەی دەم و ئاواز', '#E11D48'],
    ['texting', 'message-circle', 'زمانی نامە و چات', '#16A34A'], ['circum', 'puzzle', 'وشەکەم بیرچووەوە!', '#7C3AED'], ['register', 'layers', 'یەک بیرۆکە، سێ شێواز', '#2563EB'], ['culture', 'globe', 'یاسا نەنووسراوەکان', '#B45309'],
    ['accents', 'headphones', 'شێوەزارەکانی جیهان', '#0891B2'], ['rwread', 'scroll-text', 'خوێندنەوەی جیهانی ڕاستەقینە', '#9333EA']]],
  ['فێربوون', [
    ['daily', 'target', 'وانەی ئەمڕۆ', '#D4AF37'], ['course', 'graduation-cap', 'ئاستەکانی A1–C2', '#4C3FD6'], ['videos', 'clapperboard', 'ڤیدیۆ وەک تیکتۆک', '#E11D48'], ['vlib', 'layers', 'کتێبخانەی ڤیدیۆ', '#9333EA'],
    ['pins', 'layers', 'وێنەخانە (وەک پینترێست)', '#E60023'], ['library', 'book', 'کتێبخانە (٣٦٧ کتێب)', '#B45309'], ['exams', 'award', 'IELTS · TOEFL · DET', '#C8102E'], ['pics', 'camera', 'فەرهەنگی وێنەدار', '#0891B2'], ['picquiz', 'eye', 'یاری وێنە', '#16A34A'],
    ['stories', 'book-open', 'چیرۆکی دوو زمانی', '#0EA5E9'], ['grammar', 'puzzle', 'ڕێزمان بە کوردی', '#2563EB'], ['review', 'brain', 'دووبارەکردنەوەی زیرەک', '#7C3AED'], ['placement', 'gauge', 'دیاریکردنی ئاست', '#0F766E']]],
  ['قسەکردن', [
    ['partner', 'message-circle', 'هاوڕێی گفتوگۆ', '#8B5CF6'], ['calls', 'phone', 'پەیوەندی ڕاهێنان', '#16A34A'], ['sounds', 'audio-lines', 'ڕاهێنەری دەربڕین', '#F59E0B'], ['shadow', 'repeat', 'سێبەر (Shadowing)', '#06B6D4'],
    ['speakquiz', 'mic', 'پێشبڕکێی دەنگی', '#EC4899'], ['dictation', 'ear', 'دیکتە', '#0891B2'], ['write', 'pen-line', 'نووسین و پشکنین', '#CA8A04'], ['translator', 'languages', 'وەرگێڕ', '#0284C7']]],
  ['یاری و پێشبڕکێ', [
    ['rain', 'cloud-rain', 'بارانی وشە', '#3B82F6'], ['duel', 'swords', 'جەنگی دوو کەسی', '#DC2626'], ['league', 'trophy', 'لیگی هەفتانە', '#D4AF37'], ['verbs', 'refresh-cw', 'فرمانە نائاساییەکان', '#14B8A6'],
    ['reels', 'sparkles', 'کارتی خێرا', '#DB2777'], ['trivia', 'circle-help', 'پرسیاری جیهانی', '#EA580C'], ['camera', 'camera', 'کامێرای جادوویی', '#7C3AED'], ['wiki', 'globe', 'خوێندنەوەی ڕاستەقینە', '#059669']]],
  ['نوێترین 🔥', [
    ['wordfind', 'search', 'بیستنی وشە لە ڤیدیۆکاندا', '#DC2626'],
    ['challenge', 'target', 'چالێنجی ڕۆژانە', '#E11D48'], ['event', 'calendar', 'بۆنەی هەفتانە', '#0EA5E9'], ['spin', 'sparkles', 'چەرخی بەخت', '#D4AF37'], ['million', 'trophy', 'کێ دەبێتە ملیۆنێر؟', '#7C3AED'],
    ['adventure', 'map-pin', 'چیرۆکی هەڵبژاردن', '#059669'], ['chat', 'message-circle', 'چاتی ئینگلیزی', '#16A34A'], ['memory', 'layers', 'یاری یادەوەری', '#DB2777'], ['speed', 'timer', 'خێرایی ٦٠ چرکە', '#EA580C'],
    ['stickers', 'award', 'ئەلبومی ستیکەر', '#CA8A04'], ['report', 'chart-column', 'ڕاپۆرتی هەفتانە', '#2563EB']]],
  ['نوێ ✨', [
    ['podcast', 'headphones', 'پۆدکاست', '#7C3AED'], ['wordle', 'gamepad-2', 'Wordle ئینگلیزی', '#16A34A'], ['scramble', 'shuffle', 'وشەی تێکەڵ', '#EA580C'], ['spelling', 'pen-line', 'ڕێنووس (Spelling Bee)', '#CA8A04'],
    ['numbers', 'calendar', 'ژمارە، نرخ و کات', '#0284C7'], ['twisters', 'audio-lines', 'زمانگیرە', '#DB2777'], ['phrasebook', 'plane', 'ڕستەی گەشت و فریاکەوتن', '#DC2626'], ['speaktr', 'languages', 'وەرگێڕانی دەنگی', '#9333EA'],
    ['opposites', 'refresh-cw', 'دژەواتا', '#0D9488'], ['notebook', 'scroll-text', 'دەفتەری تێبینی', '#B45309']]],
  ['ئینگلیزی سروشتی', [
    ['american', 'star', 'وەک ئەمریکی', '#4F46E5'], ['idioms', 'drama', 'Idioms', '#BE185D'], ['phrasal', 'link', 'Phrasal Verbs', '#0D9488'], ['mistakes', 'ban', 'هەڵەی کوردانە', '#E11D48'],
    ['dict', 'book', 'فەرهەنگ', '#2563EB'], ['saved', 'bookmark', 'وشەکانی من', '#D97706'], ['lock', 'lock', 'کاتی تیکتۆک', '#991B1B'], ['me', 'award', 'بڕوانامە و دەستکەوت', '#B45309']]]
];
function featureGrid() {
  return FEATURES.map(([title, list]) => `<div class="small muted" style="margin:14px 4px 6px;font-weight:700">${title}</div><div class="grid4">${list.map(f => `<button class="feat" data-f="${f[0]}" style="--c:${f[3]}"><div class="ic">${ic(f[1], 24)}</div><div class="t">${f[2]}</div></button>`).join('')}</div>`).join('');
}
function bindFeatures(scr) { $$('[data-f]', scr).forEach(b => b.onclick = () => { const f = b.dataset.f; if (f === 'vlib') go('videos', { tab: 'library' }); else go(f); }); }
function videoThumbs(list) {
  return list.map(v => v.vid
    ? `<button class="vthumb" data-yt="1" style="background-image:url('${esc(v.thumb)}')"><span class="vp-badge en">${v.short ? 'Shorts' : 'Video'}</span><span class="p">${ic('play', 14)}</span><div class="t en">${esc(v.title)}</div></button>`
    : `<button class="vthumb" data-v="${v.id}" style="--c1:${SCENE_BG[v.level][0]};--c2:${SCENE_BG[v.level][1]}"><span class="vp-badge en">${v.level}</span><span class="p">${ic('play', 14)}</span><div class="e">${v.icon}</div><div class="t">${esc(v.title)}</div></button>`).join('');
}

route('home', scr => {
  streakAlive(); ensureQuests();
  const u = nextUnit(), todayXP = S.xpByDay[today()] || 0, due = srsDue().length;
  const dailyDone = S.daily.day === today() && S.daily.steps.length >= 4 && S.daily.steps.every(Boolean);
  const wod = wordOfDay();
  const acv = academyVideos();
  const unitVid = acv.find(v => v.unit === u.id);
  const picks = [unitVid].concat(shuffle(acv.filter(v => v !== unitVid && levelIndex(v.level) <= levelIndex(S.level) + 1)).slice(0, 5)).filter(Boolean);
  let ytc = []; try { const c = JSON.parse(localStorage.getItem('ea_yt') || 'null'); if (c) ytc = shuffle(c.items).slice(0, 3); } catch (e) {}
  const mix = ytc.length ? [picks[0], ytc[0], picks[1], ytc[1], picks[2], ytc[2], ...picks.slice(3)] : picks;
  const initial = (S.name || 'E').trim().charAt(0).toUpperCase();
  const totalFeat = FEATURES.reduce((a, f) => a + f[1].length, 0) + 16;
  scr.innerHTML = `
  <div>
    <div class="hhead">
      <div class="avatar-ring"><div>${esc(initial)}</div></div>
      <div class="grow"><div class="muted small">${greeting()}</div><div style="font-size:20px;font-weight:800;line-height:1.3">${esc(S.name || 'فێرخوازی ئازیز')}</div></div>
      <div class="stat-pill" style="color:#FB923C">${ic('flame', 18)}${S.streak}</div>
      <div class="stat-pill" style="color:var(--gold)">${ic('star', 18)}${S.xp}</div>
    </div>

    <div class="card hero daily-card tap" id="daily">
      <div class="row" style="gap:14px;align-items:center">
        <div class="tutor-head talk" id="tutor">${charSVG('Ayla')}</div>
        <div class="grow">
          <div class="kick">${ic('crown', 15)} مامۆستای تایبەتی تۆ · Ayla</div>
          <div class="ttl">${dailyDone ? 'ئەمڕۆ نایاب بوویت! 🌟' : 'وانەی ئەمڕۆ ئامادەیە'}</div>
          <div class="small" style="opacity:.85">${dailyDone ? 'دەتوانیت ڕاهێنانی زیاتر بکەیت' : '١٠ خولەک · ڤیدیۆ، ڕستە، قسەکردن'}</div>
        </div>
        <div style="position:relative">${ringSVG(todayXP / S.goal, '#E9C46A')}<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1.1"><b class="en" style="font-size:18px">${todayXP}</b><span class="small en" style="opacity:.7">/${S.goal} XP</span></div></div>
      </div>
      <button class="btn" style="margin-top:16px">${ic(dailyDone ? 'refresh-cw' : 'play', 20)} ${dailyDone ? 'وانەیەکی تر' : 'دەستپێبکە'}</button>
    </div>

    ${freshCardHTML()}
    ${(() => { const p = typeof myProfile === 'function' && myProfile(); const wk = typeof l1Weakness === 'function' ? l1Weakness()[0] : null; return `<div class="grid2" style="margin-bottom:14px"><button class="card tap" id="hmP" style="text-align:start;margin:0"><div style="font-size:28px">${p && p.job ? JOBS[p.job][0] : '🧭'}</div><b>${p ? 'پرۆگرامی من' : 'پرۆگرامی تایبەتی'}</b><div class="small muted">${p ? 'ڕستەکانی کار و ژیانی خۆت' : 'بەپێی کار و ئارەزووت دروستی بکە'}</div></button><button class="card tap" id="hmL" style="text-align:start;margin:0"><div style="font-size:28px">${wk && S.l1 ? L1CATS[wk.k][0] : '🎯'}</div><b>خاڵی لاوازت</b><div class="small muted">${wk && S.l1 && S.l1[wk.k] ? esc(L1CATS[wk.k][1]) : 'هەڵە باوەکانی کورد بدۆزەرەوە'}</div></button></div>`; })()}
    <div class="section-title">${ic('clapperboard', 20)} ڤیدیۆکانی ئەمڕۆ <button class="cnt" id="allv">هەمووی ◀</button></div>
    <div class="vrow">${videoThumbs(mix)}</div>

    <div class="card tap" id="cont" style="margin-top:6px">
      <div class="row">
        <div style="width:58px;height:58px;border-radius:19px;display:grid;place-items:center;font-size:30px;background:${levelColor(u.level)}2e;border:1px solid ${levelColor(u.level)}66">${u.icon}</div>
        <div class="grow"><div class="small muted">بەردەوامبە · <span class="en" style="color:${levelColor(u.level)};font-weight:700">${u.level}</span></div><div style="font-weight:800;font-size:17px">${u.title}</div>
        <div class="pbar" style="margin-top:7px;height:7px"><i style="width:${unitProgress(u) * 20}%"></i></div></div>
        <span style="color:var(--gold)">${ic('chevron-left', 24)}</span>
      </div>
    </div>

    <button class="spot wide" id="gp" style="--c1:#7F0016;--c2:#E60023;width:100%;margin-bottom:12px;min-height:96px;flex-direction:row;align-items:center;gap:14px"><div style="font-size:40px">📌</div><div style="display:flex;flex-direction:column;gap:2px"><span class="sk">${ic('layers', 16)} وێنەخانە</span><b>فێربوون بە وێنە، وەک پینترێست</b><span class="ss" style="margin-top:0">هەزاران وێنەی ڕاستەقینە · تابلۆی تایبەت بە خۆت</span></div></button>
    <div class="grid2" style="margin-bottom:14px">
      <button class="spot" id="gx" style="--c1:#7F1D1D;--c2:#C8102E"><span class="sk">${ic('award', 16)} تاقیکردنەوەکان</span><b class="en">IELTS · TOEFL</b><span class="ss en">Duolingo · PTE · Cambridge · TOEIC</span></button>
      <button class="spot" id="gl" style="--c1:#78350F;--c2:#D97706"><span class="sk">${ic('book', 16)} کتێبخانە</span><b>${ASP_BOOKS.length} کتێبی وێنەدار</b><span class="ss">+ کتێبی کلاسیک و هەواڵی ڕۆژانە</span></button>
    </div>
    ${due ? `<div class="card tap row" id="rev" style="border-color:rgba(56,189,248,.4)"><div class="iconbtn" style="color:var(--info)">${ic('brain', 22)}</div><div class="grow"><b>${due} وشە و ڕستە چاوەڕێی دووبارەکردنەوەن</b><div class="small muted">ئێستا کاتی گونجاوە بۆ ئەوەی لەبیرت نەچن</div></div></div>` : ''}

    <div class="section-title">${ic('sparkles', 20)} هەموو تایبەتمەندییەکان <span class="cnt">${totalFeat}+</span></div>
    <div class="card" style="padding:8px 10px 14px">${featureGrid()}</div>

    <div class="section-title">${ic('list-checks', 20)} ئەرکەکانی ئەمڕۆ</div>
    <div class="card">${S.quests.list.map(q => { const def = QUEST_POOL.find(x => x.id === q.id); return `<div class="row" style="margin:8px 0"><div class="iconbtn" style="width:38px;height:38px;${q.done ? 'background:var(--emer);color:#fff' : ''}">${q.done ? ic('check', 18) : def.icon}</div><div class="grow"><div style="font-size:14.5px;font-weight:700">${def.t.replace('{n}', q.n)}</div><div class="pbar" style="height:6px;margin-top:5px"><i style="width:${100 * q.p / q.n}%"></i></div></div><div class="small muted en">${q.p}/${q.n}</div></div>`; }).join('')}</div>

    <div class="section-title">${ic('lightbulb', 20)} وشەی ئەمڕۆ</div>
    <div class="card row tap" id="wod"><div style="font-size:44px">${wod.e || '💡'}</div><div class="grow"><div class="disp" style="font-size:26px;font-weight:800">${esc(wod.en)}</div><div class="muted">${esc(wod.ku)}</div></div><button class="iconbtn" id="wods">${ic('volume-2', 20)}</button></div>

    <div class="section-title">${ic('graduation-cap', 20)} ئاستەکان</div>
    ${LEVELS.map(L => { const us = UNITS.filter(x => x.level === L.id); const p = us.reduce((a, x) => a + unitProgress(x), 0) / (us.length * 5); return `<div class="list-item tap" data-lv="${L.id}"><span class="level-badge" style="background:${L.color}">${L.id}</span><div class="main"><div style="font-weight:700">${L.name} <span class="small muted">· ${us.length} یەکە</span></div><div class="pbar" style="height:6px;margin-top:6px"><i style="width:${p * 100}%"></i></div></div><div class="small muted en">${Math.round(p * 100)}%</div></div>`; }).join('')}
    <div class="center small muted" style="margin:28px 0 6px">${ic('crown', 14)} دروستکراوە لەلایەن گەشتیار یوسف و تیمی پرۆفیسۆر</div>
  </div>`;
  $('#daily').onclick = () => go('daily');
  $('#cont').onclick = () => go('unit', { id: u.id });
  if ($('#rev')) $('#rev').onclick = () => go('review');
  $('#wod').onclick = () => go('word', { en: wod.en, ku: wod.ku });
  $('#wods').onclick = e => { e.stopPropagation(); speak(wod.en); };
  $('#allv').onclick = () => go('videos', {}, { root: true });
  $('#gx').onclick = () => go('exams'); $('#gl').onclick = () => go('library'); $('#gp').onclick = () => go('pins');
  $$('.vthumb[data-v]').forEach(b => b.onclick = () => go('vplay', { id: b.dataset.v }));
  $$('.vthumb[data-yt]').forEach(b => b.onclick = () => go('videos', { tab: 'teachers' }, { root: true }));
  $$('[data-lv]').forEach(x => x.onclick = () => go('course', { level: x.dataset.lv }));
  bindFeatures(scr); bindFresh(scr);
  if ($('#hmP')) $('#hmP').onclick = () => go(myProfile() ? 'myprogram' : 'profile');
  if ($('#hmL')) $('#hmL').onclick = () => go('l1coach');
  setTimeout(() => { const t = $('#tutor'); if (t) t.classList.remove('talk'); }, 2600);
  // refresh teacher videos in the background so the home row and feed are ready
  if (online()) loadTeacherVideos();
});

route('practice', scr => {
  scr.innerHTML = `<div class="row between" style="margin-bottom:4px"><h2 style="margin:0">ڕاهێنان</h2><span class="chip gold">${ic('sparkles', 16)} ٤٠+</span></div><div class="muted small" style="margin-bottom:6px">هەموو ئامرازەکانی فێربوون لە یەک شوێن</div>
    <div class="card" style="padding:8px 10px 14px">${featureGrid()}</div>
    <div class="section-title">${ic('globe', 20)} ئۆنلاین</div>
    <div class="tip small">کاتێک ئینتەرنێت هەیە: ڤیدیۆی مامۆستاکان، فەرهەنگی تەواو لەگەڵ دەنگی خاوەن زمان، وەرگێڕ، ویکیپیدیا و پرسیاری جیهانی. بەبێ ئینتەرنێت هەموو بەشەکانی تر کار دەکەن.</div>`;
  bindFeatures(scr);
});
