import { BilingualText } from '../types/heritage';

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
  sourceSiteId: string;
  sourceName: string;
}

export const MINYA_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-east-pyramid',
    question: {
      ar: 'أيّ موقع في محافظة المنيا يضم الهرم المصري القديم الوحيد المبني على الضفة الشرقية لنهر النيل؟',
      en: 'Which site in Minya holds Egypt’s only ancient step pyramid built on the eastern bank of the Nile?',
    },
    options: [
      { ar: 'بني حسن', en: 'Beni Hasan' },
      { ar: 'زاوية سلطان (زاوية الميتين)', en: 'Zawyet Sultan (Zawyet el-Maiyitin)' },
      { ar: 'الأشمونين', en: 'El-Ashmunein' },
      { ar: 'دير البرشا', en: 'Deir el-Bersha' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'يضم موقع زاوية سلطان هرماً مدرجاً صغيراً من الأسرة الثالثة يُعد الهرم الوحيد في مصر القديمة المقام على الضفة الشرقية للنيل.',
      en: 'Zawyet Sultan preserves a small 3rd-Dynasty step pyramid, uniquely situated on the Nile’s eastern bank.',
    },
    sourceSiteId: 'zawyet-sultan',
    sourceName: 'Zawyet el-Maiyitin Record',
  },
  {
    id: 'q-etymology',
    question: {
      ar: 'ما الاسم المصري القديم الذي يُنسب إليه أصل كلمة «المنيا»؟',
      en: 'Which ancient Egyptian name is traced as the origin of the modern name “Minya”?',
    },
    options: [
      { ar: 'أخت آتون', en: 'Akhetaten' },
      { ar: 'منعت خوفو', en: "Men'at Khufu" },
      { ar: 'خمونو', en: 'Khmun' },
      { ar: 'بر مجد', en: 'Pr-Medjed' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'يعود اسم المنيا إلى التسمية القديمة «منعت خوفو» المذكورة في نقوش بني حسن، وتطورت عبر القبطية (موني) إلى الاسم العربي الحديث.',
      en: 'The name evolves from ancient Egyptian “Men’at Khufu” attested at Beni Hasan, passing through Coptic “Mony” into Arabic.',
    },
    sourceSiteId: 'beni-hasan',
    sourceName: 'Minya Governorate Portal',
  },
  {
    id: 'q-hadrian',
    question: {
      ar: 'من أسس مدينة أنطينوبوليس (الشيخ عبادة) على الضفة الشرقية للنيل عام 130 م.؟',
      en: 'Who founded the planned Roman city of Antinoopolis (Sheikh ‘Ibada) in 130 CE?',
    },
    options: [
      { ar: 'الملكة حتشبسوت', en: 'Queen Hatshepsut' },
      { ar: 'الإمبراطور هادريان', en: 'Emperor Hadrian' },
      { ar: 'فيليب أرهيدايوس', en: 'Philip Arrhidaeus' },
      { ar: 'الملك أمنحتب الثالث', en: 'Amenhotep III' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'أسس الإمبراطور الروماني هادريان مدينة أنطينوبوليس عام 130 م. تخليداً لذكرى أنطينوس بتخطيط شوارع متعامدة وأروقة ذات أعمدة.',
      en: 'Emperor Hadrian established Antinoopolis in 130 CE to honor Antinous, laying out orthogonal colonnaded avenues.',
    },
    sourceSiteId: 'antinoopolis',
    sourceName: 'University of Padua',
  },
  {
    id: 'q-papyri',
    question: {
      ar: 'بأي اكتشاف عالمي اشتهرت تلال البهنسا (أوكسيرينخوس القديمة)؟',
      en: 'For what globally famous discovery are the ancient mounds of El-Bahnasa (Oxyrhynchus) renowned?',
    },
    options: [
      { ar: 'برديات أوكسيرينخوس الأدبية والإدارية', en: 'The Oxyrhynchus Papyri archive' },
      { ar: 'نقل تمثال تحوتي حتب الضخم', en: 'Colossal statue transport relief' },
      { ar: 'مقبرة بيتوزيريس', en: 'Tomb of Petosiris' },
      { ar: 'لوحة حدود إخناتون الغربية', en: 'Akhenaten’s western boundary stela' },
    ],
    correctIndex: 0,
    explanation: {
      ar: 'حفظت البيئة الصحراوية الجافة في أوكسيرينخوس آلاف البرديات اليونانية واللاتينية والقبطية التي تُعد كنزاً لدراسة العالم الكلاسيكي.',
      en: 'The arid desert mounds of Oxyrhynchus yielded thousands of literary, administrative, and religious papyri.',
    },
    sourceSiteId: 'el-bahnasa',
    sourceName: 'Getty Research Institute',
  },
  {
    id: 'q-petosiris',
    question: {
      ar: 'أين تقع مقبرة بيتوزيريس التي تمزج بين النقوش المصرية والجماليات الإغريقية؟',
      en: 'Where is the Tomb of Petosiris—famous for blending Egyptian and Greek styles—located?',
    },
    options: [
      { ar: 'تل العمارنة', en: 'Tell el-Amarna' },
      { ar: 'تونا الجبل', en: 'Tuna el-Gebel' },
      { ar: 'إسطبل عنتر', en: 'Speos Artemidos' },
      { ar: 'مقابر فريزر', en: 'Fraser Tombs' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'تقع مقبرة بيتوزيريس، كبير كهنة تحوت، في جبّانة تونا الجبل الغربية، وتعد من أبرز شواهد التقاء الفن المصري بالإغريقي في العصر البطلمي.',
      en: 'The temple-shaped tomb of Petosiris stands in the necropolis of Tuna el-Gebel, fusing classical Greek forms with Egyptian ritual.',
    },
    sourceSiteId: 'tuna-el-gebel',
    sourceName: 'German Archaeological Institute',
  },
  {
    id: 'q-statue-sledge',
    question: {
      ar: 'أي مقبرة في دير البرشا خلدت مشهد نقل تمثال ضخم على زحافة خشبية؟',
      en: 'Which tomb at Deir el-Bersha preserves the famed relief of workers hauling a colossal statue on a sledge?',
    },
    options: [
      { ar: 'مقبرة خنوم حتب الثاني', en: 'Tomb of Khnumhotep II' },
      { ar: 'مقبرة تحوتي حتب', en: 'Tomb of Djehutihotep' },
      { ar: 'مقبرة باقت الثالث', en: 'Tomb of Baqet III' },
      { ar: 'مقبرة خيتي', en: 'Tomb of Khety' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'تُعرف مقبرة تحوتي حتب من الدولة الوسطى في دير البرشا بمشهدها الشهير الذي يوضح طريقة سحب التماثيل الحجرية العملاقة.',
      en: 'The Middle Kingdom tomb of Djehutihotep at Deir el-Bersha features the iconic relief of transporting a colossal seated statue.',
    },
    sourceSiteId: 'deir-el-bersha',
    sourceName: 'KU Leuven',
  },
  {
    id: 'q-pakhet',
    question: {
      ar: 'لأي إلهة خُصص معبد إسطبل عنتر (سبيوس أرتيميدوس) الذي بدأته الملكة حتشبسوت؟',
      en: 'To which deity was the rock-cut temple of Speos Artemidos (Stabl Antar) dedicated?',
    },
    options: [
      { ar: 'الإلهة باخت (اللبؤة)', en: 'Pakhet (the lioness goddess)' },
      { ar: 'الإله تحوت', en: 'Thoth' },
      { ar: 'الإلهة حتحور', en: 'Hathor' },
      { ar: 'الإله آتون', en: 'Aten' },
    ],
    correctIndex: 0,
    explanation: {
      ar: 'خُصص معبد إسطبل عنتر الصخري للإلهة اللبؤة باخت، ويحمل واجهته نقشاً تاريخياً للملكة حتشبسوت.',
      en: 'Speos Artemidos is a subterranean temple dedicated to the desert lioness goddess Pakhet, initiated under Hatshepsut.',
    },
    sourceSiteId: 'speos-artemidos',
    sourceName: 'Minya Governorate Portal',
  },
  {
    id: 'q-mallawi',
    question: {
      ar: 'في أي عام افتُتح متحف ملوي لأول مرة لعرض آثار مصر الوسطى؟',
      en: 'In what year did Mallawi Museum originally open to display Middle Egypt’s antiquities?',
    },
    options: [
      { ar: '1952', en: '1952' },
      { ar: '1963', en: '1963' },
      { ar: '1979', en: '1979' },
      { ar: '2001', en: '2001' },
    ],
    correctIndex: 1,
    explanation: {
      ar: 'افتُتح متحف ملوي عام 1963 ليضم كنوز تونا الجبل والأشمونين، وأُعيد افتتاحه لاحقاً بعد استعادة الغالبية العظمى من مقتنياته المنهوبة عام 2013.',
      en: 'Mallawi Museum opened in 1963 and later reopened following an extraordinary recovery of artifacts after the 2013 looting.',
    },
    sourceSiteId: 'mallawi-museum',
    sourceName: 'UNESCO',
  },
];
