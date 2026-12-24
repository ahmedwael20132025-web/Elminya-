import {
  HistoricalFact,
  HistoricalStory,
  MediaResource,
  SourceEntry,
} from '../types/heritage';
import { REAL_WIKIMEDIA_PHOTOS } from './assets';

export const HISTORICAL_STORIES: HistoricalStory[] = [
  {
    id: 'story-oryx-nome',
    era: 'pharaonic',
    title: {
      ar: 'رسوم الصخر الحي: كيف وثّق حكام بني حسن الحياة اليومية؟',
      en: 'Carved in Limestone: Daily Life Inside Beni Hasan',
    },
    subtitle: {
      ar: 'رحلة بين مقابر الدولة الوسطى المطلة على شرق النيل',
      en: 'A close reading of Middle Kingdom nomarch tombs overlooking the Nile',
    },
    readTime: { ar: 'قراءة 4 دقائق', en: '4 min read' },
    image: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    siteId: 'beni-hasan',
    chapters: [
      {
        heading: { ar: 'إقليم الوعل وسلطة الأقاليم', en: 'The Oryx Nome & Regional Power' },
        body: {
          ar: 'خلال الأسرتين الحادية عشرة والثانية عشرة، تمتع حكام الإقليم السادس عشر من مصر العليا باستقلالية ملحوظة سمحت لهم بنحت مقابر مهيبة في الجرف الجيري المطل على النيل.',
          en: 'During the 11th and 12th Dynasties, governors of the 16th Upper Egyptian nome enjoyed remarkable stature, commissioning monumental rock-cut tombs overlooking the fertile Nile floodplain.',
        },
      },
      {
        heading: { ar: 'جدران تنبض بالحركة والتجارة', en: 'Walls of Movement & Diplomacy' },
        body: {
          ar: 'تجاوزت الرسوم الجدارية الطقوس الجنائزية التقليدية لتصوّر مشاهد الصيد، والنسج، والحصاد، ومباريات المصارعة المتتابعة، ووفوداً تجارية قادمة من خارج حدود مصر.',
          en: 'Beyond funerary ritual, the painted walls preserve athletic wrestling sequences, hunting, textile weaving, harvesting, and diplomatic caravans arriving from afar.',
        },
      },
    ],
    sourceNote: {
      ar: 'المصدر: بوابة محافظة المنيا وموسوعة بريتانيكا.',
      en: 'Source: Minya Governorate Portal & Encyclopaedia Britannica.',
    },
  },
  {
    id: 'story-two-worlds-tuna',
    era: 'greco-roman',
    title: {
      ar: 'لقاء الشرق والغرب في مقبرة بيتوزيريس',
      en: 'East Meets West in the Tomb of Petosiris',
    },
    subtitle: {
      ar: 'كيف انصهرت الهوية المصرية بالجماليات الإغريقية في تونا الجبل؟',
      en: 'Where Egyptian theology fused with Greek sculptural realism',
    },
    readTime: { ar: 'قراءة 3 دقائق', en: '3 min read' },
    image: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    siteId: 'tuna-el-gebel',
    chapters: [
      {
        heading: { ar: 'كبير كهنة تحوت', en: 'High Priest of Thoth' },
        body: {
          ar: 'عاش بيتوزيريس في مطلع العصر البطلمي، وشيّد مقبرة على هيئة معبد في صحراء تونا الجبل لتكريم أسرته وحماية ذاكرة مدينة هيرموبوليس ماجنا.',
          en: 'Living at the dawn of the Ptolemaic period, Petosiris erected a temple-shaped family tomb in the western desert of Tuna el-Gebel.',
        },
      },
      {
        heading: { ar: 'معمار متفرد على حافة الصحراء', en: 'A Hybrid Monument on the Desert Edge' },
        body: {
          ar: 'بينما التزمت الغرف الداخلية بالطقوس الجنائزية المصرية الأصيلة، أظهرت نقوش الردهة الخارجية شخصيات بأزياء وتفاصيل مستلهمة من الفن اليوناني.',
          en: 'While its inner chambers retain sacred Egyptian funerary conventions, the outer vestibule reliefs introduce draped garments and naturalistic forms inspired by Greece.',
        },
      },
    ],
    sourceNote: {
      ar: 'المصدر: المعهد الألماني للآثار (iDAI.world).',
      en: 'Source: German Archaeological Institute (iDAI.world).',
    },
  },
  {
    id: 'story-mallawi-recovery',
    era: 'modern',
    title: {
      ar: 'قصة صمود: عودة مقتنيات متحف ملوي',
      en: 'A Story of Resilience: Rebuilding Mallawi Museum',
    },
    subtitle: {
      ar: 'من أزمة عام 2013 إلى استرداد المئات من القطع الأثرية',
      en: 'From the 2013 crisis to international artifact recovery',
    },
    readTime: { ar: 'قراءة 3 دقائق', en: '3 min read' },
    image: REAL_WIKIMEDIA_PHOTOS.mallawiMuseum,
    siteId: 'mallawi-museum',
    chapters: [
      {
        heading: { ar: 'ذاكرة مصر الوسطى', en: 'Memory of Middle Egypt' },
        body: {
          ar: 'منذ تأسيسه عام 1963، حفظ متحف ملوي كنوز تونا الجبل والأشمونين والمناطق المجاورة ليكون نافذة قريبة على تاريخ الإقليم.',
          en: 'Since 1963, Mallawi Museum safeguarded archaeological finds from Tuna el-Gebel, Ashmunein, and neighboring sites.',
        },
      },
      {
        heading: { ar: 'الاستعادة وإعادة الافتتاح', en: 'Recovery & Reopening' },
        body: {
          ar: 'عقب تعرّض المتحف للنهب في أغسطس 2013، أسهمت جهود وطنية وتعاون مع اليونسكو والشرطة الدولية في استرداد الغالبية العظمى من الآثار وترميمها وإعادة افتتاح القاعات.',
          en: 'Following looting in August 2013, tireless national campaigns and international cooperation with UNESCO tracked down, restored, and returned the vast majority of stolen pieces to public view.',
        },
      },
    ],
    sourceNote: {
      ar: 'المصدر: تقارير منظمة اليونسكو والمصادر المتحفية الرسمية.',
      en: 'Source: UNESCO reports and official museum records.',
    },
  },
];

export const HISTORICAL_FACTS: HistoricalFact[] = [
  {
    id: 'fact-east-pyramid',
    numberLabel: '01',
    title: { ar: 'الهرم الوحيد شرق النيل', en: 'The Only East-Bank Pyramid' },
    fact: {
      ar: 'يقع الهرم المدرج الصغير بزاوية سلطان على الضفة الشرقية لنهر النيل، بخلاف سائر أهرامات مصر القديمة المشيّدة على الضفة الغربية.',
      en: 'The small 3rd-Dynasty step pyramid at Zawyet Sultan stands uniquely on the eastern bank of the Nile, unlike Egypt’s major pyramids on the west.',
    },
    era: 'pharaonic',
    sourceName: 'Zawyet el-Maiyitin Record',
    sourceUrl: 'https://en.wikipedia.org/wiki/Zawyet_el-Maiyitin',
  },
  {
    id: 'fact-menat-khufu',
    numberLabel: '02',
    title: { ar: 'أصل اسم «المنيا»', en: 'Etymology of Minya' },
    fact: {
      ar: 'يعود اسم المنيا إلى التسمية المصرية القديمة «منعت خوفو» المذكورة في نقوش بني حسن، وتطورت عبر القبطية (موني) إلى الاسم العربي الحديث.',
      en: 'Minya’s name traces back to ancient Egyptian “Men’at Khufu” referenced at Beni Hasan, evolving through Coptic (“Mony”) into modern Arabic.',
    },
    era: 'pharaonic',
    sourceName: 'Minya Governorate',
    sourceUrl: 'https://www.minya.gov.eg',
  },
  {
    id: 'fact-oxyrhynchus',
    numberLabel: '03',
    title: { ar: 'مكتبة الرمال في البهنسا', en: 'Oxyrhynchus Papyri Archive' },
    fact: {
      ar: 'حفظت الظروف الجافة بتلال البهنسا (أوكسيرينخوس) آلاف البرديات اليونانية واللاتينية والقبطية، مما جعلها من أهم مصادر دراسة العالم الكلاسيكي.',
      en: 'The arid mounds of El-Bahnasa (Oxyrhynchus) preserved thousands of classical literary, administrative, and religious papyri.',
    },
    era: 'greco-roman',
    sourceName: 'Getty Research Institute',
    sourceUrl: 'https://www.getty.edu',
  },
  {
    id: 'fact-hadrian-130',
    numberLabel: '04',
    title: { ar: 'مدينة أسستها الذكرى (130 م.)', en: 'A City Founded in 130 CE' },
    fact: {
      ar: 'أسس الإمبراطور الروماني هادريان مدينة أنطينوبوليس (الشيخ عبادة) عام 130 م. على الضفة الشرقية تخليداً لذكرى أنطينوس.',
      en: 'Roman Emperor Hadrian founded Antinoopolis (Sheikh ‘Ibada) in 130 CE on the east bank to commemorate Antinous.',
    },
    era: 'greco-roman',
    sourceName: 'University of Padua',
    sourceUrl: 'https://www.unipd.it',
  },
  {
    id: 'fact-gabal-328',
    numberLabel: '05',
    title: { ar: 'كنيسة معلّقة منذ القرن الرابع', en: '4th-Century Cliffside Sanctuary' },
    fact: {
      ar: 'وفق التقاليد التاريخية الكنسية، شُيّدت كنيسة السيدة العذراء بجبل الطير قرابة عام 328 م. بأمر الإمبراطورة هيلانة.',
      en: 'According to historical tradition, the rock-cut Church of the Virgin Mary at Gabal el-Teir was founded around 328 CE under Empress Helena.',
    },
    era: 'coptic',
    sourceName: 'Minya Governorate',
    sourceUrl: 'https://www.minya.gov.eg',
  },
  {
    id: 'fact-mallawi-1963',
    numberLabel: '06',
    title: { ar: 'متحف افتُتح عام 1963', en: 'Mallawi Museum Recovery' },
    fact: {
      ar: 'رغم نهب أكثر من ألف قطعة أثرية من متحف ملوي في أغسطس 2013، استُعيدت الغالبية العظمى منها بجهود وطنية وتعاون دولي.',
      en: 'After over 1,000 artifacts were looted from Mallawi Museum in 2013, national and international efforts recovered the vast majority.',
    },
    era: 'modern',
    sourceName: 'UNESCO',
    sourceUrl: 'https://www.unesco.org',
  },
];

export const MEDIA_RESOURCES: MediaResource[] = [
  {
    id: 'media-egymonuments',
    title: {
      ar: 'أرشيف وزارة السياحة والآثار – مواقع المنيا',
      en: 'Ministry of Tourism & Antiquities — Minya Sites',
    },
    institution: 'egymonuments.gov.eg',
    type: 'archive',
    description: {
      ar: 'البوابة الرسمية المعتمدة للمواقع الأثرية والمتاحف المصرية ومستجدات الافتتاح والترميم.',
      en: 'Official portal for Egypt’s archaeological sites, museums, restoration announcements, and visitor notices.',
    },
    url: 'https://egymonuments.gov.eg',
  },
  {
    id: 'media-kuleuven',
    title: {
      ar: 'توثيق البعثات الأكاديمية – دير البرشا ودير أبو حنس',
      en: 'KU Leuven — Deir el-Bersha & Deir Abu Hennis Fieldwork',
    },
    institution: 'kuleuven.be',
    type: 'documentation',
    description: {
      ar: 'مواد علمية وصور مسح أثري صادرة عن البعثة الجامعية العاملة في منطقة البرشا.',
      en: 'Peer-reviewed archaeological surveys and field documentation from Middle Egypt.',
    },
    url: 'https://www.kuleuven.be',
  },
  {
    id: 'media-idai',
    title: {
      ar: 'خرائط وتوثيق المعهد الألماني للآثار – تونا الجبل',
      en: 'German Archaeological Institute — Tuna el-Gebel Archive',
    },
    institution: 'iDAI.world / dainst.org',
    type: 'virtual-guide',
    description: {
      ar: 'قواعد بيانات أثرية رقمية موثقة لجبّانة تونا الجبل وسراديبها ومقبرة بيتوزيريس.',
      en: 'Open scholarly records and archival indices documenting Tuna el-Gebel.',
    },
    url: 'https://www.dainst.org',
  },
];

export const SOURCE_REFERENCES: SourceEntry[] = [
  {
    id: 'src-minya-gov',
    category: 'official',
    title: {
      ar: 'البوابة الإلكترونية الرسمية لمحافظة المنيا',
      en: 'Minya Governorate Official Portal',
    },
    organization: 'Minya Governorate (Egypt)',
    url: 'https://www.minya.gov.eg',
    scope: {
      ar: 'بني حسن، البهنسا، جبل الطير، وتاريخ تسمية المنيا.',
      en: 'Beni Hasan, El-Bahnasa, Gabal el-Teir, and etymology of Minya.',
    },
  },
  {
    id: 'src-egymonuments',
    category: 'official',
    title: {
      ar: 'وزارة السياحة والآثار المصرية',
      en: 'Ministry of Tourism & Antiquities of Egypt',
    },
    organization: 'egymonuments.gov.eg',
    url: 'https://egymonuments.gov.eg',
    scope: {
      ar: 'البيانات الرسمية للمواقع الأثرية، المتاحف، ومقامات البهنسا الإسلامية.',
      en: 'Official archaeological records, museums, and El-Bahnasa Islamic heritage.',
    },
  },
  {
    id: 'src-unesco',
    category: 'official',
    title: {
      ar: 'منظمة اليونسكو – تقارير استعادة آثار متحف ملوي',
      en: 'UNESCO — Mallawi Museum Heritage Protection Reports',
    },
    organization: 'UNESCO',
    url: 'https://www.unesco.org',
    scope: {
      ar: 'أحداث أغسطس 2013 وجهود الحفاظ على مقتنيات متحف ملوي واستعادتها.',
      en: '2013 looting crisis and recovery documentation for Mallawi Museum.',
    },
  },
  {
    id: 'src-oxford',
    category: 'academic',
    title: {
      ar: 'أرشيف جامعة أكسفورد للدراسات المصرية القديمة',
      en: 'University of Oxford — Middle Egypt & Amarna Studies',
    },
    organization: 'University of Oxford',
    url: 'https://www.ox.ac.uk',
    scope: {
      ar: 'تل العمارنة وهيرموبوليس ماجنا (الأشمونين) ودراسات البرديات.',
      en: 'Tell el-Amarna, Hermopolis Magna (Ashmunein), and papyrological research.',
    },
  },
  {
    id: 'src-kuleuven',
    category: 'academic',
    title: {
      ar: 'جامعة لوفين الكاثوليكية – مشروع دير البرشا',
      en: 'KU Leuven — Dayr al-Barsha & Dayr Abu Hinnis Research',
    },
    organization: 'KU Leuven',
    url: 'https://www.kuleuven.be',
    scope: {
      ar: 'مقابر الدولة الوسطى بدير البرشا والمحاجر القبطية بدير أبو حنس.',
      en: 'Middle Kingdom tombs at Deir el-Bersha and Coptic quarries at Deir Abu Hennis.',
    },
  },
  {
    id: 'src-padua',
    category: 'academic',
    title: {
      ar: 'جامعة بادوفا – بعثة أنطينوبوليس',
      en: 'University of Padua — Antinoopolis Mission',
    },
    organization: 'University of Padua',
    url: 'https://www.unipd.it',
    scope: {
      ar: 'التخطيط الروماني لمدينة أنطينوبوليس (الشيخ عبادة) وآثارها البيزنطية.',
      en: 'Roman urban layout and late antique remains of Antinoopolis.',
    },
  },
  {
    id: 'src-dai',
    category: 'academic',
    title: {
      ar: 'المعهد الألماني للآثار – قاعدة بيانات تونا الجبل',
      en: 'German Archaeological Institute (iDAI.world)',
    },
    organization: 'Deutsches Archäologisches Institut',
    url: 'https://www.dainst.org',
    scope: {
      ar: 'مقبرة بيتوزيريس وسراديب الحيوانات المقدسة بتونا الجبل.',
      en: 'Tomb of Petosiris and sacred animal catacombs at Tuna el-Gebel.',
    },
  },
  {
    id: 'src-smb',
    category: 'museum',
    title: {
      ar: 'متاحف برلين الحكومية – ملف متحف إخناتون',
      en: 'Staatliche Museen zu Berlin — Akhenaten Museum Collaboration',
    },
    organization: 'Staatliche Museen zu Berlin',
    url: 'https://www.smb.museum',
    scope: {
      ar: 'سياق فترة العمارنة والتعاون المتحفي المرتبط بمتحف آتون بالمنيا.',
      en: 'Amarna period context and Akhenaten Museum curatorial collaboration.',
    },
  },
  {
    id: 'src-britannica',
    category: 'encyclopedia',
    title: {
      ar: 'موسوعة بريتانيكا – بني حسن وتاريخ مصر الوسطى',
      en: 'Encyclopaedia Britannica — Beni Hasan',
    },
    organization: 'Britannica',
    url: 'https://www.britannica.com/place/Beni-Hasan',
    scope: {
      ar: 'التصنيف التاريخي والأسرات المصرية لمقابر بني حسن.',
      en: 'Historical chronology and architectural context of Beni Hasan.',
    },
  },
  {
    id: 'src-getty',
    category: 'encyclopedia',
    title: {
      ar: 'معهد جيتي للبحوث – أوكسيرينخوس',
      en: 'Getty Research Institute — Oxyrhynchus Record',
    },
    organization: 'Getty Research Institute',
    url: 'https://www.getty.edu',
    scope: {
      ar: 'موقع البهنسا التاريخي ونطاق اكتشاف برديات أوكسيرينخوس.',
      en: 'Geographic and historical indexing for Oxyrhynchus (El-Bahnasa).',
    },
  },
  {
    id: 'src-wikimedia-commons',
    category: 'encyclopedia',
    title: {
      ar: 'ويكيميديا كومنز – أرشيف الصور الحقيقية للمنيا',
      en: 'Wikimedia Commons — Minya Field Photography Archive',
    },
    organization: 'Wikimedia Commons (CC / Public Domain)',
    url: 'https://commons.wikimedia.org/wiki/Category:Minya_Governorate',
    scope: {
      ar: 'الصور الفوتوغرافية الميدانية الحقيقية لكورنيش النيل، بني حسن، تل العمارنة، تونا الجبل، الأشمونين، البهنسا، ومتاحف المنيا.',
      en: 'Documentary field photographs of Minya Corniche, Beni Hasan, Tell el-Amarna, Tuna el-Gebel, Ashmunein, El-Bahnasa, and local museums.',
    },
  },
];
