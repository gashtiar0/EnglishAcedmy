// Additional units — every level now has 6 dialogue-based units.
window.UNITS.push(
{ id: 'a1-6', level: 'A1', icon: '🏠', title: 'ماڵ و ژوورەکان', who: ['Nina', 'Darya'],
  tip: 'بۆ وەسفکردنی ماڵ there is (بۆ یەک) و there are (بۆ زیاتر) بەکاربهێنە: There is a kitchen. There are two bedrooms.',
  d: [
    [0, 'Welcome to my new apartment!', 'بەخێربێیت بۆ شوقە نوێیەکەم!'],
    [1, 'Wow, it\'s beautiful. How many rooms are there?', 'واو، جوانە. چەند ژووری هەیە؟'],
    [0, 'There are two bedrooms, a living room and a kitchen.', 'دوو ژووری نووستن، ژوورێکی دانیشتن و چێشتخانەیەک.'],
    [1, 'I love the big window in the living room.', 'پەنجەرە گەورەکەی ژووری دانیشتنم زۆر بەدڵە.'],
    [0, 'Me too. The view is amazing at night.', 'منیش. دیمەنەکەی شەوان سەرسوڕهێنەرە.'],
    [1, 'Where is the bathroom?', 'حەمامەکە لە کوێیە؟'],
    [0, 'It\'s next to the kitchen, on the left.', 'لە تەنیشت چێشتخانەکەیە، لە لای چەپ.'],
    [1, 'Your home is really cozy.', 'ماڵەکەت بەڕاستی گەرم و خۆشە.']
  ],
  p: [['There is a sofa in the living room.', 'قەنەفەیەک لە ژووری دانیشتندا هەیە.'], ['My room is upstairs.', 'ژوورەکەم لە نهۆمی سەرەوەیە.'],
      ['Please come in.', 'تکایە وەرە ژوورەوە.'], ['Make yourself at home.', 'وەک ماڵی خۆت وابێت.'], ['I live on the third floor.', 'لە نهۆمی سێیەم دەژیم.']],
  w: [['kitchen', 'چێشتخانە', '🍳'], ['bedroom', 'ژووری نووستن', '🛏️'], ['bathroom', 'حەمام', '🛁'], ['living room', 'ژووری دانیشتن', '🛋️'],
      ['window', 'پەنجەرە', '🪟'], ['door', 'دەرگا', '🚪'], ['floor', 'نهۆم / زەوی', '🏢'], ['cozy', 'گەرم و خۆش', '🧸']]
},
{ id: 'a2-5', level: 'A2', icon: '🌦️', title: 'کەشوهەوا و وەرزەکان', who: ['Kurdo', 'Sophie'],
  tip: 'بۆ کەشوهەوا It بەکاردێت: It\'s sunny. It\'s raining. نەک The weather is rain.',
  d: [
    [1, 'What\'s the weather like in Kurdistan right now?', 'ئێستا کەشوهەوا لە کوردستان چۆنە؟'],
    [0, 'It\'s cold and rainy. Winter is here.', 'سارد و بارانییە. زستان هاتووە.'],
    [1, 'Does it snow there?', 'لەوێ بەفر دەبارێت؟'],
    [0, 'Yes, especially in the mountains. Penjwen gets a lot of snow.', 'بەڵێ، بەتایبەتی لە چیاکان. پێنجوێن بەفرێکی زۆر دەگرێت.'],
    [1, 'Which season do you like best?', 'کام وەرزت لە هەمووی پێخۆشترە؟'],
    [0, 'Spring, because everything is green and we celebrate Newroz.', 'بەهار، چونکە هەموو شتێک سەوزە و نەورۆز دەگێڕین.'],
    [1, 'That sounds lovely. Here it\'s windy all the time.', 'ئەوە زۆر خۆشە. لێرە هەمیشە با هەیە.'],
    [0, 'Don\'t forget your umbrella, then!', 'کەواتە چەترەکەت لەبیر نەچێت!']
  ],
  p: [['It\'s really hot today.', 'ئەمڕۆ زۆر گەرمە.'], ['It\'s going to rain tomorrow.', 'سبەینێ باران دەبارێت.'],
      ['What\'s the temperature?', 'پلەی گەرمی چەندە؟'], ['I love the smell of rain.', 'بۆنی بارانم خۆشدەوێت.'], ['Summer in Baghdad is extremely hot.', 'هاوین لە بەغدا زۆر گەرمە.']],
  w: [['sunny', 'خۆرەتاو', '☀️'], ['rainy', 'بارانی', '🌧️'], ['snow', 'بەفر', '❄️'], ['windy', 'بایی', '💨'],
      ['spring', 'بەهار', '🌸'], ['summer', 'هاوین', '🏖️'], ['autumn', 'پایز', '🍂'], ['winter', 'زستان', '⛄']]
},
{ id: 'a2-6', level: 'A2', icon: '⚽', title: 'خولیا و کاتی بەتاڵ', who: ['Aso', 'Ben'],
  tip: 'دوای like / love / enjoy فرمان ing وەردەگرێت: I enjoy reading. I like playing football.',
  d: [
    [1, 'What do you do in your free time?', 'لە کاتی بەتاڵتدا چی دەکەیت؟'],
    [0, 'I enjoy playing football with my friends.', 'حەزم لە تۆپی پێیە لەگەڵ هاوڕێکانم.'],
    [1, 'How often do you play?', 'چەند جار یاری دەکەیت؟'],
    [0, 'Twice a week, usually on Friday and Sunday.', 'هەفتەی دوو جار، زۆرجار هەینی و یەکشەممە.'],
    [1, 'Cool. I\'m more into music. I play the guitar.', 'جوانە. من زیاتر حەزم لە مۆسیقایە. گیتار دەژەنم.'],
    [0, 'Really? Can you teach me a song?', 'بەڕاست؟ دەتوانیت گۆرانییەکم فێر بکەیت؟'],
    [1, 'Sure! It\'s easier than you think.', 'بێگومان! لەوە ئاسانترە کە بیری لێدەکەیتەوە.'],
    [0, 'Great, let\'s start this weekend.', 'نایابە، با ئەم پشووە دەست پێبکەین.']
  ],
  p: [['I\'m into photography.', 'حەزم لە وێنەگرتنە.'], ['I go swimming every Saturday.', 'هەموو شەممەیەک دەچم مەلە دەکەم.'],
      ['Reading helps me relax.', 'خوێندنەوە یارمەتیم دەدات پشوو بدەم.'], ['I\'m not good at drawing.', 'لە وێنەکێشاندا باش نیم.'], ['Do you want to join us?', 'دەتەوێت بێیتە لامان؟']],
  w: [['hobby', 'خولیا', '🎨'], ['free time', 'کاتی بەتاڵ', '⏳'], ['guitar', 'گیتار', '🎸'], ['enjoy', 'چێژ وەرگرتن', '😊'],
      ['twice', 'دوو جار', '✌️'], ['swimming', 'مەلەکردن', '🏊'], ['photography', 'وێنەگرتن', '📷'], ['join', 'بەشداربوون', '🙋']]
},
{ id: 'b1-5', level: 'B1', icon: '📞', title: 'پەیوەندی تەلەفۆنی و ژوان', who: ['Receptionist', 'Lawin'],
  tip: 'لە تەلەفۆندا بڵێ This is Lawin (نەک I am Lawin). بۆ داوای قسەکردن: Could I speak to...?',
  d: [
    [0, 'Good morning, Smile Dental Clinic. How can I help you?', 'بەیانیت باش، کلینیکی ددانی سمایل. چۆن یارمەتیت بدەم؟'],
    [1, 'Hi, this is Lawin. I\'d like to make an appointment.', 'سڵاو، من لاوینم. دەمەوێت ژوانێک وەربگرم.'],
    [0, 'Sure. Is it for a check-up or a problem?', 'بێگومان. بۆ پشکنینە یان کێشەیەک؟'],
    [1, 'I have a toothache, so as soon as possible, please.', 'ددانم دێشێت، بۆیە بە زووترین کات، تکایە.'],
    [0, 'We have an opening tomorrow at 10 a.m. Does that work for you?', 'سبەینێ کاتژمێر ١٠ی بەیانی کاتێکی بەتاڵمان هەیە. بۆت دەگونجێت؟'],
    [1, 'That\'s perfect. Do I need to bring anything?', 'تەواوە. پێویستە شتێک لەگەڵ خۆم بهێنم؟'],
    [0, 'Just your ID. Could you spell your last name?', 'تەنها ناسنامەکەت. دەتوانیت پیت بە پیتی ناوی خێزانەکەت بڵێیت؟'],
    [1, 'Sure, it\'s A-H-M-E-D.', 'بێگومان، A-H-M-E-D.']
  ],
  p: [['Could I speak to Mr. Brown, please?', 'دەتوانم قسە لەگەڵ بەڕێز براون بکەم، تکایە؟'], ['Can you hold on a moment?', 'دەتوانیت چرکەیەک چاوەڕێ بکەیت؟'],
      ['Sorry, the line is bad.', 'ببورە، هێڵەکە خراپە.'], ['Can I leave a message?', 'دەتوانم پەیامێک بەجێبهێڵم؟'], ['I need to cancel my appointment.', 'پێویستە ژوانەکەم هەڵبوەشێنمەوە.']],
  w: [['appointment', 'ژوان', '📅'], ['clinic', 'کلینیک', '🏥'], ['available', 'بەردەست / بەتاڵ', '✅'], ['cancel', 'هەڵوەشاندنەوە', '❌'],
      ['message', 'پەیام', '✉️'], ['spell', 'پیت بە پیت گوتن', '🔤'], ['check-up', 'پشکنینی گشتی', '🩺'], ['as soon as possible', 'بە زووترین کات', '⚡']]
},
{ id: 'b1-6', level: 'B1', icon: '🔑', title: 'بەکرێگرتنی خانوو', who: ['Landlord', 'Sirwan'],
  tip: 'پێش واژۆکردنی گرێبەست پرسیار بکە: Are utilities included? (ئاو و کارەبا لەگەڵیدایە؟) ئەمە پرسیارێکی زۆر گرنگە.',
  d: [
    [0, 'This is the apartment. It was renovated last year.', 'ئەمە شوقەکەیە. ساڵی پار نۆژەن کرایەوە.'],
    [1, 'It looks great. How much is the rent per month?', 'زۆر باش دیارە. کرێکەی مانگانە چەندە؟'],
    [0, 'It\'s five hundred dollars, plus utilities.', 'پێنج سەد دۆلارە، لەگەڵ تێچووی ئاو و کارەبا.'],
    [1, 'Is there a generator for when the power goes out?', 'مۆلیدەی هەیە بۆ کاتێک کارەبا دەبڕێت؟'],
    [0, 'Yes, the building has a shared generator.', 'بەڵێ، باڵەخانەکە مۆلیدەیەکی هاوبەشی هەیە.'],
    [1, 'Do I have to pay a deposit?', 'پێویستە پارەی بارمتە بدەم؟'],
    [0, 'Yes, one month in advance and a one-year contract.', 'بەڵێ، یەک مانگ پێشەکی و گرێبەستێکی یەک ساڵە.'],
    [1, 'Okay. Can I think about it and call you tomorrow?', 'باشە. دەتوانم بیری لێبکەمەوە و سبەینێ پەیوەندیت پێوە بکەم؟']
  ],
  p: [['Are pets allowed?', 'ئاژەڵی ماڵی ڕێگەپێدراوە؟'], ['Is it furnished?', 'کەلوپەلی تێدایە؟'],
      ['The neighborhood is quiet.', 'گەڕەکەکە ئارامە.'], ['When can I move in?', 'کەی دەتوانم بگوازمەوە؟'], ['The heater doesn\'t work.', 'سۆبەکە کار ناکات.']],
  w: [['rent', 'کرێ', '💵'], ['landlord', 'خاوەن ماڵ', '🧓'], ['deposit', 'بارمتە', '🏦'], ['furnished', 'بە کەلوپەلەوە', '🛋️'],
      ['utilities', 'ئاو و کارەبا و گاز', '💡'], ['neighborhood', 'گەڕەک', '🏘️'], ['move in', 'گواستنەوە بۆ ماڵ', '📦'], ['renovated', 'نۆژەنکراو', '🔨']]
},
{ id: 'b2-5', level: 'B2', icon: '🎓', title: 'خوێندن لە دەرەوە', who: ['Advisor', 'Rozh'],
  tip: 'بۆ دەربڕینی ئامانج بە شێوەی پیشەیی: I\'m aiming to... / My goal is to... / I\'m hoping to...',
  d: [
    [0, 'So, you\'re interested in studying abroad. What field?', 'کەواتە ئارەزووی خوێندن لە دەرەوەت هەیە. چ بوارێک؟'],
    [1, 'I\'m aiming to do a master\'s in computer science.', 'ئامانجم ئەوەیە ماستەر لە زانستی کۆمپیوتەر بخوێنم.'],
    [0, 'Have you taken the IELTS yet?', 'تاقیکردنەوەی ئایڵتسەت کردووە؟'],
    [1, 'Not yet. I\'m planning to take it in March.', 'هێشتا نا. پلانم وایە لە مانگی ئازار بیکەم.'],
    [0, 'Most universities require at least a 6.5.', 'زۆربەی زانکۆکان لانیکەم ٦.٥ داوا دەکەن.'],
    [1, 'Are there any scholarships for students from Iraq?', 'هیچ بورسێک هەیە بۆ قوتابیانی عێراق؟'],
    [0, 'Yes, several. I\'ll send you a list, but the deadlines are strict.', 'بەڵێ، چەندین. لیستێکت بۆ دەنێرم، بەڵام دواوادەکان توندن.'],
    [1, 'Thank you. I\'ll start preparing my application right away.', 'سوپاس. یەکسەر دەست دەکەم بە ئامادەکردنی داواکارییەکەم.']
  ],
  p: [['I\'d like to apply for a scholarship.', 'دەمەوێت داوای بورس بکەم.'], ['What are the admission requirements?', 'مەرجەکانی وەرگرتن چین؟'],
      ['I need a letter of recommendation.', 'پێویستم بە نامەی پاڵپشتی هەیە.'], ['Tuition fees are very high.', 'کرێی خوێندن زۆر بەرزە.'], ['I got accepted!', 'وەرگیرام!']],
  w: [['scholarship', 'بورس', '🎖️'], ['abroad', 'دەرەوەی وڵات', '🌍'], ['application', 'داواکاری', '📝'], ['require', 'داواکردن / پێویستبوون', '📋'],
      ['degree', 'بڕوانامە', '🎓'], ['tuition', 'کرێی خوێندن', '💳'], ['strict', 'توند', '⛔'], ['accepted', 'وەرگیراو', '✅']]
},
{ id: 'b2-6', level: 'B2', icon: '🧘', title: 'شێوازی ژیانی تەندروست', who: ['Trainer', 'Nawroz'],
  tip: 'used to بۆ عادەتی ڕابردوو: I used to smoke = پێشتر جگەرەم دەکێشا (ئێستا نا).',
  d: [
    [1, 'I want to get in shape, but I don\'t know where to start.', 'دەمەوێت جەستەم ڕێکبخەم، بەڵام نازانم لە کوێوە دەست پێبکەم.'],
    [0, 'Let\'s start with small changes. How much water do you drink?', 'با بە گۆڕانی بچووک دەست پێبکەین. چەند ئاو دەخۆیتەوە؟'],
    [1, 'Honestly, not much. I used to drink a lot of soda.', 'ڕاستییەکەی، زۆر نا. پێشتر زۆر ساردەمەنیم دەخواردەوە.'],
    [0, 'Try to drink at least two liters of water a day.', 'هەوڵبدە ڕۆژانە لانیکەم دوو لیتر ئاو بخۆیتەوە.'],
    [1, 'What about exercise? I don\'t have much time.', 'ئەی وەرزش؟ کاتی زۆرم نییە.'],
    [0, 'Even a thirty-minute walk every day makes a huge difference.', 'تەنانەت پیاسەیەکی سی خولەکی ڕۆژانە جیاوازییەکی گەورە دروست دەکات.'],
    [1, 'And sleep? I usually stay up late.', 'ئەی خەو؟ زۆرجار تا درەنگ بێدار دەمێنمەوە.'],
    [0, 'Aim for seven to eight hours. Your body recovers while you sleep.', 'هەوڵی حەوت بۆ هەشت کاتژمێر بدە. لەشت لە کاتی خەودا چاک دەبێتەوە.']
  ],
  p: [['I\'m trying to eat healthier.', 'هەوڵ دەدەم تەندروستتر بخۆم.'], ['I quit sugar last month.', 'مانگی ڕابردوو وازم لە شەکر هێنا.'],
      ['Stress affects your sleep.', 'فشار کار دەکاتە سەر خەوت.'], ['I work out three times a week.', 'هەفتەی سێ جار وەرزش دەکەم.'], ['Balance is the key.', 'هاوسەنگی کلیلەکەیە.']],
  w: [['in shape', 'لەشێکی ڕێکوپێک', '💪'], ['habit', 'عادەت', '🔁'], ['stay up', 'بێدار مانەوە', '🌙'], ['recover', 'چاکبوونەوە', '🩹'],
      ['quit', 'وازهێنان', '🚭'], ['diet', 'ڕژێمی خواردن', '🥗'], ['stress', 'فشاری دەروونی', '😓'], ['balance', 'هاوسەنگی', '⚖️']]
},
{ id: 'c1-5', level: 'C1', icon: '🥂', title: 'پەیوەندی پیشەیی (Networking)', who: ['Sarah', 'Hawre'],
  tip: 'لە کۆبوونەوەی پیشەییدا small talk گرنگە. پرسیاری کراوە بکە: What brings you here? What are you working on these days?',
  d: [
    [0, 'Hi, I don\'t think we\'ve met. I\'m Sarah from GreenTech.', 'سڵاو، پێموانییە یەکترمان ناسیبێت. من سارام لە گرینتێک.'],
    [1, 'Nice to meet you, Sarah. I\'m Hawre. I run a small startup in Erbil.', 'خۆشحاڵم بە ناسینت سارا. من هاوڕێم. کۆمپانیایەکی نوێی بچووکم لە هەولێر هەیە.'],
    [0, 'Oh, interesting! What does your company do?', 'ئۆه، سەرنجڕاکێشە! کۆمپانیاکەت چی دەکات؟'],
    [1, 'We develop apps that make government services easier to access.', 'ئەپ دروست دەکەین کە دەستگەیشتن بە خزمەتگوزارییە حکومییەکان ئاسانتر دەکات.'],
    [0, 'That\'s a niche with a lot of potential. Are you looking for partners?', 'ئەوە بوارێکی تایبەتە کە توانایەکی زۆری هەیە. بەدوای هاوبەشدا دەگەڕێن؟'],
    [1, 'Actually, yes. We\'re hoping to expand to other cities next year.', 'لە ڕاستیدا، بەڵێ. هیوادارین ساڵی داهاتوو بۆ شارەکانی تر فراوان بین.'],
    [0, 'Let\'s exchange contacts. I\'d love to hear more over coffee.', 'با ژمارەکانمان بگۆڕینەوە. پێم خۆشە لەسەر قاوەیەک زیاتر بیستم.'],
    [1, 'Absolutely. Here\'s my card.', 'بێگومان. ئەمە کارتەکەمە.']
  ],
  p: [['What brings you here?', 'چی هێنایتییە ئێرە؟'], ['Let\'s keep in touch.', 'با پەیوەندیمان بمێنێت.'],
      ['I\'ve heard a lot about your work.', 'زۆرم دەربارەی کارەکەت بیستووە.'], ['Could you introduce me to her?', 'دەتوانیت بەوم بناسێنیت؟'], ['It was a pleasure talking to you.', 'خۆشحاڵ بووم بە قسەکردن لەگەڵت.']],
  w: [['startup', 'کۆمپانیای نوێ', '🚀'], ['niche', 'بواری تایبەت', '🎯'], ['potential', 'توانا', '🌱'], ['partner', 'هاوبەش', '🤝'],
      ['expand', 'فراوانبوون', '📈'], ['exchange', 'گۆڕینەوە', '🔄'], ['contact', 'پەیوەندی / ژمارە', '📇'], ['access', 'دەستگەیشتن', '🔓']]
},
{ id: 'c1-6', level: 'C1', icon: '🤖', title: 'زیرەکی دەستکرد و ئەخلاق', who: ['Lena', 'Diyar'],
  tip: 'بۆ بیروڕای ئاڵۆز ئاستی دڵنیایی دیاری بکە: It\'s arguably... / There\'s a strong case for... / I\'m not entirely convinced that...',
  d: [
    [0, 'Do you think AI will replace teachers one day?', 'پێتوایە زیرەکی دەستکرد ڕۆژێک جێگەی مامۆستاکان دەگرێتەوە؟'],
    [1, 'I\'m not entirely convinced. It can support learning, but teaching is also about human connection.', 'تەواو قایل نیم. دەتوانێت پشتگیری فێربوون بکات، بەڵام فێرکردن پەیوەندی مرۆییشە.'],
    [0, 'Fair point. But it\'s arguably more patient than any human.', 'خاڵێکی دروستە. بەڵام دەکرێت بڵێین لە هەر مرۆڤێک بە سەبرترە.'],
    [1, 'True, and it\'s available around the clock, which is a huge advantage.', 'ڕاستە، هەروەها شەو و ڕۆژ بەردەستە، کە سوودێکی گەورەیە.'],
    [0, 'What concerns you the most about it?', 'زیاتر لە هەموو شتێک چی نیگەرانت دەکات؟'],
    [1, 'Privacy, mainly. And people relying on it without thinking critically.', 'بە شێوەیەکی سەرەکی تایبەتمەندی کەسی. هەروەها ئەوەی خەڵک پشتی پێ ببەستن بەبێ بیرکردنەوەی ڕەخنەگرانە.'],
    [0, 'So regulation and education should go hand in hand.', 'کەواتە یاسادانان و پەروەردە دەبێت پێکەوە بڕۆن.'],
    [1, 'Exactly. The tool itself is neutral; how we use it is what matters.', 'ڕێک. ئامرازەکە خۆی بێلایەنە؛ ئەوەی گرنگە چۆنیەتی بەکارهێنانمانە.']
  ],
  p: [['There\'s a strong case for it.', 'بەڵگەی بەهێز بۆی هەیە.'], ['It\'s a double-edged sword.', 'شمشێرێکی دوو دەمە.'],
      ['We should weigh the pros and cons.', 'پێویستە سوود و زیانەکان هەڵبسەنگێنین.'], ['That raises ethical questions.', 'ئەوە پرسیاری ئەخلاقی دروست دەکات.'], ['I see where you\'re coming from.', 'تێدەگەم بۆچی وا دەڵێیت.']],
  w: [['replace', 'جێگرتنەوە', '🔁'], ['convinced', 'قایل', '🤔'], ['arguably', 'دەکرێت بگوترێت', '💬'], ['rely on', 'پشت پێبەستن', '🫱'],
      ['regulation', 'یاسادانان / ڕێکخستن', '📜'], ['neutral', 'بێلایەن', '⚪'], ['critically', 'بە شێوەی ڕەخنەگرانە', '🧐'], ['ethical', 'ئەخلاقی', '⚖️']]
},
{ id: 'c2-4', level: 'C2', icon: '📚', title: 'گێڕانەوەی چیرۆک و بەسەرهات', who: ['Olivia', 'Bryar'],
  tip: 'چیرۆکگێڕی باش کات بەکاردەهێنێت: So there I was... / Out of nowhere... / Long story short... ئەمانە گوێگر ڕادەکێشن.',
  d: [
    [1, 'You won\'t believe what happened to me at the airport.', 'باوەڕ ناکەیت چیم بەسەرهات لە فڕۆکەخانە.'],
    [0, 'Oh no, what happened?', 'ئای نا، چی ڕوویدا؟'],
    [1, 'So there I was, half asleep at the gate, when out of nowhere they announced my name.', 'لەوێ بووم، نیوە خەوتوو لە دەروازەکە، کە لەناکاو ناوی منیان ڕاگەیاند.'],
    [0, 'Were you late for boarding?', 'بۆ سواربوون دواکەوتبوویت؟'],
    [1, 'Not at all. Apparently, I\'d been upgraded to business class!', 'نەخێر. وادیار بوو بەرزکرابوومەوە بۆ پلەی بازرگانی!'],
    [0, 'No way! Talk about luck.', 'ناکرێت! ئەمە پێی دەڵێن بەخت.'],
    [1, 'Long story short, I slept the entire flight on a bed.', 'بە کورتی، هەموو گەشتەکە لەسەر جێگایەک خەوتم.'],
    [0, 'I\'m green with envy right now.', 'ئێستا ئیرەییم پێتە.']
  ],
  p: [['Long story short...', 'بە کورتی...'], ['Out of nowhere...', 'لەناکاو...'],
      ['You\'ll never guess what happened.', 'هەرگیز ناتوانیت مەزەندە بکەیت چی ڕوویدا.'], ['I couldn\'t believe my eyes.', 'باوەڕم بە چاوەکانم نەدەکرد.'], ['To make matters worse...', 'بۆ ئەوەی شتەکان خراپتر بن...']],
  w: [['announce', 'ڕاگەیاندن', '📢'], ['boarding', 'سواربوون', '🛫'], ['upgrade', 'بەرزکردنەوە', '⬆️'], ['luck', 'بەخت', '🍀'],
      ['envy', 'ئیرەیی', '😒'], ['half asleep', 'نیوە خەوتوو', '😪'], ['entire', 'هەموو / تەواو', '💯'], ['anecdote', 'بەسەرهات', '📖']]
},
{ id: 'c2-5', level: 'C2', icon: '🎩', title: 'ڕێز و زمانی نەرم', who: ['Manager', 'Tara'],
  tip: 'خاوەن زمانەکان قسەکانیان نەرم دەکەنەوە: I was wondering if... / Would you mind...? / It might be worth... ئەمە نیشانەی ئاستی بەرزی زمانە.',
  d: [
    [1, 'I was wondering if I could have a quick word with you.', 'دەمویست بزانم دەتوانم قسەیەکی کورتت لەگەڵ بکەم.'],
    [0, 'Of course. What\'s on your mind?', 'بێگومان. چیت لە مێشکدایە؟'],
    [1, 'I feel the deadline for the report might be a little ambitious.', 'هەست دەکەم دواوادەی ڕاپۆرتەکە لەوانەیە کەمێک زۆر بێت.'],
    [0, 'I see. What would you suggest?', 'تێدەگەم. چی پێشنیار دەکەیت؟'],
    [1, 'Would you mind if we pushed it back to next Thursday?', 'ئایا قەیدی نییە ئەگەر دوایبخەین بۆ پێنجشەممەی داهاتوو؟'],
    [0, 'That should be fine, as long as the quality is there.', 'ئەوە باشە، بە مەرجێک کوالیتییەکەی هەبێت.'],
    [1, 'Absolutely. It might be worth adding a short summary for the board, too.', 'بێگومان. لەوانەیە شایەنی ئەوە بێت پوختەیەکی کورتیش بۆ ئەنجومەنەکە زیاد بکەین.'],
    [0, 'Good thinking. I appreciate you raising this early.', 'بیرکردنەوەیەکی باشە. سوپاسی ئەوە دەکەم کە زوو باست کرد.']
  ],
  p: [['I was wondering if...', 'دەمویست بزانم ئایا...'], ['Would you mind...?', 'قەیدی نییە ئەگەر...؟'],
      ['With all due respect...', 'بە هەموو ڕێزێکەوە...'], ['I\'m afraid I have to disagree.', 'بەداخەوە دەبێت ناکۆک بم.'], ['If it\'s not too much trouble...', 'ئەگەر زەحمەت نەبێت...']],
  w: [['ambitious', 'بەرز / زیادەڕۆیانە (ئامانج)', '🏔️'], ['suggest', 'پێشنیارکردن', '💡'], ['push back', 'دواخستن', '⏩'], ['as long as', 'بە مەرجێک', '🔗'],
      ['worth', 'شایەن', '💎'], ['board', 'ئەنجومەن', '🏛️'], ['raise', 'باسکردن / هێنانە ئاراوە', '🙋'], ['appreciate', 'بەرزنرخاندن', '🙏']]
},
{ id: 'c2-6', level: 'C2', icon: '💼', title: 'داوای زیادکردنی مووچە', who: ['Boss', 'Shko'],
  tip: 'لە دانوستانی مووچەدا بە ئەنجام و ژمارە قسە بکە، نەک بە هەست: I\'ve increased sales by 20%.',
  d: [
    [1, 'Thanks for making time. I\'d like to discuss my compensation.', 'سوپاس کە کاتت تەرخان کرد. دەمەوێت باسی مووچەکەم بکەم.'],
    [0, 'Sure, go ahead.', 'بێگومان، فەرموو.'],
    [1, 'Over the past year, I\'ve taken on two major clients and increased revenue by twenty percent.', 'لە ساڵی ڕابردوودا، دوو کڕیاری گەورەم وەرگرتووە و داهاتم بە ڕێژەی بیست لە سەد زیاد کردووە.'],
    [0, 'Your results have been impressive, no doubt about that.', 'ئەنجامەکانت سەرنجڕاکێش بوون، هیچ گومانی تێدا نییە.'],
    [1, 'Based on that and market rates, I believe a fifteen percent raise is fair.', 'لەسەر بنەمای ئەوە و نرخی بازاڕ، پێموایە زیادکردنی پانزە لە سەد دادپەروەرانەیە.'],
    [0, 'That\'s a big jump. Budgets are tight this year.', 'ئەوە بازدانێکی گەورەیە. بودجە ئەمساڵ تەنگە.'],
    [1, 'I understand. Would you be open to a smaller raise now and a review in six months?', 'تێدەگەم. ئامادەیت بە زیادکردنێکی کەمتر ئێستا و پێداچوونەوەیەک دوای شەش مانگ؟'],
    [0, 'That\'s reasonable. Let me run it by HR and get back to you this week.', 'ئەوە لۆژیکییە. با لەگەڵ بەشی کارگێڕی باسی بکەم و ئەم هەفتەیە وەڵامت دەدەمەوە.']
  ],
  p: [['I\'d like to discuss my salary.', 'دەمەوێت باسی مووچەکەم بکەم.'], ['Let the numbers speak for themselves.', 'با ژمارەکان خۆیان قسە بکەن.'],
      ['I\'m open to discussing other benefits.', 'ئامادەم باسی سوودەکانی تریش بکەم.'], ['That\'s a fair compromise.', 'ئەوە ڕێککەوتنێکی دادپەروەرانەیە.'], ['Let me run it by my team.', 'با لەگەڵ تیمەکەم باسی بکەم.']],
  w: [['compensation', 'مووچە و پاداشت', '💰'], ['revenue', 'داهات', '📈'], ['raise', 'زیادکردنی مووچە', '⬆️'], ['market rate', 'نرخی بازاڕ', '📊'],
      ['budget', 'بودجە', '🧾'], ['tight', 'تەنگ / سنووردار', '🔒'], ['reasonable', 'لۆژیکی / گونجاو', '👌'], ['benefits', 'سوود و ئیمتیازات', '🎁']]
}
);
// keep units grouped by level in course order
window.UNITS.sort((a, b) => (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(a.level) - ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(b.level)) || a.id.localeCompare(b.id));
