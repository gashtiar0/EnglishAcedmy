// ===================== EXAM CENTRE CONTENT (original practice material) =====================
window.EXAMS = [
{ id: 'ielts', name: 'IELTS', full: 'International English Language Testing System', color: '#C8102E', icon: '🎓',
  why: 'بۆ خوێندن لە بەریتانیا، ئوسترالیا، کەنەدا و کۆچکردن. زۆربەی زانکۆکان ٦.٥ داوا دەکەن.',
  score: 'نمرە لە ١ تا ٩ (Band). هەر بەشێک نمرەی خۆی هەیە و تێکڕاکەیان نمرەی کۆتاییە.',
  format: [['Listening', '٣٠ خولەک', '٤ بەش، ٤٠ پرسیار. تەنها یەک جار دەیبیستیت!'], ['Reading', '٦٠ خولەک', '٣ تێکست، ٤٠ پرسیار (True/False/Not Given، هەڵبژاردن، پڕکردنەوە)'], ['Writing', '٦٠ خولەک', 'Task 1: وەسفکردنی خشتە یان نەخشە (١٥٠ وشە) · Task 2: وتار (٢٥٠ وشە)'], ['Speaking', '١١–١٤ خولەک', 'چاوپێکەوتن لەگەڵ ئەزموونکەر: Part 1، Part 2 (کارتی بابەت)، Part 3']],
  tips: ['لە Reading، یەکەم جار پرسیارەکان بخوێنەوە، پاشان تێکستەکە.', 'Not Given واتە زانیارییەکە لە تێکستدا نییە — نەک هەڵەیە.', 'لە Writing Task 2 هەمیشە ٤ بڕگە بنووسە: پێشەکی، دوو بڕگەی ناوەڕۆک، ئەنجام.', 'لە Speaking وەڵامی کورت مەدەرەوە: وەڵام + هۆکار + نموونە.', 'بۆ نمرەی ٧+ وشەی هەمەجۆر بەکاربهێنە و یەک وشە دووبارە مەکەرەوە.'],
  parts: ['reading', 'listening', 'writing', 'speaking'] },
{ id: 'toefl', name: 'TOEFL iBT', full: 'Test of English as a Foreign Language', color: '#1F4E9C', icon: '🇺🇸',
  why: 'بۆ زانکۆکانی ئەمریکا و زۆرێک لە زانکۆکانی جیهان.',
  score: 'نمرە لە ٠ تا ١٢٠ (هەر بەشێک ٠–٣٠). لە ٢٠٢٦ەوە لەگەڵ نمرەی ١–٦ ی CEFR ـیش دەدرێت.',
  format: [['Reading', '~٣٠ خولەک', 'تێکستی ئەکادیمی و پرسیار'], ['Listening', '~٣٠ خولەک', 'وانەی زانکۆ و گفتوگۆی قوتابیان'], ['Speaking', '~١٦ خولەک', 'وەڵامی دەنگی بە کاتی دیاریکراو (ئامادەکاری ١٥ چرکە، قسەکردن ٤٥ چرکە)'], ['Writing', '~٢٩ خولەک', 'نووسین بۆ گفتوگۆی ئەکادیمی (Academic Discussion) و ئیمەیڵ']],
  tips: ['لە Speaking کاتەکە زۆر کورتە: ڕاستەوخۆ وەڵام بدەرەوە.', 'لە Listening تێبینی بنووسە، تەنها گوێ مەگرە.', 'لە Academic Discussion بیروڕای خۆت بڵێ و ئاماژە بە قسەی قوتابییەکی تر بکە.'],
  parts: ['reading', 'listening', 'toeflspeak', 'discussion'] },
{ id: 'det', name: 'Duolingo English Test', full: 'Duolingo English Test (DET)', color: '#58CC02', icon: '🦉',
  why: 'تاقیکردنەوەیەکی ئۆنلاین لە ماڵەوە، ٦٠ خولەک، هەرزان. زیاتر لە ٥٠٠٠ زانکۆ قبووڵی دەکەن.',
  score: 'نمرە لە ١٠ تا ١٦٠. زۆربەی زانکۆکان ١٠٥–١٢٠ داوا دەکەن.',
  format: [['Read and Select', '', 'وشەی ڕاستەقینەی ئینگلیزی لە وشەی ساختە جیا بکەرەوە'], ['Fill in the Blanks', '', 'پیتە ونبووەکانی وشەکان تەواو بکە'], ['Listen and Type', '', 'گوێ بگرە و ڕستەکە بنووسە'], ['Read Aloud', '', 'ڕستەکە بە دەنگی بەرز بخوێنەوە'], ['Write/Speak About the Photo', '', 'وەسفی وێنەیەک بکە']],
  tips: ['تاقیکردنەوەکە خۆگونجێنەرە: وەڵامی ڕاست = پرسیاری سەختتر.', 'لە Read and Select، ئەگەر دڵنیا نیت هەڵی مەبژێرە — هەڵە نمرە کەم دەکاتەوە.', 'لە وەسفی وێنە ڕەنگ، شوێن، کەس و کردار باس بکە.'],
  parts: ['realword', 'ctest', 'listentype', 'readaloud', 'photo'] },
{ id: 'pte', name: 'PTE Academic', full: 'Pearson Test of English', color: '#00B2A9', icon: '🖥️',
  why: 'بە کۆمپیوتەر نمرە دەدرێت، ئەنجامەکەی زوو دێت. بۆ ئوسترالیا و نیوزیلەندا زۆر بەکاردێت.',
  score: 'نمرە لە ١٠ تا ٩٠.',
  format: [['Speaking & Writing', '~٧٠ خولەک', 'Read Aloud، Repeat Sentence، Describe Image، Summarize'], ['Reading', '~٣٠ خولەک', 'Fill in the blanks، Re-order paragraphs'], ['Listening', '~٤٠ خولەک', 'Write from Dictation، Highlight correct summary']],
  tips: ['Repeat Sentence و Write from Dictation زۆرترین نمرە دەهێنن — زۆر ڕاهێنانیان لەسەر بکە.', 'لە Read Aloud ڕەوانی گرنگترە لە دەربڕینی تەواو: مەوەستە!'],
  parts: ['readaloud', 'repeat', 'dictate', 'photo'] },
{ id: 'cambridge', name: 'Cambridge B2 First / C1 Advanced', full: 'Cambridge English Qualifications', color: '#7A1F5C', icon: '🏛️',
  why: 'بڕوانامەیەکی هەمیشەیی (بەسەرناچێت). بۆ کار و خوێندن لە ئەوروپا.',
  score: 'Cambridge English Scale: B2 First = ١٦٠–١٧٩، C1 Advanced = ١٨٠–١٩٩.',
  format: [['Reading & Use of English', '٧٥–٩٠ خولەک', 'Multiple-choice cloze، Word formation، Key word transformation'], ['Writing', '٨٠–٩٠ خولەک', 'وتار و نامە'], ['Listening', '~٤٠ خولەک', ''], ['Speaking', '~١٤ خولەک', 'دوو کاندیدەیت پێکەوە']],
  tips: ['Word formation: بزانە پێویستت بە ناو، ئاوەڵناو یان ئاوەڵکارە.', 'Key word transformation: وشە سەرەکییەکە مەگۆڕە و ٢–٥ وشە بنووسە.'],
  parts: ['cloze', 'wordform', 'transform'] },
{ id: 'toeic', name: 'TOEIC', full: 'Test of English for International Communication', color: '#E87722', icon: '💼',
  why: 'بۆ کار لە کۆمپانیا نێودەوڵەتییەکان، بەتایبەتی لە کۆمپانیاکانی نەوت.',
  score: 'Listening & Reading: ١٠ تا ٩٩٠.',
  format: [['Listening', '٤٥ خولەک', 'Photographs، Question-Response، Conversations'], ['Reading', '٧٥ خولەک', 'Incomplete sentences، Text completion، Reading comprehension']],
  tips: ['لە Question-Response ئاگاداری ئەو وەڵامانە بە کە هەمان وشەی پرسیارەکەیان تێدایە — زۆرجار هەڵەن!'],
  parts: ['response', 'incomplete'] }
];

// ---------- Reading passages ----------
window.READINGS = [
{ id: 'r1', level: 'B2', title: 'The Return of the Qanat',
  text: `For more than two thousand years, communities across the dry regions of the Middle East relied on an ingenious system to bring water to their fields. Known as a qanat in Persian and a kahrez in Kurdish, it is a gently sloping underground tunnel that carries groundwater from the foot of a mountain to a village, sometimes many kilometres away. Because the water travels underground, very little of it is lost to evaporation, even in the intense summer heat.

Building a qanat required remarkable skill. Workers first dug a "mother well" to find the water table, then excavated a series of vertical shafts every twenty to fifty metres, connecting them at the bottom to form the tunnel. The slope had to be precise: too steep and the flowing water would erode the tunnel; too flat and it would not flow at all.

During the twentieth century, many qanats were abandoned. Diesel pumps made it possible to extract water from deep wells quickly, and young people moved to the cities. However, the pumps also lowered water tables dramatically, and in some areas the qanats dried up completely.

Recently, there has been renewed interest in these ancient systems. In 2016, UNESCO added several Iranian qanats to its World Heritage list, and in the Kurdistan Region researchers have begun mapping surviving kahrez in order to restore them. Supporters argue that qanats are a sustainable alternative to pumping because they only take as much water as the aquifer naturally releases. Critics, on the other hand, point out that restoration is expensive and that a single qanat cannot supply a modern town.`,
  q: [
    { t: 'tfng', s: 'Qanats lose a large amount of water through evaporation.', a: 'FALSE' },
    { t: 'tfng', s: 'The vertical shafts were always exactly thirty metres apart.', a: 'FALSE' },
    { t: 'tfng', s: 'Builders had to calculate the slope of the tunnel carefully.', a: 'TRUE' },
    { t: 'tfng', s: 'Diesel pumps were first introduced in the Kurdistan Region.', a: 'NOT GIVEN' },
    { t: 'mcq', s: 'Why did many qanats stop working?', o: ['Earthquakes destroyed them', 'Pumps lowered the water table', 'UNESCO closed them', 'They were too steep'], a: 1 },
    { t: 'mcq', s: 'What is the main criticism of restoring qanats?', o: ['They waste water', 'They are dangerous', 'They are costly and supply limited water', 'They are illegal'], a: 2 }
  ] },
{ id: 'r2', level: 'B2', title: 'Why We Sleep',
  text: `Scientists once believed that sleep was simply a period of rest in which the brain switched off. Today we know that the opposite is true: during certain stages of sleep, the brain is extremely active, and much of this activity is related to memory.

When we learn something new during the day, the information is stored temporarily in a region of the brain called the hippocampus. During deep sleep, the brain appears to "replay" these new memories and transfer them to the cortex, where they can be stored for the long term. In one well-known experiment, students who slept after learning a list of words remembered significantly more of them the next day than students who stayed awake for the same period.

Sleep also seems to help the brain decide what to forget. Researchers have found that connections between brain cells which are rarely used become weaker during sleep, which may make room for new learning. This could explain why we often feel "foggy" after a night without sleep: the brain has not had the chance to reorganise itself.

For language learners, these findings have practical implications. Studying new vocabulary shortly before going to bed, and then reviewing it the following morning, may be more effective than studying the same material for longer at a different time of day.`,
  q: [
    { t: 'tfng', s: 'Scientists have always known that the brain is active during sleep.', a: 'FALSE' },
    { t: 'tfng', s: 'New information is first stored in the hippocampus.', a: 'TRUE' },
    { t: 'tfng', s: 'The students in the experiment were studying a foreign language.', a: 'NOT GIVEN' },
    { t: 'mcq', s: 'According to the passage, what happens to rarely used connections during sleep?', o: ['They become stronger', 'They become weaker', 'They move to the cortex', 'Nothing happens'], a: 1 },
    { t: 'mcq', s: 'What advice does the writer give to language learners?', o: ['Study only in the morning', 'Avoid studying at night', 'Study before bed and review in the morning', 'Sleep less to study more'], a: 2 }
  ] },
{ id: 'r3', level: 'B1', title: 'A Short History of Tea',
  text: `Tea is the second most popular drink in the world after water. According to Chinese legend, it was discovered nearly five thousand years ago when leaves from a wild tree blew into a pot of boiling water. Whether or not the story is true, tea was certainly being drunk in China by the third century, and it later spread to Japan and Korea.

Tea reached Europe in the seventeenth century, carried by Dutch and Portuguese traders. At first it was extremely expensive and only the rich could afford it. In Britain, it became fashionable after the Portuguese princess Catherine of Braganza married King Charles II and introduced the habit of drinking tea at court.

In the Middle East, tea became popular much later than coffee. Today, however, it is an essential part of daily life in Iraq, Iran and Turkey. In Kurdistan, tea is usually served very strong and sweet in small glasses, and refusing a glass can be considered impolite.`,
  q: [
    { t: 'tfng', s: 'Tea is more popular than water.', a: 'FALSE' },
    { t: 'tfng', s: 'Dutch and Portuguese traders brought tea to Europe.', a: 'TRUE' },
    { t: 'tfng', s: 'Catherine of Braganza did not like tea.', a: 'NOT GIVEN' },
    { t: 'mcq', s: 'How is tea usually served in Kurdistan?', o: ['Weak, with milk', 'Strong and sweet in small glasses', 'Cold with lemon', 'Without sugar in big cups'], a: 1 },
    { t: 'mcq', s: 'In the Middle East, which drink became popular first?', o: ['Tea', 'Coffee', 'Juice', 'Milk'], a: 1 }
  ] },
{ id: 'r4', level: 'C1', title: 'The Paradox of Choice',
  text: `Conventional economic thinking holds that more choice is always better: if consumers are offered a wider range of options, they are more likely to find exactly what they want and will therefore be more satisfied. Yet a growing body of psychological research suggests that this assumption may be fundamentally flawed.

In a frequently cited study, shoppers in a supermarket were presented with a tasting table displaying either six or twenty-four varieties of jam. The larger display attracted more visitors, but those who saw only six varieties were roughly ten times more likely to make a purchase. The researchers concluded that an excess of options can lead to "choice paralysis", in which people postpone decisions indefinitely.

Even when people do make a decision, abundant choice may reduce their satisfaction. With many alternatives available, it becomes easier to imagine that one of the rejected options would have been better, a phenomenon psychologists call anticipated regret. Moreover, the time and mental effort required to compare options can be considerable.

It should be noted, however, that subsequent attempts to replicate the jam study have produced mixed results, and some researchers argue that the effect depends heavily on context, such as how familiar people are with the product category. Choice, it seems, is neither inherently good nor bad; what matters is how it is structured.`,
  q: [
    { t: 'tfng', s: 'The larger jam display attracted more people.', a: 'TRUE' },
    { t: 'tfng', s: 'Shoppers who saw 24 varieties bought more jam.', a: 'FALSE' },
    { t: 'tfng', s: 'All later studies confirmed the results of the jam experiment.', a: 'FALSE' },
    { t: 'tfng', s: 'The jam study took place in the United States.', a: 'NOT GIVEN' },
    { t: 'mcq', s: 'What is "anticipated regret"?', o: ['Feeling sorry for spending money', 'Imagining that a rejected option was better', 'Regretting a slow decision', 'Disliking the taste of a product'], a: 1 },
    { t: 'mcq', s: 'What is the writer\'s final conclusion?', o: ['Choice is always harmful', 'More choice is always better', 'The way choice is organised is what matters', 'Economists are always wrong'], a: 2 }
  ] }
];

// ---------- Listening scripts (read by two different voices) ----------
window.LISTENINGS = [
{ id: 'l1', level: 'A2', title: 'Booking a City Tour', type: 'form',
  lines: [[0, 'Good morning, Erbil City Tours. How can I help?'], [1, 'Hi, I\'d like to book the Citadel tour for this Saturday.'], [0, 'Certainly. Can I have your surname, please?'], [1, 'Yes, it\'s Karim. K-A-R-I-M.'], [0, 'Thank you. And how many people?'], [1, 'Four people: two adults and two children.'], [0, 'The tour starts at nine thirty from the main gate. Adults are fifteen dollars and children are eight.'], [1, 'Great. Is lunch included?'], [0, 'No, but there is a stop at a traditional restaurant near the bazaar.'], [1, 'Perfect. My phone number is 0750 482 1936.']],
  q: [{ t: 'gap', s: 'Surname: ______', a: ['karim'] }, { t: 'gap', s: 'Number of people: ______', a: ['4', 'four'] }, { t: 'gap', s: 'Start time: ______', a: ['9:30', '930', 'nine thirty', '9.30'] }, { t: 'gap', s: 'Price for one child: $______', a: ['8', 'eight'] }, { t: 'mcq', s: 'Is lunch included?', o: ['Yes', 'No', 'Only for children'], a: 1 }] },
{ id: 'l2', level: 'B2', title: 'Lecture: Why Bees Matter', type: 'lecture',
  lines: [[0, 'Today I want to talk about bees, and why their decline should worry all of us.'], [0, 'Roughly one third of the food we eat depends on pollination, and bees are responsible for most of it.'], [0, 'Without them, crops such as almonds, apples and many vegetables would produce far less food.'], [0, 'Over the past two decades, beekeepers in Europe and North America have reported losing up to forty percent of their colonies each year.'], [0, 'Scientists believe there is no single cause. Pesticides, disease and the loss of wild flowers all play a role.'], [0, 'The good news is that individuals can help. Planting flowers that bloom at different times of the year gives bees food from spring until autumn.']],
  q: [{ t: 'mcq', s: 'How much of our food depends on pollination?', o: ['About a quarter', 'About one third', 'About half', 'Almost all'], a: 1 }, { t: 'mcq', s: 'What percentage of colonies have some beekeepers lost each year?', o: ['Up to 14%', 'Up to 20%', 'Up to 40%', 'Up to 60%'], a: 2 }, { t: 'mcq', s: 'What does the speaker say about the cause of bee decline?', o: ['It is only pesticides', 'There is no single cause', 'It is unknown', 'It is caused by beekeepers'], a: 1 }, { t: 'mcq', s: 'How can individuals help?', o: ['Buy more honey', 'Plant flowers that bloom at different times', 'Keep bees at home', 'Avoid eating almonds'], a: 1 }] },
{ id: 'l3', level: 'B1', title: 'Choosing a Course', type: 'dialogue',
  lines: [[0, 'So, have you decided which elective to take next semester?'], [1, 'Not yet. I\'m choosing between marketing and data analysis.'], [0, 'Data analysis is harder, but employers really want those skills now.'], [1, 'That\'s true, but I\'m worried about the statistics part. Maths was never my strongest subject.'], [0, 'The professor runs extra sessions every Thursday afternoon for students who need help.'], [1, 'Really? Then I think I\'ll give it a try. I can always switch in the first two weeks.']],
  q: [{ t: 'mcq', s: 'What are the two options?', o: ['Marketing and data analysis', 'Maths and statistics', 'Marketing and design', 'Economics and data analysis'], a: 0 }, { t: 'mcq', s: 'What worries the student?', o: ['The cost', 'The statistics part', 'The professor', 'The timetable'], a: 1 }, { t: 'mcq', s: 'When are the extra sessions?', o: ['Monday morning', 'Thursday afternoon', 'Every weekend', 'Friday evening'], a: 1 }, { t: 'mcq', s: 'What does the student decide?', o: ['To take marketing', 'To take data analysis', 'To take both', 'To wait another year'], a: 1 }] },
{ id: 'l4', level: 'B1', title: 'Library Announcement', type: 'announcement',
  lines: [[0, 'Welcome to the Central City Library. Please note our new opening hours.'], [0, 'From the first of March, the library will open at eight a.m. from Sunday to Thursday, and close at nine p.m.'], [0, 'On Fridays the library is closed, and on Saturdays it opens at ten and closes at four.'], [0, 'Members can now borrow up to six books at a time for three weeks.'], [0, 'The new computer room is on the second floor and can be booked online.']],
  q: [{ t: 'gap', s: 'Opening time Sunday–Thursday: ______ a.m.', a: ['8', 'eight'] }, { t: 'gap', s: 'Closed on: ______', a: ['friday', 'fridays'] }, { t: 'gap', s: 'Maximum books: ______', a: ['6', 'six'] }, { t: 'gap', s: 'Loan period: ______ weeks', a: ['3', 'three'] }, { t: 'gap', s: 'Computer room floor: ______', a: ['2', 'second', 'two', '2nd'] }] }
];

// ---------- Writing prompts ----------
window.WRITING = [
{ id: 'w1', exam: 'IELTS Task 2', min: 250, time: 40, prompt: 'Some people believe that university education should be free for everyone. Others think students should pay for their studies. Discuss both views and give your own opinion.',
  ku: 'هەندێک کەس پێیان وایە خوێندنی زانکۆ دەبێت بۆ هەمووان بەخۆڕایی بێت. هەندێکی تر دەڵێن قوتابی دەبێت پارە بدات. باسی هەردوو بۆچوون بکە و بیروڕای خۆت بڵێ.',
  plan: ['پێشەکی: بابەتەکە بە وشەی خۆت بڵێرەوە + بیروڕای خۆت', 'بڕگەی ٢: هۆکارەکانی بەخۆڕایی بوون + نموونە', 'بڕگەی ٣: هۆکارەکانی پارەدان + نموونە', 'ئەنجام: بیروڕاکەت دووبارە بکەرەوە'] },
{ id: 'w2', exam: 'IELTS Task 2', min: 250, time: 40, prompt: 'In many countries, people are spending more and more time on their smartphones. What are the causes of this, and what effects does it have on individuals and society?',
  ku: 'لە زۆر وڵاتدا خەڵک کاتی زیاتر لەسەر مۆبایل بەسەردەبەن. هۆکارەکانی چین و چ کاریگەرییەکی هەیە؟', plan: ['پێشەکی', 'هۆکارەکان (٢ هۆکار + نموونە)', 'کاریگەرییەکان لەسەر تاک و کۆمەڵگا', 'ئەنجام'] },
{ id: 'w3', exam: 'IELTS Task 1', min: 150, time: 20, chart: { title: 'Visitors to Kurdistan Region (thousands)', labels: ['2019', '2020', '2021', '2022', '2023'], values: [2400, 600, 1100, 2900, 3800] },
  prompt: 'The chart shows the number of visitors to the Kurdistan Region between 2019 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  ku: 'خشتەکە ژمارەی گەشتیارانی هەرێمی کوردستان لە ٢٠١٩ تا ٢٠٢٣ پیشان دەدات. خاڵە سەرەکییەکان وەسف بکە و بەراورد بکە.', plan: ['پێشەکی: چی پیشان دەدات (بە وشەی خۆت)', 'Overview: گشتی چی ڕوویدا (کەمبوونەوە پاشان زیادبوون)', 'وردەکاری ١: ٢٠١٩–٢٠٢٠ (dropped sharply)', 'وردەکاری ٢: ٢٠٢١–٢٠٢٣ (rose steadily, peaked)'] },
{ id: 'w4', exam: 'TOEFL Academic Discussion', min: 100, time: 10, prompt: 'Professor: "Should cities ban cars from their centres?" Sara says: "Yes, it would reduce pollution and make cities safer." Omar says: "No, it would hurt shops and make life difficult for older people." What is your opinion? Explain why.',
  ku: 'مامۆستا دەپرسێت ئایا شارەکان دەبێت ئۆتۆمبێل لە ناوەندی شار قەدەغە بکەن؟ بیروڕای خۆت بنووسە و ئاماژە بە قسەی سارا یان عومەر بکە.', plan: ['بیروڕای خۆت لە ڕستەی یەکەمدا', 'هۆکار + نموونە', 'ئاماژە بە یەکێک لە قوتابییەکان (I agree with Sara that... / Although Omar makes a good point...)'] },
{ id: 'w5', exam: 'Cambridge Email', min: 140, time: 30, prompt: 'You recently stayed at a hotel and had several problems. Write an email to the manager. Explain what happened, how you felt, and what you would like the hotel to do.',
  ku: 'ئیمەیڵێک بۆ بەڕێوەبەری ئوتێلێک بنووسە دەربارەی کێشەکانت و داوای چارەسەر بکە.', plan: ['Dear Sir or Madam, + مەبەستی ئیمەیڵ', 'کێشەکان', 'هەستت', 'داواکارییەکەت', 'Yours faithfully,'] }
];

// ---------- Speaking question bank ----------
window.SPEAKING = {
  p1: ['Where are you from?', 'Do you work or are you a student?', 'What do you like most about your hometown?', 'How do you usually spend your weekends?', 'Do you enjoy cooking? Why or why not?', 'What kind of music do you like?', 'How often do you use the internet?', 'Do you prefer mornings or evenings?', 'What did you want to be when you were a child?', 'Is there anything you would like to learn in the future?'],
  p2: [
    { t: 'Describe a place you have visited that you really enjoyed.', b: ['where it is', 'when you went there', 'what you did there', 'and explain why you enjoyed it'] },
    { t: 'Describe a person who has influenced you.', b: ['who this person is', 'how you know them', 'what they did', 'and explain how they influenced you'] },
    { t: 'Describe a skill you would like to learn.', b: ['what the skill is', 'why you want to learn it', 'how you would learn it', 'and explain how it would help you'] },
    { t: 'Describe a celebration in your culture.', b: ['what it is', 'when it happens', 'what people do', 'and explain why it is important'] }
  ],
  p3: ['Do you think tourism is good for local communities?', 'How has technology changed the way people learn?', 'Why do some people prefer to live in big cities?', 'Should children learn a foreign language at primary school?', 'What are the advantages of working from home?'],
  toefl: ['Some people prefer to study alone, while others prefer to study in groups. Which do you prefer and why?', 'Do you agree or disagree: it is better to have a few close friends than many acquaintances?', 'If you could change one thing about your city, what would it be and why?', 'Some students take a year off before university. Is this a good idea?']
};

// ---------- Cambridge Use of English ----------
window.CLOZE = [
{ title: 'A Change of Career', text: 'When Dara decided to leave his job at the bank, many of his friends thought he had (1) ___ his mind. He had a good salary and a secure (2) ___, yet he felt something was missing. He had always been (3) ___ in photography, so he (4) ___ up a course at a local college. Within a year, he had (5) ___ his first exhibition.',
  o: [['lost', 'missed', 'dropped', 'gone'], ['position', 'place', 'location', 'situation'], ['keen', 'interested', 'fond', 'eager'], ['took', 'made', 'got', 'set'], ['held', 'made', 'done', 'kept']], a: [0, 0, 1, 0, 0] },
{ title: 'Learning Online', text: 'Online learning has (1) ___ enormously in recent years. It (2) ___ students to study whenever they want, but it also (3) ___ a great deal of self-discipline. Many learners find it hard to (4) ___ motivated without a teacher, which is why short daily goals can make a real (5) ___.',
  o: [['grown', 'raised', 'risen up', 'increased up'], ['allows', 'lets', 'makes', 'permits to'], ['requires', 'asks', 'needs to', 'wants'], ['stay', 'keep on', 'hold', 'remain to'], ['difference', 'change', 'effect', 'progress']], a: [0, 0, 0, 0, 0] }
];
window.WORDFORM = [
['The ___ of the new bridge took three years.', 'CONSTRUCT', 'construction'], ['She spoke ___ about her plans for the future.', 'ENTHUSIASM', 'enthusiastically'], ['It is ___ to drive without a licence.', 'LEGAL', 'illegal'],
['His ___ to the problem impressed everyone.', 'SOLVE', 'solution'], ['The film was ___ boring; I fell asleep.', 'INCREDIBLE', 'incredibly'], ['We need more ___ about the course.', 'INFORM', 'information'],
['The city is famous for its ___ architecture.', 'TRADITION', 'traditional'], ['There was a ___ increase in prices.', 'SIGNIFY', 'significant'], ['She has a strong ___ in her own abilities.', 'BELIEVE', 'belief'],
['The ___ of the situation was clear to everyone.', 'SERIOUS', 'seriousness'], ['Smoking is ___ to your health.', 'HARM', 'harmful'], ['He was ___ for the delay.', 'RESPONSE', 'responsible'],
['The team showed great ___ in the final.', 'DETERMINE', 'determination'], ['It was a very ___ decision.', 'WISE', 'wise'], ['They live in a ___ area outside the city.', 'RESIDENT', 'residential'],
['Her ___ was obvious when she won.', 'HAPPY', 'happiness'], ['The instructions were ___ and confusing.', 'CLEAR', 'unclear'], ['___, the weather improved by the afternoon.', 'FORTUNATE', 'fortunately']
];
window.TRANSFORM = [
['I haven\'t seen her for three years.', 'LAST', 'I ___ three years ago.', ['last saw her']], ['It\'s possible that he missed the bus.', 'MAY', 'He ___ the bus.', ['may have missed']],
['They cancelled the match because of the rain.', 'WAS', 'The match ___ because of the rain.', ['was cancelled']], ['"I\'m sorry I\'m late," said Ali.', 'APOLOGISED', 'Ali ___ late.', ['apologised for being']],
['I regret not studying harder.', 'WISH', 'I ___ harder.', ['wish i had studied', 'wish i\'d studied']], ['It\'s not necessary for you to come.', 'HAVE', 'You ___ come.', ['don\'t have to', 'do not have to']],
['She started working here in 2020.', 'BEEN', 'She ___ here since 2020.', ['has been working']], ['This is the best film I have ever seen.', 'NEVER', 'I ___ a better film.', ['have never seen']]
];

// ---------- Academic Word List (selected) ----------
window.AWL = [
['analyse', 'شیکردنەوە'], ['approach', 'ڕێگا / شێواز'], ['area', 'ناوچە / بوار'], ['assess', 'هەڵسەنگاندن'], ['assume', 'وا دانان'], ['authority', 'دەسەڵات'], ['available', 'بەردەست'], ['benefit', 'سوود'], ['concept', 'چەمک'], ['consist', 'پێکهاتن لە'],
['constitute', 'پێکهێنان'], ['context', 'چوارچێوە'], ['contract', 'گرێبەست'], ['create', 'دروستکردن'], ['data', 'داتا'], ['define', 'پێناسەکردن'], ['derive', 'وەرگرتن لە'], ['distribute', 'دابەشکردن'], ['economy', 'ئابووری'], ['environment', 'ژینگە'],
['establish', 'دامەزراندن'], ['estimate', 'خەمڵاندن'], ['evident', 'ئاشکرا'], ['export', 'هەناردە'], ['factor', 'هۆکار'], ['finance', 'دارایی'], ['formula', 'هاوکێشە'], ['function', 'ئەرک / کار'], ['identify', 'ناسینەوە'], ['income', 'داهات'],
['indicate', 'ئاماژەکردن'], ['individual', 'تاک'], ['interpret', 'لێکدانەوە'], ['involve', 'تێوەگلان / لەخۆگرتن'], ['issue', 'کێشە / بابەت'], ['labour', 'کرێکاری'], ['legal', 'یاسایی'], ['major', 'سەرەکی'], ['method', 'ڕێگا'], ['occur', 'ڕوودان'],
['percent', 'لە سەد'], ['period', 'ماوە'], ['policy', 'سیاسەت'], ['principle', 'بنەما'], ['proceed', 'بەردەوامبوون'], ['process', 'پرۆسە'], ['require', 'پێویستبوون'], ['research', 'توێژینەوە'], ['respond', 'وەڵامدانەوە'], ['role', 'ڕۆڵ'],
['section', 'بەش'], ['significant', 'گرنگ / بەرچاو'], ['similar', 'هاوشێوە'], ['source', 'سەرچاوە'], ['specific', 'تایبەت'], ['structure', 'پێکهاتە'], ['theory', 'تیۆری'], ['vary', 'جیاوازبوون'], ['sustainable', 'بەردەوام / ژینگەپارێز'], ['consequence', 'دەرەنجام']
];
// common linking words for writing/speaking analysis
window.LINKERS = ['however', 'moreover', 'furthermore', 'therefore', 'although', 'whereas', 'in addition', 'on the other hand', 'for example', 'for instance', 'as a result', 'in conclusion', 'firstly', 'secondly', 'finally', 'because', 'since', 'despite', 'nevertheless', 'consequently', 'overall', 'to sum up', 'in my opinion', 'i believe', 'such as'];
