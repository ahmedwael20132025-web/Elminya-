import { HistoricalEra } from '../types/heritage';
import { REAL_WIKIMEDIA_PHOTOS } from './assets';

export const HISTORICAL_ERAS: HistoricalEra[] = [
  {
    id: 'pharaonic',
    order: '01',
    period: {
      ar: 'ق.م. 2686 – 1069 تقريباً',
      en: 'c. 2686 – 1069 BCE',
    },
    title: {
      ar: 'الحضارة المصرية القديمة',
      en: 'Ancient Egyptian Civilization',
    },
    subtitle: {
      ar: 'من أهرامات الدولة القديمة ومقابر حكام الأقاليم إلى عاصمة آتون',
      en: 'From Old Kingdom tombs and provincial nomarchs to the horizon of Aten',
    },
    narrative: {
      ar: 'مثّلت المنيا في مصر الوسطى قلباً جغرافياً وإدارياً بين الوجهين القبلي والبحري. من مقابر فريزر وزاوية سلطان المبكرة، مروراً بروائع الدولة الوسطى المنحوتة في صخر بني حسن ودير البرشا، وصولاً إلى الثورة الفنية والدينية التي قادها إخناتون في تل العمارنة، تحفظ جبال المنيا فصولاً استثنائية من تاريخ مصر القديمة.',
      en: 'Located in Middle Egypt, Minya served as a vital bridge between Lower and Upper Egypt. From early Old Kingdom burials at the Fraser Tombs and Zawyet Sultan, through the rock-cut Middle Kingdom artistry of Beni Hasan and Deir el-Bersha, to Akhenaten’s short-lived capital at Tell el-Amarna, its limestone escarpments preserve remarkable chapters of pharaonic civilization.',
    },
    highlights: [
      {
        ar: 'مقابر حكام إقليم الوعل في بني حسن برسوم الحياة اليومية والفنون القتالية',
        en: 'Rock-cut tombs of Oryx Nome governors at Beni Hasan depicting daily life and combat',
      },
      {
        ar: 'أخت آتون (تل العمارنة): عاصمة إخناتون المخططة ولوحات الحدود الملكية',
        en: 'Akhetaten (Tell el-Amarna): Akhenaten’s planned capital and carved boundary stelae',
      },
      {
        ar: 'هرم زاوية سلطان المدرج الصغير، الهرم الوحيد الواقع شرق نهر النيل',
        en: 'The small 3rd-Dynasty step pyramid at Zawyet Sultan, uniquely on the Nile’s east bank',
      },
    ],
    image: REAL_WIKIMEDIA_PHOTOS.amarnaTemple,
    imageCaption: {
      ar: 'صورة حقيقية لبقايا معبد آتون الصغير في تل العمارنة · Wikimedia Commons',
      en: 'Real photograph of the Small Aten Temple at Tell el-Amarna · Wikimedia Commons',
    },
    bgTone: '#16110b',
    accentHex: '#c8a252',
    keySiteIds: ['beni-hasan', 'tell-el-amarna', 'deir-el-bersha', 'speos-artemidos', 'zawyet-sultan', 'fraser-tombs'],
  },
  {
    id: 'greco-roman',
    order: '02',
    period: {
      ar: '332 ق.م. – 395 م.',
      en: '332 BCE – 395 CE',
    },
    title: {
      ar: 'العصر اليوناني والروماني',
      en: 'Greco-Roman Era',
    },
    subtitle: {
      ar: 'حوار المعمار الكلاسيكي والعقيدة المصرية في المدن والجبانات الصحراوية',
      en: 'A dialogue between classical forms and Egyptian theology across desert cities',
    },
    narrative: {
      ar: 'في العصرين البطلمي والروماني، ازدهرت مدن المنيا الكبرى مثل الأشمونين (هيرموبوليس ماجنا) والبهنسا (أوكسيرينخوس) وأنطينوبوليس التي أسسها الإمبراطور هادريان عام 130 م. وفي صحراء تونا الجبل التقت النقوش الفرعونية بالتصميم الإغريقي داخل مقبرة بيتوزيريس وسراديب الطيور المقدسة.',
      en: 'Under Ptolemaic and Roman rule, Minya flourished with cosmopolitan cities including Hermopolis Magna (Ashmunein), Oxyrhynchus (El-Bahnasa), and Antinoopolis, founded by Emperor Hadrian in 130 CE. At Tuna el-Gebel, Egyptian funerary traditions merged with Greek iconography in the tomb of Petosiris and vast animal-mummy catacombs.',
    },
    highlights: [
      {
        ar: 'مقبرة بيتوزيريس وسراديب طيور أبو منجل والقرود في تونا الجبل',
        en: 'Tomb of Petosiris and subterranean ibis and baboon catacombs at Tuna el-Gebel',
      },
      {
        ar: 'برديات أوكسيرينخوس (البهنسا) التي كشفت آلاف النصوص الأدبية والإدارية',
        en: 'The Oxyrhynchus Papyri yielding thousands of literary and administrative texts',
      },
      {
        ar: 'مدينة أنطينوبوليس (الشيخ عبادة) وأعمدة الأشمونين اليونانية الرومانية',
        en: 'Hadrian’s planned city of Antinoopolis and the classical portico of Ashmunein',
      },
    ],
    image: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    imageCaption: {
      ar: 'صورة حقيقية لمقبرة بيتوزيريس في تونا الجبل · Wikimedia Commons',
      en: 'Real photograph of the Tomb of Petosiris at Tuna el-Gebel · Wikimedia Commons',
    },
    bgTone: '#12110f',
    accentHex: '#d4b46c',
    keySiteIds: ['tuna-el-gebel', 'ashmunein', 'el-bahnasa', 'antinoopolis'],
  },
  {
    id: 'coptic',
    order: '03',
    period: {
      ar: 'القرن الأول – السابع الميلادي واستمرار حي',
      en: '1st – 7th Century CE & Living Heritage',
    },
    title: {
      ar: 'العصر القبطي',
      en: 'Coptic Era',
    },
    subtitle: {
      ar: 'مسار العائلة المقدسة وأديرة الجبال المنحوتة في الصخر',
      en: 'The Holy Family route and cliffside rock-cut monastic sanctuaries',
    },
    narrative: {
      ar: 'تحمل محافظة المنيا مكانة روحية وتاريخية عميقة في التراث المسيحي المصري؛ إذ يُنسب إلى جبل الطير ودير العذراء بسمالوط ودير أبو حنس احتضان محطات وملاجئ أثرية ترتبط بالتقاليد القبطية عن رحلة العائلة المقدسة، مع كنائس منحوتة في الصخر ومجمع أديرة ممتد على ضفاف النيل.',
      en: 'Minya holds deep spiritual resonance within Egypt’s Christian heritage. Mountain sites such as Gabal el-Teir near Samalut and the cliffside quarries of Deir Abu Hennis preserve early rock-cut churches and monastic traditions associated with the Holy Family’s journey into Egypt.',
    },
    highlights: [
      {
        ar: 'كنيسة السيدة العذراء بجبل الطير، المؤسَّسة وفق التقاليد التاريخية عام 328 م.',
        en: 'Church of the Virgin Mary at Gabal el-Teir, traditionally dated to 328 CE',
      },
      {
        ar: 'محاجر وكنائس دير أبو حنس الصخرية المطلة على الضفة الشرقية للنيل',
        en: 'Ancient limestone quarries and cave churches at Deir Abu Hennis on the east bank',
      },
      {
        ar: 'استمرارية الاحتفالات الشعبية والتراث المعماري القبطي حتى اليوم',
        en: 'Living pilgrimage traditions and continuous architectural stewardship',
      },
    ],
    image: REAL_WIKIMEDIA_PHOTOS.deirAdraChurch,
    imageCaption: {
      ar: 'صورة حقيقية لكنيسة السيدة العذراء بدير جبل الطير بسمالوط · Wikimedia Commons',
      en: 'Real photograph of the Church of the Virgin Mary at Deir Gabal el-Teir · Wikimedia Commons',
    },
    bgTone: '#11100e',
    accentHex: '#c9a969',
    keySiteIds: ['gabal-el-teir', 'deir-abu-hennis'],
  },
  {
    id: 'islamic',
    order: '04',
    period: {
      ar: '641 – 1805 م.',
      en: '641 – 1805 CE',
    },
    title: {
      ar: 'العصر الإسلامي',
      en: 'Islamic Era',
    },
    subtitle: {
      ar: 'قباب البهنسا ومشاهدها الفاطمية وتواصل التراث الديني والمعماري',
      en: 'Domes of El-Bahnasa, Fatimid mosques, and centuries of sacred continuity',
    },
    narrative: {
      ar: 'شهدت المنيا عقب الفتح الإسلامي تحولات عمرانية وثقافية بارزة، وتبرز البهنسا كإحدى أهم محطات التراث الإسلامي في مصر الوسطى بما تضمه من مقامات ومساجد تاريخية وقباب متجاورة مع طبقات المدينة اليونانية والرومانية القديمة، كما حافظت قرى المحافظة ومدنها على نسيجها التاريخي والزراعي العريق.',
      en: 'Following the Islamic arrival in 641 CE, Minya became a major center of faith and scholarship in Middle Egypt. El-Bahnasa stands out for its historic Fatimid-era mosque, domed shrines, and early companion memorials rising beside the mounds of ancient Oxyrhynchus.',
    },
    highlights: [
      {
        ar: 'مسجد سيدي الحسن الصالح الفاطمي ومقامات البهنسا التاريخية',
        en: 'The Fatimid-era Sayyid al-Hasan al-Salih Mosque and historic shrines of El-Bahnasa',
      },
      {
        ar: 'مقابر البهنسا وأضرحتها المرتبطة بذاكرة الفتح الإسلامي المبكر في مصر الوسطى',
        en: 'Memorial shrines in El-Bahnasa linked to the early Islamic period in Middle Egypt',
      },
      {
        ar: 'المقابر الإسلامية البيضاء في زاوية سلطان المتجاورة مع آثار الدولة القديمة',
        en: 'The expansive white-domed historic cemetery at Zawyet Sultan beside older antiquities',
      },
    ],
    image: REAL_WIKIMEDIA_PHOTOS.bahnasaOsireion,
    imageCaption: {
      ar: 'صورة حقيقية من موقع البهنسا (أوكسيرينخوس) الأثري · Wikimedia Commons',
      en: 'Real photograph from the archaeological site of El-Bahnasa (Oxyrhynchus) · Wikimedia Commons',
    },
    bgTone: '#13100d',
    accentHex: '#b9934c',
    keySiteIds: ['el-bahnasa', 'zawyet-sultan', 'taha-el-amida'],
  },
  {
    id: 'modern',
    order: '05',
    period: {
      ar: 'القرن التاسع عشر – الحاضر',
      en: '19th Century – Present',
    },
    title: {
      ar: 'التراث الحديث والمتاحف',
      en: 'Modern Heritage & Museums',
    },
    subtitle: {
      ar: 'حفظ الذاكرة الأثرية، صمود متحف ملوي، وصرح متحف آتون على ضفة النيل',
      en: 'Archaeological preservation, Mallawi Museum’s recovery, and the Aten Museum',
    },
    narrative: {
      ar: 'في العصر الحديث أصبحت المنيا مركزاً للبحث الأثري والثقافي، ومسقط رأس عميد الأدب العربي الدكتور طه حسين. ويعكس افتتاح متحف ملوي عام 1963 واستعادة مقتنياته وإعادة افتتاحه بعد أحداث 2013، إلى جانب مشروع متحف إخناتون (آتون) الهرمي على شرق النيل، التزاماً مستمراً بحماية التراث وتقديمه للعالم.',
      en: 'In modern times, Minya evolved into a hub of Egyptian letters and archaeology—the birthplace of Taha Hussein, the Dean of Arabic Literature. The resilience of Mallawi Museum, founded in 1963 and reopened after meticulous artifact recovery following 2013, alongside the monumental pyramid-inspired Aten Museum overlooking the Nile, reflects Egypt’s enduring dedication to heritage preservation.',
    },
    highlights: [
      {
        ar: 'متحف ملوي (1963): قصة استعادة المئات من القطع الأثرية وإعادة الافتتاح',
        en: 'Mallawi Museum (1963): remarkable recovery and restoration of Middle Egypt artifacts',
      },
      {
        ar: 'متحف إخناتون (آتون): مشروع ثقافي معماري مخصص لفترة العمارنة',
        en: 'Akhenaten (Aten) Museum: monumental architectural landmark dedicated to the Amarna era',
      },
      {
        ar: 'منارة ثقافية وإرث أدبي متجدد يربط الماضي بالبحث العلمي المعاصر',
        en: 'A vibrant modern cultural corridor connecting antiquity with contemporary scholarship',
      },
    ],
    image: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    imageCaption: {
      ar: 'صورة حقيقية لمتحف إخناتون (آتون) على ضفة النيل بالمنيا · Wikimedia Commons',
      en: 'Real photograph of the Akhenaten (Aten) Museum beside the Nile in Minya · Wikimedia Commons',
    },
    bgTone: '#0f0e0c',
    accentHex: '#e2c275',
    keySiteIds: ['mallawi-museum', 'akhenaten-museum', 'taha-el-amida'],
  },
];
