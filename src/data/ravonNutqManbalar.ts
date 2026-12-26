// Asl maqola havolalari; Tayanch sharhi qisqa va original, maqolaning to'liq nusxasi emas.
export type NutqManba = { nom: string; url: string; title: string; summary: string; question: string; sana?: string };
type Juft = { uz: NutqManba; en: NutqManba };
export const nutqManbalar: Record<string, Juft> = {
  ruhiyat: {
    uz: {nom:'UNICEF Oʻzbekiston',url:'https://www.unicef.org/uzbekistan/uz/stories/internetda-ruhiy-salomatlikni-yaxshilashning-5-ta-usuli',title:'Internet va ruhiy farovonlik',summary:'UNICEF ijtimoiy tarmoqlardagi tajribalarimiz va farovonligimiz orasidagi bogʻliqlik haqida yozadi. Maqolada internetdan ongli foydalanish masalasi koʻtariladi.',question:'Internetdan foydalanish odatlaringizda nimani oʻzgartirishni istardingiz?'},
    en: {nom:'UNICEF',url:'https://www.unicef.org/parenting/child-care/how-support-your-teen-during-stressful-times',title:'Supporting young people through stress',summary:'UNICEF highlights listening, achievable routines and collaborative problem-solving as ways families can support teenagers through difficult experiences.',question:'What makes a conversation feel supportive rather than judgmental?'},
  },
  grant: {
    uz: {nom:'Oliy taʼlim vazirligi',url:'https://gov.uz/oz/edu/news/view/207779',title:'Vengriyada oʻqishga yoʻl olgan stipendiatlar',summary:'Vazirlik 2026/2027 oʻquv yili uchun tanlangan stipendiatlar bilan uchrashuv haqida xabar berdi. Tadbir xorijda oʻqish va kelajakdagi hamkorlik masalalariga bagʻishlandi. Bu avvalgi qabul davri haqidagi xabar.',question:'Xorijda taʼlim olgan yoshlar mamlakatiga qanday hissa qoʻshishi mumkin?',sana:'2026-08-18'},
    en: {nom:'British Council · Study UK',url:'https://study-uk.britishcouncil.org/blog/six-top-tips-applying-uk-scholarship',title:'Preparing a stronger scholarship application',summary:'The guide encourages applicants to research funding, check whether they qualify, plan ahead and seek constructive feedback on their application.',question:'What would you look for before choosing a scholarship programme?'},
  },
  muhandislik: {
    uz: {nom:'Qurilish vazirligi',url:'https://gov.uz/oz/mc/news/view/136104',title:'BIM: raqamli loyihalash amaliyoti',summary:'Vazirlik shaharsozlik loyihalash tashkilotidagi BIM oʻquv dasturi haqida xabar berdi. Mashgʻulotlar raqamli model va loyiha maʼlumotlaridan foydalanishga qaratilgan.',question:'Raqamli model muhandisga qanday yordam berishi mumkin?'},
    en: {nom:'American Society of Civil Engineers',url:'https://www.asce.org/publications-and-news/civil-engineering-source/article/2025/12/02/digital-twins-of-bridges-and-tunnels-poised-to-transform-life-cycle-maintenance',title:'Digital twins for bridge and tunnel maintenance',summary:'ASCE discusses a literature review on virtual infrastructure models that incorporate monitoring information and can inform decisions about maintenance.',question:'How could a digital twin change the way engineers inspect infrastructure?',sana:'2025-12-02'},
  },
  ai: {
    uz: {nom:'Raqamli texnologiyalar vazirligi',url:'https://digital.gov.uz/oz/digital/news/view/235549',title:'Yoshlar uchun raqamli taʼlim imkoniyatlari',summary:'Rasmiy xabarda raqamli koʻnikmalar va AI taʼlimiga oid loyihalarni kengaytirish rejalari bayon etilgan.',question:'Sunʼiy intellektni oʻrganishda nazariya va amaliyot qanday muvozanatlashishi kerak?'},
    en: {nom:'UNESCO',url:'https://www.unesco.org/en/articles/learning-think-ai-era',title:'Critical thinking in the AI era',summary:'An education researcher examines the relationship between generative AI and learning, emphasizing the continuing importance of human reasoning.',question:'How can a student use AI without giving up independent thinking?',sana:'2026-04-02'},
  },
  dunyo: {
    uz: {nom:'BMT Oʻzbekiston',url:'https://uzbekistan.un.org/uz/311935-bmt-va-o%E2%80%98zbekiston-millionlab-insonlar-hayotini-yaxshilash-yo%E2%80%98lida',title:'Oʻzbekiston va BMT hamkorligi',summary:'BMT hamda Oʻzbekistonning hamkorlik natijalariga bagʻishlangan hisobot taʼlim, ijtimoiy xizmatlar va ekologik tashabbuslar haqida maʼlumot beradi.',question:'Xalqaro hamkorlikning qaysi yoʻnalishi siz uchun eng muhim va nega?',sana:'2026-03-16'},
    en: {nom:'United Nations Academic Impact',url:'https://www.un.org/en/academic-impact/urban-resilience-changing-climate',title:'Building climate-resilient cities',summary:'UN Academic Impact presents university projects that combine urban design, environmental research and community participation to prepare cities for climate risks.',question:'What should a city prioritize when preparing for extreme weather?'},
  },
  rivojlanish: {
    uz: {nom:'Yoshlar ishlari agentligi',url:'https://gov.uz/oz/yoshlar/news/view/234368',title:'Oʻqish imkoniyatlari va mutolaa',summary:'Agentlik kutubxonalar, kitobxonlik tanlovlari va mutolaa imkoniyatlarini kengaytirish bo‘yicha olib borilayotgan ishlarni tasvirlaydi.',question:'Kitob oʻqish odatini shakllantirish uchun qanday muhit kerak?',sana:'2026-10-17'},
    en: {nom:'UNC Chapel Hill Learning Center',url:'https://learningcenter.unc.edu/tips-and-tools/studying-101-study-smarter-not-harder/',title:'Study smarter through active learning',summary:'This university handout contrasts passive review with active learning methods, including explaining concepts aloud, creating questions and connecting ideas to examples.',question:'How would you use active learning in your own speaking routine?'},
  },
  biznes: {
    uz: {nom:'Yoshlar ishlari agentligi',url:'https://gov.uz/oz/yoshlar/news/view/136779',title:'Yosh tadbirkorlar uchun imkoniyatlar',summary:'2026-yilgi muloqotda yoshlarning loyihalarini rivojlantirish uchun biznes inkubatorlari va tadbirkorlik boʻyicha taʼlim dasturlari rejalashtirilgani bayon etilgan.',question:'Yangi startap egasiga qaysi bilim yoki koʻnikma birinchi navbatda kerak?',sana:'2026-02-24'},
    en: {nom:'MIT Sloan',url:'https://mitsloan.mit.edu/ideas-made-to-matter/ai-tool-helped-me-define-a-target-customer-my-startup',title:'Finding a target customer for a startup',summary:'MIT Sloan describes an entrepreneur’s experience using a tool informed by a structured entrepreneurship framework to clarify the market he wanted to serve.',question:'Who is your product’s first ideal customer, and what problem do they have?',sana:'2026-02-25'},
  },
};
