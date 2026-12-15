/* ===================== YOUR OWN PROGRAM: built from your job, interests and real daily life ===================== */
const JOBS = {
  student: ['🎓', 'قوتابی / خوێندکار', [['Could you explain that again, please?', 'دەتوانیت جارێکی تر ڕوونی بکەیتەوە، تکایە؟'], ['When is the deadline for the assignment?', 'دواوادەی ئەرکەکە کەیە؟'], ['I have an exam next week.', 'هەفتەی داهاتوو تاقیکردنەوەم هەیە.'], ['Can we work on the project together?', 'دەتوانین پێکەوە کار لەسەر پڕۆژەکە بکەین؟'], ['I didn\'t understand the last lecture.', 'لە دوایین وانە تێنەگەیشتم.'], ['Where is the library?', 'کتێبخانەکە لە کوێیە؟'], ['I need to submit my report online.', 'پێویستە ڕاپۆرتەکەم ئۆنلاین بنێرم.'], ['My major is computer science.', 'پسپۆڕییەکەم زانستی کۆمپیوتەرە.']]],
  teacher: ['👩‍🏫', 'مامۆستا', [['Please open your books to page twenty.', 'تکایە کتێبەکانتان بکەنەوە لە لاپەڕەی بیست.'], ['Who can answer this question?', 'کێ دەتوانێت وەڵامی ئەم پرسیارە بداتەوە؟'], ['Work in pairs, please.', 'تکایە دوو دوو کار بکەن.'], ['Don\'t forget your homework.', 'ئەرکی ماڵەوەتان لەبیر نەچێت.'], ['Great job, everyone!', 'هەمووتان نایاب بوون!'], ['Let\'s review the last lesson.', 'با پێداچوونەوە بە وانەی ڕابردوودا بکەین.'], ['Please be quiet for a moment.', 'تکایە چرکەیەک بێدەنگ بن.'], ['The test will be on Thursday.', 'تاقیکردنەوەکە ڕۆژی پێنجشەممە دەبێت.']]],
  medical: ['🩺', 'دکتۆر / پەرستار / دەرمانساز', [['Where does it hurt?', 'لە کوێت دێشێت؟'], ['How long have you had these symptoms?', 'چەندە ئەم نیشانانەت هەیە؟'], ['Are you allergic to any medication?', 'هەستیاریت بە هیچ دەرمانێک هەیە؟'], ['Take this tablet twice a day after meals.', 'ئەم حەبە ڕۆژی دوو جار دوای ژەم بخۆ.'], ['I need to check your blood pressure.', 'پێویستە پەستانی خوێنت بپشکنم.'], ['Please lie down on the bed.', 'تکایە لەسەر جێگاکە ڕابکشێ.'], ['You need to rest for a few days.', 'پێویستە چەند ڕۆژێک پشوو بدەیت.'], ['Come back if you don\'t feel better.', 'ئەگەر باشتر نەبوویت بگەڕێرەوە.']]],
  engineer: ['👷', 'ئەندازیار / کۆمپانیای نەوت', [['Safety first: wear your helmet at all times.', 'سەلامەتی پێش هەموو شتێک: هەمیشە کڵاوەکەت لەسەر بێت.'], ['The site inspection is at nine.', 'پشکنینی شوێنی کار کاتژمێر نۆیە.'], ['We are behind schedule.', 'لە خشتەی کاتەکە دواکەوتووین.'], ['Can you send me the drawings?', 'دەتوانیت نەخشەکانم بۆ بنێریت؟'], ['The pump needs maintenance.', 'پەمپەکە پێویستی بە چاککردنەوەیە.'], ['Please report any leaks immediately.', 'تکایە هەر دزەیەک یەکسەر ڕاپۆرت بکە.'], ['Let\'s discuss the budget for phase two.', 'با باسی بودجەی قۆناغی دووەم بکەین.'], ['The equipment arrived this morning.', 'ئامێرەکان ئەمڕۆ بەیانی گەیشتن.']]],
  it: ['💻', 'IT / پرۆگرامەر', [['Have you tried restarting it?', 'هەوڵت داوە دووبارە دایبگیرسێنیتەوە؟'], ['I\'ll push the fix to the repository.', 'چارەسەرەکە دەنێرم بۆ repository.'], ['The server is down.', 'سێرڤەرەکە کار ناکات.'], ['Can you share your screen?', 'دەتوانیت شاشەکەت پیشان بدەیت؟'], ['I found the bug.', 'هەڵەکەم دۆزییەوە.'], ['Let\'s have a quick stand-up meeting.', 'با کۆبوونەوەیەکی کورتی ڕۆژانە بکەین.'], ['The app crashes when I open the camera.', 'ئەپەکە دادەخرێت کاتێک کامێرا دەکەمەوە.'], ['I need access to the database.', 'پێویستم بە دەستگەیشتن بە بنکەدراوە هەیە.']]],
  business: ['📈', 'بازرگانی / فرۆشتن', [['What\'s your best price?', 'باشترین نرخت چەندە؟'], ['We can offer a ten percent discount.', 'دەتوانین دە لە سەد داشکاندن پێشکەش بکەین.'], ['When can you deliver the order?', 'کەی دەتوانن داواکارییەکە بگەیەنن؟'], ['I\'ll send you a quote today.', 'ئەمڕۆ نرخنامەیەکت بۆ دەنێرم.'], ['Our customers are very satisfied.', 'کڕیارەکانمان زۆر ڕازین.'], ['Let\'s sign the contract next week.', 'با هەفتەی داهاتوو گرێبەستەکە واژوو بکەین.'], ['Do you accept bank transfers?', 'گواستنەوەی بانکی قبووڵ دەکەن؟'], ['Thank you for your business.', 'سوپاس بۆ هاوکارییەکەتان.']]],
  shop: ['🏪', 'دووکاندار', [['How can I help you?', 'چۆن یارمەتیت بدەم؟'], ['This is on sale today.', 'ئەمە ئەمڕۆ داشکاندنی هەیە.'], ['We don\'t have it in stock right now.', 'ئێستا لە کۆگادا نیمانە.'], ['It comes in three colors.', 'بە سێ ڕەنگ هەیە.'], ['The fitting room is over there.', 'ژووری تاقیکردنەوە لەوێیە.'], ['Would you like a bag?', 'جانتات دەوێت؟'], ['That will be twenty-five dollars.', 'دەکاتە بیست و پێنج دۆلار.'], ['Come back tomorrow, we will have new items.', 'سبەینێ وەرەوە، کاڵای نوێمان دەبێت.']]],
  driver: ['🚕', 'شۆفێر / تاکسی', [['Where would you like to go?', 'دەتەوێت بۆ کوێ بچیت؟'], ['Please fasten your seatbelt.', 'تکایە پشتێنەکەت ببەستە.'], ['There\'s a lot of traffic today.', 'ئەمڕۆ هاتوچۆ زۆرە.'], ['It will take about twenty minutes.', 'نزیکەی بیست خولەکی پێدەچێت.'], ['Is it okay if I take the highway?', 'قەیدی نییە ئەگەر لە ڕێگای خێراوە بڕۆم؟'], ['We\'re here. That\'s fifteen dollars.', 'گەیشتین. دەکاتە پانزە دۆلار.'], ['Do you need help with your bags?', 'یارمەتیت دەوێت لە جانتاکانت؟'], ['Have a nice day!', 'ڕۆژێکی خۆشت هەبێت!']]],
  tourism: ['🏨', 'ئوتێل / گەشتیاری', [['Welcome! Do you have a reservation?', 'بەخێربێیت! حجزت هەیە؟'], ['Breakfast is served from seven to ten.', 'نانی بەیانی لە حەوت تا دە پێشکەش دەکرێت.'], ['Here is your room key.', 'ئەمە کلیلی ژوورەکەتە.'], ['The tour leaves at nine from the lobby.', 'گەشتەکە کاتژمێر نۆ لە هۆڵی چاوەڕوانییەوە دەست پێدەکات.'], ['The Citadel is ten minutes from here.', 'قەڵاکە دە خولەک لێرەوە دوورە.'], ['I\'m sorry for the inconvenience.', 'داوای لێبوردن دەکەم بۆ ئەو ناخۆشییە.'], ['Would you like me to call a taxi?', 'دەتەوێت تاکسییەکت بۆ بانگ بکەم؟'], ['Enjoy your stay in Kurdistan!', 'چێژ لە مانەوەت لە کوردستان ببینە!']]],
  ngo: ['🤝', 'ڕێکخراو (NGO)', [['We are conducting a needs assessment.', 'هەڵسەنگاندنی پێداویستییەکان ئەنجام دەدەین.'], ['How many families live in this camp?', 'چەند خێزان لەم کەمپەدا دەژین؟'], ['The distribution starts tomorrow morning.', 'دابەشکردنەکە سبەینێ بەیانی دەست پێدەکات.'], ['Please sign the attendance sheet.', 'تکایە لیستی ئامادەبوون واژوو بکە.'], ['Our project focuses on education.', 'پڕۆژەکەمان جەخت لەسەر پەروەردە دەکات.'], ['I need to write the monthly report.', 'پێویستە ڕاپۆرتی مانگانە بنووسم.'], ['The donor wants an update.', 'بەخشەرەکە زانیاری نوێی دەوێت.'], ['Let\'s coordinate with the local authorities.', 'با لەگەڵ دەسەڵاتە ناوخۆییەکان هەماهەنگی بکەین.']]],
  parent: ['👨‍👩‍👧', 'دایک / باوک / ماڵ', [['Time to wake up, sweetheart!', 'کاتی هەستانە، ئازیزەکەم!'], ['Did you finish your homework?', 'ئەرکی ماڵەوەت تەواو کرد؟'], ['Wash your hands before dinner.', 'پێش نانی ئێوارە دەستەکانت بشۆ.'], ['Put your shoes on, we\'re late!', 'پێڵاوەکانت لەپێ بکە، دواکەوتووین!'], ['What would you like for lunch?', 'نانی نیوەڕۆ چیت دەوێت؟'], ['Be careful!', 'ئاگادار بە!'], ['I\'m proud of you.', 'شانازیت پێوە دەکەم.'], ['It\'s bedtime. Good night!', 'کاتی خەوە. شەوت باش!']]],
  freelancer: ['🌐', 'کاری ئۆنلاین / فریلانسەر', [['I can deliver the project in five days.', 'دەتوانم لە پێنج ڕۆژدا پڕۆژەکە بگەیەنم.'], ['Could you send me more details?', 'دەتوانیت وردەکاری زیاترم بۆ بنێریت؟'], ['My rate is twenty dollars per hour.', 'نرخەکەم بیست دۆلارە بۆ هەر کاتژمێرێک.'], ['Here is the first draft.', 'ئەمە یەکەم ڕەشنووسە.'], ['I\'ve made the changes you requested.', 'ئەو گۆڕانکارییانەم کرد کە داوات کرد.'], ['Let\'s schedule a call.', 'با کاتێک بۆ پەیوەندی دابنێین.'], ['Thank you for the positive review!', 'سوپاس بۆ هەڵسەنگاندنە ئەرێنییەکە!'], ['I\'m available for new projects.', 'بۆ پڕۆژەی نوێ ئامادەم.']]]
};
const INTERESTS = {
  football: ['⚽', 'تۆپی پێ', [['What a goal!', 'چ گۆڵێک!'], ['Which team do you support?', 'لایەنگری کام تیمیت؟'], ['The referee made a bad decision.', 'دادوەرەکە بڕیارێکی خراپی دا.'], ['It was a draw, one-one.', 'یەکسان بوو، یەک بە یەک.'], ['He was offside.', 'ئۆفساید بوو.'], ['Let\'s watch the match together.', 'با پێکەوە سەیری یارییەکە بکەین.']], 'football english'],
  cooking: ['🍳', 'چێشتلێنان', [['Chop the onions finely.', 'پیازەکان وردوورد بکە.'], ['Fry it for five minutes.', 'پێنج خولەک سووری بکەرەوە.'], ['Add a pinch of salt.', 'کەمێک خوێ زیاد بکە.'], ['Bring the water to a boil.', 'ئاوەکە بکوڵێنە.'], ['This recipe is my grandmother\'s.', 'ئەم ڕێچکەیە هی داپیرەمە.'], ['It smells delicious!', 'بۆنی زۆر خۆشە!']], 'cooking vocabulary english'],
  tech: ['🎮', 'تەکنەلۆژیا و یاری', [['My phone battery is dying.', 'باتری مۆبایلەکەم خەریکە تەواو دەبێت.'], ['Did you download the update?', 'نوێکارییەکەت دابەزاند؟'], ['This game is so addictive.', 'ئەم یارییە زۆر ئالوودەکەرە.'], ['Let\'s play online tonight.', 'با ئەمشەو ئۆنلاین یاری بکەین.'], ['The Wi-Fi is really slow.', 'وایفایەکە زۆر خاوە.'], ['I\'m saving up for a new laptop.', 'پارە کۆدەکەمەوە بۆ لاپتۆپێکی نوێ.']], 'technology english vocabulary'],
  travel: ['✈️', 'گەشت', [['I\'ve always wanted to visit Japan.', 'هەمیشە ویستوومە سەردانی ژاپۆن بکەم.'], ['Is this seat taken?', 'ئەم کورسییە کەسی لەسەرە؟'], ['Can you take a picture of us?', 'دەتوانیت وێنەیەکمان بگریت؟'], ['What\'s the best local dish?', 'باشترین خواردنی ناوچەکە چییە؟'], ['I got lost in the old town.', 'لە شارە کۆنەکەدا ڕێم ون کرد.'], ['The view from here is breathtaking.', 'دیمەنی لێرەوە سەرسوڕهێنەرە.']], 'travel english phrases'],
  movies: ['🎬', 'فیلم و زنجیرە', [['Have you seen the new episode?', 'ئەڵقە نوێیەکەت بینیوە؟'], ['No spoilers, please!', 'تکایە ڕووداوەکانم پێ مەڵێ!'], ['The ending was so unexpected.', 'کۆتاییەکەی زۆر چاوەڕواننەکراو بوو.'], ['I binge-watched the whole season.', 'هەموو وەرزەکەم لە یەک جاردا بینی.'], ['Who\'s your favorite character?', 'کارەکتەری دڵخوازت کێیە؟'], ['Let\'s watch it with English subtitles.', 'با بە ژێرنووسی ئینگلیزی سەیری بکەین.']], 'learn english with movies'],
  music: ['🎵', 'مۆسیقا', [['This song is stuck in my head.', 'ئەم گۆرانییە لە مێشکمدا ماوەتەوە.'], ['Who sings this?', 'کێ ئەمە دەڵێت؟'], ['I\'m learning to play the guitar.', 'فێری گیتارژەنین دەبم.'], ['Turn it up, I love this song!', 'دەنگی بەرز بکەرەوە، ئەم گۆرانییەم خۆشدەوێت!'], ['Have you been to a concert recently?', 'لەم دواییانەدا چوویتە کۆنسێرت؟'], ['Kurdish music is very emotional.', 'مۆسیقای کوردی زۆر بەسۆزە.']], 'english listening music lyrics'],
  cars: ['🚗', 'ئۆتۆمبێل', [['I need to fill up the tank.', 'پێویستە بەنزین تێبکەم.'], ['The engine is making a strange noise.', 'مەکینەکە دەنگێکی سەیر دەکات.'], ['I got a flat tire.', 'تایەکەم پەنچەر بوو.'], ['How many miles has it done?', 'چەند میلی ڕۆیشتووە؟'], ['It\'s an automatic.', 'ئۆتۆماتیکە.'], ['Can I take it for a test drive?', 'دەتوانم تاقی بکەمەوە و لێی بخوڕم؟']], 'car english vocabulary'],
  fashion: ['👗', 'مۆدە و جل', [['That color really suits you.', 'ئەو ڕەنگە زۆر لێت دێت.'], ['Do you have this in a larger size?', 'ئەمەت بە قەبارەیەکی گەورەتر هەیە؟'], ['It\'s too tight.', 'زۆر تەنگە.'], ['I love your style!', 'شێوازەکەتم زۆر بەدڵە!'], ['These shoes are very comfortable.', 'ئەم پێڵاوانە زۆر ئاسوودەن.'], ['It\'s in fashion this year.', 'ئەمساڵ لە مۆدەدایە.']], 'fashion vocabulary english'],
  fitness: ['🏋️', 'وەرزش و تەندروستی', [['I go to the gym four times a week.', 'هەفتەی چوار جار دەچمە هۆڵی وەرزش.'], ['How many sets should I do?', 'چەند جار پێویستە بیکەم؟'], ['I\'m trying to lose weight.', 'هەوڵ دەدەم کێشم کەم بکەمەوە.'], ['My muscles are sore.', 'ماسولکەکانم دێشن.'], ['Let\'s go for a run tomorrow.', 'با سبەینێ پێکەوە ڕابکەین.'], ['Drink water during your workout.', 'لە کاتی وەرزشدا ئاو بخۆوە.']], 'gym english vocabulary'],
  books: ['📚', 'کتێب و خوێندنەوە', [['I can\'t put this book down.', 'ناتوانم ئەم کتێبە دابنێم.'], ['Who\'s the author?', 'نووسەرەکەی کێیە؟'], ['The story is based on real events.', 'چیرۆکەکە لەسەر ڕووداوی ڕاستەقینە بنیاتنراوە.'], ['I read before I go to sleep.', 'پێش خەوتن دەخوێنمەوە.'], ['Can you recommend a good novel?', 'دەتوانیت ڕۆمانێکی باشم پێ بناسێنیت؟'], ['The book is better than the movie.', 'کتێبەکە لە فیلمەکە باشترە.']], 'english reading books']
};
const GOALS = {
  travel: ['✈️', 'گەشت', 'phrasebook'], job: ['💼', 'کار و چاوپێکەوتن', 'unit:b1-1'], study: ['🎓', 'خوێندن لە دەرەوە', 'unit:b2-5'],
  exam: ['🏆', 'IELTS / TOEFL', 'exams'], friends: ['💬', 'هاوڕێی بیانی', 'chat'], move: ['🏡', 'کۆچ و ژیان لە دەرەوە', 'unit:b1-6']
};
const DAILY_SIT = [['phone', '📞 پەیوەندی تەلەفۆنی'], ['meetings', '🗓️ کۆبوونەوە'], ['shopping', '🛍️ کڕین'], ['social', '📱 سۆشیال میدیا'], ['emails', '📧 ئیمەیڵ'], ['family', '👨‍👩‍👧 خێزان و منداڵ'], ['transport', '🚌 هاتوچۆ'], ['sport', '🏃 وەرزش']];
function myProfile() { return S.profile || null; }
function personalSentences() {
  const p = myProfile(); if (!p) return [];
  const out = [];
  if (p.job && JOBS[p.job]) out.push(...JOBS[p.job][2].map(x => ({ en: x[0], ku: x[1], src: 'job' })));
  (p.interests || []).forEach(i => INTERESTS[i] && out.push(...INTERESTS[i][2].map(x => ({ en: x[0], ku: x[1], src: i }))));
  (S.mySentences || []).forEach(x => out.push({ en: x.en, ku: x.ku, src: 'mine' }));
  return out;
}
// personal topics feed the endless video search too
function personalVideoQueries() { const p = myProfile(); if (!p) return []; return (p.interests || []).map(i => INTERESTS[i] && INTERESTS[i][3]).filter(Boolean).concat(p.job ? [JOBS[p.job][1].split(' ')[0] === 'IT' ? 'english for IT professionals' : 'english for ' + p.job] : []); }

route('profile', scr => {
  const p = Object.assign({ job: '', interests: [], goals: [], daily: [] }, S.profile || {});
  const draw = () => {
    scr.innerHTML = topbar('🧭 پرۆگرامەکەت دابڕێژە') + `<div class="tip small">پێم بڵێ چی دەکەیت و چیت پێ خۆشە، بۆ ئەوەی لە جیاتی ڕستەی بێسوودی وەک «سێوەکە سوورە»، ئەو ڕستانە فێربیت کە بەڕاستی هەموو ڕۆژێک پێویستتن.</div>
      <div class="section-title">💼 پیشەکەت</div><div class="chips">${Object.entries(JOBS).map(([k, v]) => `<button class="pchip ${p.job === k ? 'on' : ''}" data-j="${k}">${v[0]} ${v[1]}</button>`).join('')}</div>
      <div class="section-title">❤️ ئارەزووەکانت</div><div class="chips">${Object.entries(INTERESTS).map(([k, v]) => `<button class="pchip ${p.interests.includes(k) ? 'on' : ''}" data-i="${k}">${v[0]} ${v[1]}</button>`).join('')}</div>
      <div class="section-title">🎯 ئامانجەکانت</div><div class="chips">${Object.entries(GOALS).map(([k, v]) => `<button class="pchip ${p.goals.includes(k) ? 'on' : ''}" data-g="${k}">${v[0]} ${v[1]}</button>`).join('')}</div>
      <div class="section-title">🗓️ ڕۆژانە زیاتر لە کوێ ئینگلیزیت پێویستە؟</div><div class="chips">${DAILY_SIT.map(([k, v]) => `<button class="pchip ${p.daily.includes(k) ? 'on' : ''}" data-d="${k}">${v}</button>`).join('')}</div>
      <button class="btn" id="sv" style="margin-top:18px">${ic('check', 20)} دروستکردنی پرۆگرامەکەم</button>`;
    $$('[data-j]').forEach(b => b.onclick = () => { p.job = b.dataset.j; draw(); });
    const tog = (arr, v) => { const i = arr.indexOf(v); i >= 0 ? arr.splice(i, 1) : arr.push(v); draw(); };
    $$('[data-i]').forEach(b => b.onclick = () => tog(p.interests, b.dataset.i));
    $$('[data-g]').forEach(b => b.onclick = () => tog(p.goals, b.dataset.g));
    $$('[data-d]').forEach(b => b.onclick = () => tog(p.daily, b.dataset.d));
    $('#sv').onclick = () => { if (!p.job && !p.interests.length) { toast('لانیکەم پیشە یان ئارەزوویەک هەڵبژێرە'); return; } S.profile = p; personalSentences().forEach(s => srsAdd(s.en, s.ku)); save(); confetti(); go('myprogram', {}, { replace: true }); };
  };
  draw();
});

route('myprogram', scr => {
  const p = myProfile(); if (!p) { setTimeout(() => go('profile', {}, { replace: true }), 0); return; }
  const r = seeded(dayNum() * 31337);
  const packs = [];
  if (p.job) packs.push({ k: 'job', e: JOBS[p.job][0], t: 'ئینگلیزی ' + JOBS[p.job][1], list: JOBS[p.job][2] });
  p.interests.forEach(i => packs.push({ k: i, e: INTERESTS[i][0], t: INTERESTS[i][1], list: INTERESTS[i][2] }));
  const todayPack = packs.length ? packs[Math.floor(r() * packs.length)] : null;
  const mine = S.mySentences || [];
  scr.innerHTML = topbar('🧭 پرۆگرامی تایبەتی من', `<button class="btn sm ghost" id="ed">${ic('settings', 16)}</button>`) +
    (todayPack ? `<div class="card hero"><div class="small" style="opacity:.85">وانەی تایبەتی ئەمڕۆ</div><div class="row" style="margin-top:6px"><div style="font-size:42px">${todayPack.e}</div><div><b style="font-size:19px">${esc(todayPack.t)}</b><div class="small" style="opacity:.85">${todayPack.list.length} ڕستەی ژیانی ڕاستەقینە</div></div></div><button class="btn" id="tp" style="margin-top:12px">${ic('play', 18)} دەستپێبکە</button></div>` : '') +
    `<div class="card"><b>✍️ ڕستەکانی ژیانی خۆم</b><div class="small muted" style="margin-top:4px">ئەمڕۆ چیت دەوێت بە ئینگلیزی بڵێیت؟ بە کوردی بینووسە (یان بە ئینگلیزی)، دەبێتە بەشێک لە وانەکانت.</div>
      <textarea id="ms" rows="2" placeholder="بۆ نموونە: دەمەوێت مۆڵەتی سبەینێ وەربگرم" style="margin-top:8px"></textarea><div class="row" style="margin-top:8px"><button class="btn grow" id="add">${ic('sparkles', 18)} بیکە بە ئینگلیزی</button></div><div id="mo"></div></div>
    ${mine.length ? `<div class="section-title">📒 ڕستەکانی خۆم (${mine.length})</div>` + mine.slice(0, 12).map((x, k) => `<div class="list-item"><button class="iconbtn" data-say="${esc(x.en)}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x.en)}</div><div class="ku">${esc(x.ku)}</div></div><button class="iconbtn" data-del="${k}">🗑</button></div>`).join('') + `<button class="btn ghost" id="pm">${ic('target', 18)} ڕاهێنان لەسەر ڕستەکانی خۆم</button>` : ''}
    <div class="section-title">📦 وانەکانی تۆ</div>
    ${packs.map((pk, k) => `<button class="list-item tap" style="width:100%" data-pk="${k}"><div style="font-size:30px">${pk.e}</div><div class="main" style="text-align:start"><b>${esc(pk.t)}</b><div class="small muted">${pk.list.length} ڕستە · گوێگرتن، دروستکردن، قسەکردن</div></div>${ic('chevron-left', 20)}</button>`).join('')}
    ${p.goals.length ? `<div class="section-title">🎯 ڕێگای ئامانجەکانت</div><div class="grid2">${p.goals.map(g => `<button class="tile" data-goal="${g}" style="--c:#4C3FD6"><div class="ic" style="font-size:24px">${GOALS[g][0]}</div><div class="t">${GOALS[g][1]}</div></button>`).join('')}</div>` : ''}
    ${p.job ? `<button class="btn royal" id="rp" style="margin-top:14px">${ic('message-circle', 18)} ڕۆڵبینینی کارەکەم (بە دەنگ)</button>` : ''}`;
  const practice = list => runSession(makeSet(list.map(x => ({ en: x[0] || x.en, ku: x[1] || x.ku })), [], { sentences: Math.min(10, list.length), noMatch: true }).concat(shuffle(list).slice(0, 2).map(x => EX.speak({ en: x[0] || x.en, ku: x[1] || x.ku }))), { xp: 12 });
  if ($('#tp')) $('#tp').onclick = () => practice(todayPack.list);
  $('#ed').onclick = () => go('profile');
  $$('[data-pk]').forEach(b => b.onclick = () => { const pk = packs[+b.dataset.pk]; sheet(`<b style="font-size:18px">${pk.e} ${esc(pk.t)}</b>${pk.list.map(x => `<div class="list-item" style="margin-top:8px"><button class="iconbtn" data-s2="${esc(x[0])}">${ic('volume-2', 18)}</button><div class="main"><div class="en">${esc(x[0])}</div><div class="ku">${esc(x[1])}</div></div></div>`).join('')}<button class="btn" id="pp" style="margin-top:10px">ڕاهێنان ▶</button>`, sh => { $$('[data-s2]', sh).forEach(x => x.onclick = () => speak(x.dataset.s2)); $('#pp', sh).onclick = () => { closeSheet(); practice(pk.list); }; }); });
  $$('[data-goal]').forEach(b => b.onclick = () => { const t = GOALS[b.dataset.goal][2]; t.startsWith('unit:') ? go('unit', { id: t.slice(5) }) : go(t); });
  $$('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $$('[data-del]').forEach(b => b.onclick = () => { S.mySentences.splice(+b.dataset.del, 1); save(); go('myprogram', {}, { replace: true }); });
  if ($('#pm')) $('#pm').onclick = () => practice(mine.map(x => [x.en, x.ku]));
  if ($('#rp')) $('#rp').onclick = () => { const list = JOBS[p.job][2]; go('jobrole', { list, e: JOBS[p.job][0], t: JOBS[p.job][1] }); };
  $('#add').onclick = async () => {
    const t = $('#ms').value.trim(); if (!t) return;
    const isKu = /[؀-ۿ]/.test(t); let en = t, ku = '';
    if (isKu) { if (!online()) { $('#mo').innerHTML = '<div class="tip small" style="margin-top:8px">📡 وەرگێڕان ئینتەرنێتی پێویستە. یان ڕاستەوخۆ بە ئینگلیزی بینووسە.</div>'; return; } $('#mo').innerHTML = '<div class="spinner"></div>'; en = await translate(t, 'ckb', 'en'); ku = t; if (!en) { $('#mo').innerHTML = '<div class="tip small">وەرگێڕان سەرکەوتوو نەبوو</div>'; return; } }
    else if (online()) ku = (await translate(t)) || '';
    const chk = checkText(en).filter(x => x.w !== 'پیتی گەورە' && x.w !== 'i');
    $('#mo').innerHTML = `<div class="card" style="margin-top:10px"><div class="en" style="font-size:18px;font-weight:600">${tapWords(en)}</div>${chk.length ? `<div class="small" style="color:var(--bad)">${chk.map(c => `${esc(c.found)} → ${esc(c.r)}`).join(' · ')}</div>` : ''}<div class="row" style="margin-top:8px"><button class="btn sm ghost" id="s1">${ic('volume-2', 16)}</button><button class="btn sm grow" id="s2">${ic('check', 16)} زیادکردن بۆ پرۆگرامەکەم</button></div></div>`;
    speak(en);
    $('#s1').onclick = () => speak(en);
    $('#s2').onclick = () => { S.mySentences = S.mySentences || []; S.mySentences.unshift({ en, ku, d: today() }); srsAdd(en, ku); addXP(3); save(); go('myprogram', {}, { replace: true }); };
  };
});

// voice role-play for your own job: a colleague/customer says a line, you answer with a line from your job pack
route('jobrole', (scr, p) => {
  const lines = shuffle(p.list).slice(0, 5); let i = 0, alive = true, total = 0;
  const show = () => {
    if (!alive) return;
    if (i >= lines.length) { addXP(15); confetti(); scr.innerHTML = topbar(p.e + ' ڕۆڵبینینی کار') + `<div class="center" style="padding-top:30px"><div class="mascot">${p.e}</div><div class="score" style="color:var(--gold)">${Math.round(total / lines.length)}%</div><button class="btn" onclick="back()" style="margin-top:16px">تەواو</button></div>`; return; }
    const l = lines[i];
    scr.innerHTML = topbar(p.e + ' ' + esc(p.t), `<span class="chip">${i + 1}/${lines.length}</span>`) + `<div class="tip small">لە کاری ڕۆژانەتدا ئەم ڕستەیە پێویستت دەبێت. ماناکە بخوێنەوە و بە ئینگلیزی بیڵێ.</div><div class="card hero center" style="margin-top:12px"><div style="font-size:21px;font-weight:700">${esc(l[1])}</div></div>
      <button class="mic" id="mic">${ic('mic', 40)}</button><div class="heard" id="hd"></div><div class="row"><button class="btn ghost grow" id="hint">💡 یارمەتی</button><button class="btn grow" id="nx">داهاتوو</button></div>`;
    $('#hint').onclick = () => { $('#hd').innerHTML = `<span class="en">${esc(l[0])}</span>`; speak(l[0]); };
    $('#nx').onclick = () => { i++; show(); };
    $('#mic').onclick = async () => { $('#mic').classList.add('on'); const r = await listen(t => { const h = $('#hd'); if (h) h.textContent = t; }); if (!alive || !$('#mic')) return; $('#mic').classList.remove('on'); if (!r.ok) { $('#hd').textContent = speechErrText(r.err); return; } const b = bestSim(l[0], r.alts), pct = Math.round(b.score * 100); total += pct; S.stats.speaks++; questProgress('speak'); sfx(pct >= 65 ? 'ok' : 'bad'); $('#hd').innerHTML = markWords(l[0], b.text) + ` · <b>${pct}%</b>`; checkText(b.text); };
  };
  show();
  return () => { alive = false; };
});
