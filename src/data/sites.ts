import { ArchaeologicalSite } from '../types/heritage';
import { REAL_WIKIMEDIA_PHOTOS } from './assets';

export const ARCHAEOLOGICAL_SITES: ArchaeologicalSite[] = [
  {
    id: 'beni-hasan',
    name: { ar: 'بني حسن', en: 'Beni Hasan' },
    ancientName: { ar: 'منعت خوفو (المقابر الصخرية)', en: "Men'at Khufu Necropolis" },
    era: 'pharaonic',
    periodLabel: {
      ar: 'الدولة الوسطى (الأسرتان الحادية عشرة والثانية عشرة)',
      en: 'Middle Kingdom (11th & 12th Dynasties)',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، جنوب مدينة المنيا',
      en: 'East bank of the Nile, south of Minya city',
    },
    bank: 'east',
    coordinates: {
      lat: 27.9345,
      lng: 30.8836,
      label: '27.9345° N, 30.8836° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    imageCaption: {
      ar: 'صورة حقيقية لمقابر بني حسن الصخرية المطلة على وادي النيل · Wikimedia Commons',
      en: 'Real photograph of the rock-cut tombs at Beni Hasan · Wikimedia Commons',
    },
    summary: {
      ar: 'جبّانة صخرية بارزة تضم مقابر حكام إقليم الوعل (الإقليم السادس عشر من أقاليم مصر العليا) برسوم نادرة للحياة اليومية.',
      en: 'A cliffside cemetery of rock-cut tombs belonging to governors of the Oryx Nome, famed for vivid painted scenes of daily life.',
    },
    story: {
      ar: 'نُحتت مقابر بني حسن في الحجر الجيري المطل على وادي النيل لتخلّد حكام الإقليم وكبار المسؤولين خلال الدولة الوسطى. تميزت واجهاتها بأعمدة متعددة الأضلاع، وجدرانها الداخلية برسوم دقيقة للصيد، والزراعة، والحرف، والتدريب العسكري والمصارعة، ووفود أجنبية قادمة للتجارة.',
      en: 'Carved high into the limestone escarpment overlooking the Nile Valley, the tombs of Beni Hasan commemorate powerful regional governors (nomarchs) of the Middle Kingdom. Their painted walls document wrestling holds, hunting, crafts, agriculture, military drills, and diplomatic processions arriving in Middle Egypt.',
    },
    discoveries: [
      {
        ar: 'مشاهد موثقة لألعاب رياضية وتقنيات مصارعة وتدريب قتالي على جدران المقابر',
        en: 'Extensive painted sequences of athletic wrestling and military training scenes',
      },
      {
        ar: 'مناظر وفود آسيوية قادمة بالتجارة والأصباغ في مقبرة خنوم حتب الثاني',
        en: 'Iconic depiction of a traveling Asiatic delegation in the tomb of Khnumhotep II',
      },
      {
        ar: 'نماذج مبكرة من الأعمدة المضلّعة المنحوتة في الصخر الحي',
        en: 'Early architectural fluted rock-cut columns foreshadowing later classical forms',
      },
    ],
    monuments: [
      { ar: 'مقبرة خنوم حتب الثاني', en: 'Tomb of Khnumhotep II' },
      { ar: 'مقبرة أمنمحات (أمني)', en: 'Tomb of Amenemhat (Ameny)' },
      { ar: 'مقبرة باقت الثالث', en: 'Tomb of Baqet III' },
      { ar: 'مقبرة خيتي', en: 'Tomb of Khety' },
    ],
    visitingInfo: {
      ar: 'لا ننشر أسعار تذاكر أو مواعيد ثابتة غير محدثة. يُنصح بالتحقق من المواعيد الرسمية الحالية ورسوم الدخول عبر وزارة السياحة والآثار أو محافظة المنيا قبل الزيارة.',
      en: 'Admission fees and opening hours are not hardcoded here to prevent outdated data. Please verify current official schedules through Egypt’s Ministry of Tourism & Antiquities or Minya Governorate prior to visiting.',
    },
    category: 'necropolis',
    featured: true,
    references: [
      {
        title: { ar: 'صفحة بني حسن – بوابة محافظة المنيا الرسمية', en: 'Beni Hasan — Minya Governorate Official Portal' },
        institution: 'Minya Governorate',
        url: 'https://www.minya.gov.eg',
      },
      {
        title: { ar: 'موسوعة بريتانيكا – بني حسن', en: 'Beni Hasan — Encyclopaedia Britannica' },
        institution: 'Britannica',
        url: 'https://www.britannica.com/place/Beni-Hasan',
      },
    ],
  },
  {
    id: 'tell-el-amarna',
    name: { ar: 'تل العمارنة', en: 'Tell el-Amarna' },
    ancientName: { ar: 'أخت آتون (أفق آتون)', en: 'Akhetaten (Horizon of the Aten)' },
    era: 'pharaonic',
    periodLabel: {
      ar: 'الدولة الحديثة (الأسرة الثامنة عشرة)',
      en: 'New Kingdom (18th Dynasty)',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، جنوب مركز ملوي',
      en: 'East bank of the Nile, south of Mallawi',
    },
    bank: 'east',
    coordinates: {
      lat: 27.6575,
      lng: 30.9099,
      label: '27.6575° N, 30.9099° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.amarnaTemple,
    imageCaption: {
      ar: 'صورة حقيقية لبقايا معبد آتون الصغير في تل العمارنة · Wikimedia Commons',
      en: 'Real photograph of the Small Aten Temple at Tell el-Amarna · Wikimedia Commons',
    },
    summary: {
      ar: 'بقايا العاصمة الملكية الفريدة التي شيّدها الفرعون إخناتون لعبادة الإله آتون، وتضم قصوراً ومقابر ملكية ولوحات حدود.',
      en: 'The sprawling ruins of Akhetaten, the short-lived royal capital founded by Pharaoh Akhenaten and dedicated to the Aten.',
    },
    story: {
      ar: 'اختار الملك أمنحتب الرابع (إخناتون) هذه السهل الصحراوي المحاط بالجبال ليكون عاصمة جديدة لمصر بعيداً عن طيبة، وأطلق عليها «أخت آتون». امتدت المدينة المخططة على مساحة واسعة ضمت القصور الكبرى، والمعبد الكبير، وقرية العمال، والمقابر الصخرية للنبلاء، ولوحات الحدود المنحوتة في الصخر لتحديد نطاق المدينة المقدسة.',
      en: 'Pharaoh Akhenaten founded Akhetaten in a pristine crescent plain ringed by limestone cliffs as the capital of his religious and artistic revolution. Though inhabited briefly, its preserved archaeological footprint includes palaces, temples, a Workmen’s Village, elite cliff tombs, royal burial chambers, and carved Boundary Stelae.',
    },
    discoveries: [
      {
        ar: 'تخطيط عمراني كامل لمدينة مصرية قديمة لم تُبنَ فوقها مدينة حديثة كثيفة',
        en: 'Rare preserved urban plan of an ancient Egyptian capital',
      },
      {
        ar: 'لوحات الحدود الملكية المنحوتة في الجبال المحيطة شرقاً وغرباً',
        en: 'Boundary Stelae carved into surrounding limestone cliffs',
      },
      {
        ar: 'المقابر الملكية ومقابر النبلاء التي توثق فن العمارنة المتفرد',
        en: 'Royal and nobles’ tombs illustrating the distinctive Amarna artistic style',
      },
    ],
    monuments: [
      { ar: 'مقابر النبلاء الشمالية والجنوبية', en: 'Northern & Southern Nobles’ Tombs' },
      { ar: 'المقبرة الملكية', en: 'The Royal Tomb' },
      { ar: 'قرية العمال', en: "The Workmen's Village" },
      { ar: 'بقايا المعبد الكبير والقصور', en: 'Great Aten Temple & Palace Ruins' },
    ],
    visitingInfo: {
      ar: 'تُحدّث مواعيد الزيارة ورسوم الدخول من قِبل وزارة السياحة والآثار المصرية. يُرجى مراجعة الجهات الرسمية قبل التخطيط للرحلة الميدانية.',
      en: 'Opening hours and ticket tariffs are updated by Egypt’s Ministry of Tourism & Antiquities. Please consult official channels before travel.',
    },
    category: 'city',
    featured: true,
    references: [
      {
        title: { ar: 'أبحاث جامعة أكسفورد – تل العمارنة', en: 'Tell el-Amarna — Oxford University Archive' },
        institution: 'University of Oxford',
        url: 'https://www.ox.ac.uk',
      },
    ],
  },
  {
    id: 'tuna-el-gebel',
    name: { ar: 'تونا الجبل', en: 'Tuna el-Gebel' },
    ancientName: { ar: 'جبّانة هيرموبوليس الغربية', en: 'Necropolis of Hermopolis Magna' },
    era: 'greco-roman',
    secondaryEras: ['pharaonic'],
    periodLabel: {
      ar: 'الدولة الحديثة حتى العصرين البطلمي والروماني',
      en: 'New Kingdom through Ptolemaic & Roman Periods',
    },
    location: {
      ar: 'الحافة الصحراوية الغربية لمركز ملوي',
      en: 'Western desert edge near Mallawi',
    },
    bank: 'west',
    coordinates: {
      lat: 27.7736,
      lng: 30.7393,
      label: '27.7736° N, 30.7393° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    imageCaption: {
      ar: 'صورة حقيقية لمقبرة بيتوزيريس في تونا الجبل · Wikimedia Commons',
      en: 'Real photograph of the Tomb of Petosiris at Tuna el-Gebel · Wikimedia Commons',
    },
    summary: {
      ar: 'الجبّانة الرئيسية لمدينة الأشمونين القديمة، وتجمع بين مقبرة بيتوزيريس الفريدة وسراديب الطيور المقدسة وإحدى لوحات حدود إخناتون.',
      en: 'The vast western necropolis of Hermopolis Magna, uniting the tomb of Petosiris, underground animal catacombs, and an Amarna boundary stela.',
    },
    story: {
      ar: 'على أطراف الصحراء الغربية تمتد تونا الجبل كمدينة صامتة للموتى خدمت هيرموبوليس ماجنا عبر قرون متتابعة. تبرز فيها مقبرة بيتوزيريس كبير كهنة تحوت كتحفة معمارية تمزج العناصر المصرية باللمسات الإغريقية، إلى جانب شبكة سراديب هائلة ضمّت آلاف المومياوات من طيور أبو منجل وقرود البابون المقدسة.',
      en: 'Stretching across the western desert edge, Tuna el-Gebel functioned as the grand necropolis of Hermopolis Magna. It holds the celebrated Ptolemaic tomb of Petosiris—where classical Greek and Egyptian sculptural styles converge—alongside subterranean galleries housing sacred ibis and baboon mummies and a preserved boundary stela of Akhenaten.',
    },
    discoveries: [
      {
        ar: 'مقبرة بيتوزيريس بنقوشها التي تمثل التقاء الفن المصري والإغريقي',
        en: 'Tomb of Petosiris blending Egyptian funerary iconography and Greek aesthetics',
      },
      {
        ar: 'سراديب جبانة الحيوانات المقدسة (الإبيوتافيون) لطيور أبو منجل والقرود',
        en: 'Vast underground Ibiotapheion catacombs for ibis and baboon mummies',
      },
      {
        ar: 'لوحة حدود إخناتون المحفوظة على الجرف الصحراوي الغربي',
        en: 'Well-preserved boundary stela of Pharaoh Akhenaten',
      },
    ],
    monuments: [
      { ar: 'مقبرة بيتوزيريس', en: 'Tomb of Petosiris' },
      { ar: 'سراديب أبو منجل والقرود', en: 'Sacred Animal Catacombs' },
      { ar: 'أطلال البيوت الجنائزية اليونانية الرومانية', en: 'Greco-Roman Funerary Houses' },
      { ar: 'لوحة حدود إخناتون الغربية', en: 'Western Boundary Stela' },
    ],
    visitingInfo: {
      ar: 'لا تتضمن هذه الصفحة أسعار تذاكر أو ساعات عمل ثابتة. يُرجى مراجعة وزارة السياحة والآثار المصرية للحصول على البيانات المحدثة.',
      en: 'No fixed fees or visiting hours are listed here. Please consult Egypt’s Ministry of Tourism & Antiquities for up-to-date visitor information.',
    },
    category: 'necropolis',
    featured: true,
    references: [
      {
        title: { ar: 'فهرس المعهد الألماني للآثار – تونا الجبل', en: 'Tuna el-Gebel — iDAI.world / DAI' },
        institution: 'German Archaeological Institute',
        url: 'https://www.dainst.org',
      },
    ],
  },
  {
    id: 'ashmunein',
    name: { ar: 'الأشمونين', en: 'El-Ashmunein' },
    ancientName: { ar: 'خمونو / هيرموبوليس ماجنا', en: 'Khmun / Hermopolis Magna' },
    era: 'greco-roman',
    secondaryEras: ['pharaonic', 'coptic'],
    periodLabel: {
      ar: 'الدولة الحديثة، العصر المتأخر، اليوناني والروماني والبيزنطي',
      en: 'New Kingdom, Late Period, Greco-Roman & Byzantine Eras',
    },
    location: {
      ar: 'الضفة الغربية للنيل، شمال غرب مدينة ملوي',
      en: 'West bank of the Nile, northwest of Mallawi',
    },
    bank: 'west',
    coordinates: {
      lat: 27.781,
      lng: 30.803,
      label: '27.7810° N, 30.8030° E',
      approximate: true,
    },
    image: REAL_WIKIMEDIA_PHOTOS.ashmuneinBasilica,
    imageCaption: {
      ar: 'صورة حقيقية لأطلال البازيليكا وأعمدة الأشمونين (هيرموبوليس ماجنا) · Wikimedia Commons',
      en: 'Real photograph of the basilica ruins at Hermopolis Magna (Ashmunein) · Wikimedia Commons',
    },
    summary: {
      ar: 'المدينة القديمة المقدسة للإله تحوت رب الحكمة والكتابة، وتضم تماثيل قرد البابون الضخمة وأطلال رواق فيليب أرهيدايوس وبازيليكا مبكرة.',
      en: 'Ancient sacred city of Thoth, deity of wisdom and writing, featuring colossal baboon statues and monumental classical colonnades.',
    },
    story: {
      ar: 'عُرفت الأشمونين قديماً باسم «خمون» أي مدينة الثامون، ثم سمّاها الإغريق «هيرموبوليس ماجنا» وربطوا الإله تحوت بهرمس. تحتضن آثارها طبقات تاريخية متداخلة من الدولة الحديثة والعصر المتأخر والبطالمة والرومان والعصر المسيحي المبكر.',
      en: 'Known in antiquity as Khmun and renamed Hermopolis Magna by the Greeks who associated Thoth with Hermes, Ashmunein served as an intellectual and religious capital of Middle Egypt. Its remains span New Kingdom sanctuaries, colossal baboon sculptures, Ptolemaic porticos, and early Christian basilica columns.',
    },
    discoveries: [
      {
        ar: 'تمثالان ضخمان للإله تحوت في هيئة قرد البابون يعودان لعصر أمنحتب الثالث',
        en: 'Colossal quartzite statues of Thoth depicted as a baboon',
      },
      {
        ar: 'بقايا رواق فيليب أرهيدايوس وأعمدة الكنيسة البازيليكية المبكرة',
        en: 'Remains of the portico of Philip Arrhidaeus and early Christian basilica',
      },
    ],
    monuments: [
      { ar: 'تماثيل تحوت (قرد البابون)', en: 'Colossal Thoth Baboon Statues' },
      { ar: 'أطلال البازيليكا المسيحية المبكرة', en: 'Early Christian Basilica Columns' },
      { ar: 'رواق فيليب أرهيدايوس', en: 'Portico of Philip Arrhidaeus' },
    ],
    visitingInfo: {
      ar: 'يُرجى التأكد من مواعيد الدخول والترتيبات الحالية عبر المصادر الرسمية لوزارة السياحة والآثار.',
      en: 'Please verify current access schedules and tariffs with Egypt’s Ministry of Tourism & Antiquities.',
    },
    category: 'city',
    references: [
      {
        title: { ar: 'أرشيف جامعة أكسفورد – هيرموبوليس ماجنا', en: 'Hermopolis Magna — University of Oxford' },
        institution: 'University of Oxford',
        url: 'https://www.ox.ac.uk',
      },
    ],
  },
  {
    id: 'deir-el-bersha',
    name: { ar: 'دير البرشا', en: 'Deir el-Bersha' },
    ancientName: { ar: 'جبّانة الإقليم الخامس عشر (الأرنب البري)', en: 'Necropolis of the 15th Hare Nome' },
    era: 'pharaonic',
    periodLabel: {
      ar: 'الدولة الوسطى',
      en: 'Middle Kingdom',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، مقابل مدينة ملوي',
      en: 'East bank of the Nile, opposite Mallawi',
    },
    bank: 'east',
    coordinates: {
      lat: 27.7192,
      lng: 30.8943,
      label: '27.7192° N, 30.8943° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.deirBersha,
    imageCaption: {
      ar: 'صورة حقيقية من منطقة دير البرشا التاريخية بالمنيا · Wikimedia Commons',
      en: 'Real photograph from Deir el-Bersha in Minya · Wikimedia Commons',
    },
    summary: {
      ar: 'جبّانة كبرى لحكام الإقليم الخامس عشر من الدولة الوسطى، وتشتهر بمقبرة تحوتي حتب ومشهد نقل التمثال الضخم.',
      en: 'Major Middle Kingdom necropolis of the Hare Nome governors, celebrated for the tomb of Djehutihotep and its colossal statue transport scene.',
    },
    story: {
      ar: 'تقع دير البرشا في المنحدرات الشرقية مقابل ملوي، وقد دفن فيها كبار حكام الإقليم الخامس عشر. تكتسب شهرتها العالمية من النقوش الجدارية في مقبرة تحوتي حتب التي تصور بوضوح كيف كان المصريون القدماء ينقلون التماثيل الحجرية الضخمة عبر زحافات خشبية.',
      en: 'Situated in the eastern cliffs across from Mallawi, Deir el-Bersha served as the elite burial ground for governors of the 15th Upper Egyptian nome. The tomb of Djehutihotep preserves one of ancient Egypt’s most famous technical reliefs: teams of workers hauling a colossal seated statue on a wooden sledge.',
    },
    discoveries: [
      {
        ar: 'نقش نقل التمثال الضخم على زحافة خشبية في مقبرة تحوتي حتب',
        en: 'Famous relief depicting the transport of a colossal statue on a sledge',
      },
      {
        ar: 'توابيت ونصوص التوابيت المهمة التي حفظت تطورات الفكر الديني في الدولة الوسطى',
        en: 'Important Middle Kingdom coffins inscribed with Coffin Texts',
      },
    ],
    monuments: [
      { ar: 'مقبرة تحوتي حتب', en: 'Tomb of Djehutihotep' },
      { ar: 'المحاجر الجيرية القديمة', en: 'Ancient Limestone Quarries' },
    ],
    visitingInfo: {
      ar: 'قد تخضع بعض المقابر لمتطلبات تصاريح أو صيانة دورية؛ يُنصح بالتأكد عبر وزارة السياحة والآثار قبل الزيارة.',
      en: 'Access to select rock-cut tombs may depend on conservation status or official permits; please verify via the Ministry of Tourism & Antiquities.',
    },
    category: 'necropolis',
    references: [
      {
        title: { ar: 'بعثة جامعة لوفين الكاثوليكية – منطقة دير البرشا', en: 'Deir el-Bersha Project — KU Leuven' },
        institution: 'KU Leuven',
        url: 'https://www.kuleuven.be',
      },
    ],
  },
  {
    id: 'speos-artemidos',
    name: { ar: 'إسطبل عنتر', en: 'Speos Artemidos' },
    ancientName: { ar: 'معبد الإلهة باخت الصخري', en: 'Rock-Cut Temple of Pakhet' },
    era: 'pharaonic',
    periodLabel: {
      ar: 'الدولة الحديثة (حتشبسوت، تحتمس الثالث، سيتي الأول)',
      en: 'New Kingdom (Hatshepsut, Thutmose III, Seti I)',
    },
    location: {
      ar: 'الضفة الشرقية، إلى الجنوب من مقابر بني حسن',
      en: 'East bank, just south of the Beni Hasan cliffs',
    },
    bank: 'east',
    coordinates: {
      lat: 27.915,
      lng: 30.89,
      label: '27.9150° N, 30.8900° E',
      approximate: true,
    },
    image: REAL_WIKIMEDIA_PHOTOS.speosArtemidos,
    imageCaption: {
      ar: 'صورة حقيقية لواجهة معبد إسطبل عنتر (سبيوس أرتيميدوس) · Wikimedia Commons',
      en: 'Real photograph of the Speos Artemidos rock-cut temple facade · Wikimedia Commons',
    },
    summary: {
      ar: 'معبد منحوت تحت الصخر مخصص للإلهة اللبؤة «باخت»، أنشأته الملكة حتشبسوت ووسّعه تحتمس الثالث وسيتي الأول.',
      en: 'A rock-cut subterranean temple initiated by Queen Hatshepsut and expanded by Thutmose III and Seti I, dedicated to the lioness goddess Pakhet.',
    },
    story: {
      ar: 'يقع معبد إسطبل عنتر في وادٍ صخري ضيق قرب بني حسن، وسُمّي يونانياً باسم «سبيوس أرتيميدوس» لربط الإغريق بين باخت وأرتميس. تحفظ واجهته نقشاً تاريخياً مهماً للملكة حتشبسوت تتحدث فيه عن إعادة بناء ما خُرّب في البلاد عقب فترة الهكسوس.',
      en: 'Nestled within a dry limestone ravine just south of Beni Hasan, this rock-cut sanctuary honors Pakhet, the lioness goddess of the desert margins. Its facade bears a landmark inscription by Queen Hatshepsut celebrating the restoration of Egypt’s sanctuaries after the Hyksos period.',
    },
    discoveries: [
      {
        ar: 'النقش التاريخي للملكة حتشبسوت أعلى مدخل المعبد الصخري',
        en: 'Hatshepsut’s historical restoration inscription above the facade',
      },
      {
        ar: 'تعديلات وزخارف الملك سيتي الأول في رواق المعبد الداخلي',
        en: 'Wall reliefs and architectural expansions added by Seti I',
      },
    ],
    monuments: [
      { ar: 'واجهة الأعمدة المنحوتة في الصخر', en: 'Rock-Cut Pillared Facade' },
      { ar: 'المقصورة الداخلية للإلهة باخت', en: 'Inner Sanctuary of Pakhet' },
    ],
    visitingInfo: {
      ar: 'يُرجى التحقق من المواعيد الرسمية وإمكانية الزيارة الميدانية من الجهات الأثرية المختصة قبل السفر.',
      en: 'Verify official opening times and site access through Egypt’s Ministry of Tourism & Antiquities.',
    },
    category: 'temple',
    references: [
      {
        title: { ar: 'الموقع الرسمي لمحافظة المنيا – معالم بني حسن وإسطبل عنتر', en: 'Minya Governorate Heritage Documentation' },
        institution: 'Minya Governorate',
        url: 'https://www.minya.gov.eg',
      },
    ],
  },
  {
    id: 'fraser-tombs',
    name: { ar: 'مقابر فريزر', en: 'Fraser Tombs' },
    ancientName: { ar: 'جبّانة طهنا الجبل (أكوريس)', en: 'Tihna el-Gebel (Akoris) Necropolis' },
    era: 'pharaonic',
    periodLabel: {
      ar: 'الدولة القديمة (الأسرتان الرابعة والخامسة)',
      en: 'Old Kingdom (4th & 5th Dynasties)',
    },
    location: {
      ar: 'قرب قرية طهنا الجبل، نحو 10 كم شمال شرق المنيا',
      en: 'Near Tihna el-Gebel, ~10 km northeast of Minya',
    },
    bank: 'east',
    coordinates: {
      lat: 28.1619,
      lng: 30.7769,
      label: '28.1619° N, 30.7769° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.fraserTombs,
    imageCaption: {
      ar: 'صورة حقيقية من داخل مقابر فريزر بطهنا الجبل · Wikimedia Commons',
      en: 'Real photograph from inside the Fraser Tombs at Tihna el-Gebel · Wikimedia Commons',
    },
    summary: {
      ar: 'مقابر صخرية من الدولة القديمة تقع ضمن محيط طهنا الجبل (أكوريس القديمة)، اكتُشفت عام 1853 ووثّقها جورج فريزر.',
      en: 'Old Kingdom rock-cut tombs associated with ancient Akoris, discovered in 1853 and later documented by engineer George Willoughby Fraser.',
    },
    story: {
      ar: 'تمنح مقابر فريزر الباحثين نظرة نادرة على الإدارة الإقليمية وكهنة الإلهة حتحور خارج العاصمة منف خلال الدولة القديمة. اكتشفها عالم المصريات الألماني هاينريش بروغش عام 1853 قبل أن يتولى المهندس البريطاني جورج ويلوبي فريزر توثيقها ورسمها لاحقاً.',
      en: 'Providing rare evidence of provincial governance outside Memphis during the 4th and 5th Dynasties, the Fraser Tombs belonged to local royal stewards and priests of Hathor. They were discovered in 1853 by German Egyptologist Heinrich Brugsch and subsequently documented by George Willoughby Fraser.',
    },
    discoveries: [
      {
        ar: 'نقوش مبكرة لموظفين إقليميين وكهنة حتحور تعود للأسرتين الرابعة والخامسة',
        en: 'Early provincial inscriptions of stewards and Hathor priests',
      },
      {
        ar: 'توثيق أثري دقيق يعود للقرن التاسع عشر على يد بروغش وفريزر',
        en: '19th-century documentation by Heinrich Brugsch and G. W. Fraser',
      },
    ],
    monuments: [
      { ar: 'المقابر الصخرية للنبلاء والكهنة', en: 'Rock-Cut Priests’ & Stewards’ Tombs' },
      { ar: 'محيط تل طهنا الجبل (أكوريس)', en: 'Adjacent Tihna el-Gebel (Akoris) Ridge' },
    ],
    visitingInfo: {
      ar: 'لا تتوفر بيانات رسمية محدثة لساعات الزيارة هنا؛ يُنصح بمراجعة مكتب الآثار بالمنيا.',
      en: 'Current visiting schedules are not published here; please check with local antiquities authorities in Minya.',
    },
    category: 'necropolis',
    references: [
      {
        title: { ar: 'بيانات الموقع الجغرافي – ويكي داتا وموسوعة الآثار', en: 'Fraser Tombs — Wikidata & Archaeological Record' },
        institution: 'Wikidata / Wikipedia',
        url: 'https://www.wikidata.org/wiki/Q1451361',
      },
    ],
  },
  {
    id: 'el-bahnasa',
    name: { ar: 'البهنسا', en: 'El-Bahnasa' },
    ancientName: { ar: 'بر مجد / أوكسيرينخوس', en: 'Pr-Medjed / Oxyrhynchus' },
    era: 'islamic',
    secondaryEras: ['greco-roman', 'coptic'],
    periodLabel: {
      ar: 'العصور اليونانية والرومانية والبيزنطية والإسلامية',
      en: 'Greco-Roman, Byzantine & Islamic Periods',
    },
    location: {
      ar: 'الضفة الغربية للنيل، غرب مركز بني مزار',
      en: 'West bank of the Nile, west of Bani Mazar',
    },
    bank: 'west',
    coordinates: {
      lat: 28.5371,
      lng: 30.6514,
      label: '28.5371° N, 30.6514° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.bahnasaOsireion,
    imageCaption: {
      ar: 'صورة حقيقية من آثار البهنسا (أوكسيرينخوس) · Wikimedia Commons',
      en: 'Real photograph from the archaeological site of El-Bahnasa (Oxyrhynchus) · Wikimedia Commons',
    },
    summary: {
      ar: 'مدينة استثنائية تجمع شهرة «برديات أوكسيرينخوس» العالمية مع تراثها الإسلامي العريق ومقاماتها ومساجدها التاريخية.',
      en: 'An extraordinary layered site uniting the globally famous Oxyrhynchus Papyri mounds with historic Islamic shrines and mosques.',
    },
    story: {
      ar: 'تحمل البهنسا ذاكرة مزدوجة فريدة؛ ففي العصور الكلاسيكية كانت أوكسيرينخوس إحدى أهم مدن مصر العليا التي حفظت تلالها آلاف البرديات الأدبية والإدارية والدينية. وبعد الفتح الإسلامي، اكتسبت لقب «مدينة الشهداء» واحتضنت مسجد سيدي الحسن الصالح الفاطمي ومقامات وأضرحة تاريخية بارزة.',
      en: 'El-Bahnasa carries a remarkable dual legacy. As ancient Oxyrhynchus, its dry desert rubbish mounds preserved the world-famous Oxyrhynchus Papyri—thousands of classical, administrative, and early religious texts. In Islamic history, it became revered as a sacred memorial town home to Fatimid-era mosques and historic companion shrines.',
    },
    discoveries: [
      {
        ar: 'مجموعة برديات أوكسيرينخوس التي كشفت عن نصوص يونانية ولاهوتية وإدارية نادرة',
        en: 'The Oxyrhynchus Papyri corpus of classical literary and administrative documents',
      },
      {
        ar: 'مساجد وقباب تاريخية منها مسجد سيدي الحسن الصالح الفاطمي',
        en: 'Historic Islamic monuments including the Fatimid-era Sayyid al-Hasan al-Salih Mosque',
      },
    ],
    monuments: [
      { ar: 'مسجد سيدي الحسن الصالح (الفاطمي)', en: 'Sayyid al-Hasan al-Salih Mosque' },
      { ar: 'مقامات وأضرحة البهنسا التاريخية', en: 'Historic Shrines of El-Bahnasa' },
      { ar: 'تلال أوكسيرينخوس الأثرية', en: 'Oxyrhynchus Archaeological Mounds' },
    ],
    visitingInfo: {
      ar: 'المزارات الإسلامية مفتوحة وفق التنظيم المحلي، بينما تخضع التلال الأثرية لضوابط وزارة السياحة والآثار.',
      en: 'Islamic heritage precincts follow local access customs, while archaeological excavation zones remain regulated by the Ministry of Tourism & Antiquities.',
    },
    category: 'heritage',
    featured: true,
    references: [
      {
        title: { ar: 'وزارة السياحة والآثار المصرية – تراث البهنسا', en: 'El-Bahnasa — Ministry of Tourism & Antiquities' },
        institution: 'Egyptian Ministry of Tourism & Antiquities',
        url: 'https://egymonuments.gov.eg',
      },
      {
        title: { ar: 'سجل معهد جيتي الجغرافي – أوكسيرينخوس', en: 'Oxyrhynchus — Getty Thesaurus of Geographic Names' },
        institution: 'Getty Research Institute',
        url: 'https://www.getty.edu',
      },
    ],
  },
  {
    id: 'antinoopolis',
    name: { ar: 'الشيخ عبادة', en: "Sheikh 'Ibada" },
    ancientName: { ar: 'أنطينوبوليس (أنطينوي)', en: 'Antinoopolis' },
    era: 'greco-roman',
    secondaryEras: ['coptic'],
    periodLabel: {
      ar: 'العصر الروماني (أسست 130 م.) والبيزنطي',
      en: 'Roman Era (founded 130 CE) & Byzantine',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، مقابل الرودة والأشمونين',
      en: 'East bank of the Nile, opposite El-Roda and Ashmunein',
    },
    bank: 'east',
    coordinates: {
      lat: 27.8053,
      lng: 30.8744,
      label: '27.8053° N, 30.8744° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.sheikhIbada,
    imageCaption: {
      ar: 'صورة حقيقية لبقايا المعبد الأثري في الشيخ عبادة (أنطينوبوليس) · Wikimedia Commons',
      en: 'Real photograph of ancient temple remains at Sheikh ‘Ibada (Antinoopolis) · Wikimedia Commons',
    },
    summary: {
      ar: 'مدينة رومانية مخططة أسسها الإمبراطور هادريان عام 130 م. تكريماً لذكرى أنطينوس، وضمت مسرحاً وأعمدة وكنائس مبكرة.',
      en: 'A planned Roman city founded in 130 CE by Emperor Hadrian in memory of Antinous, retaining ruins of colonnades and early Christian basilicas.',
    },
    story: {
      ar: 'عندما غرق رفيق الإمبراطور هادريان «أنطينوس» في مياه النيل عام 130 م.، أمر الإمبراطور بتأسيس مدينة كلاسيكية كبرى على الضفة الشرقية سُمّيت أنطينوبوليس، خُطّطت بشوارع متعامدة وأروقة ذات أعمدة ومسرح وأقواس نصر، ثم أصبحت في العصر البيزنطي مركزاً مهماً للمسيحية المبكرة.',
      en: 'Founded by Emperor Hadrian in 130 CE following the drowning of his beloved Antinous in the Nile, Antinoopolis rose as a grand planned Roman polis featuring orthogonal colonnaded avenues, a theater, and triumphal arches. In late antiquity it transitioned into a prominent Christian center.',
    },
    discoveries: [
      {
        ar: 'تخطيط شوارع متعامدة على الطراز الروماني الكلاسيكي وبقايا أقواس وأعمدة',
        en: 'Classical Roman orthogonal street grid and remains of colonnaded avenues',
      },
      {
        ar: 'بقايا كنائس بازيليكية مبكرة ومقابر من العصر البيزنطي',
        en: 'Early Christian basilicas and late antique cemeteries',
      },
    ],
    monuments: [
      { ar: 'بقايا الأروقة والأعمدة الرومانية', en: 'Roman Colonnade Ruins' },
      { ar: 'بقايا معبد رمسيس الثاني بالمنطقة', en: 'Remains of the Ramesside Temple' },
      { ar: 'الكنائس البيزنطية المبكرة', en: 'Byzantine Basilica Sites' },
    ],
    visitingInfo: {
      ar: 'تُحدّث تعليمات الزيارة والدخول للمناطق المفتوحة عن طريق مفتشية الآثار المختصة بالمنيا.',
      en: 'Access guidelines are managed by regional antiquities inspectorates; please confirm locally before visiting.',
    },
    category: 'city',
    references: [
      {
        title: { ar: 'بعثة جامعة بادوفا الأثرية – أنطينوبوليس', en: 'Antinoopolis Archaeological Mission — University of Padua' },
        institution: 'University of Padua',
        url: 'https://www.unipd.it',
      },
    ],
  },
  {
    id: 'zawyet-sultan',
    name: { ar: 'زاوية سلطان', en: 'Zawyet Sultan' },
    ancientName: { ar: 'زاوية الميتين (جبّانة هبنو)', en: 'Zawyet el-Maiyitin' },
    era: 'pharaonic',
    secondaryEras: ['islamic'],
    periodLabel: {
      ar: 'ما قبل الأسرات، الدولة القديمة (الأسرة الثالثة) حتى العصر الإسلامي',
      en: 'Predynastic & 3rd Dynasty through Islamic Era',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، قرابة 7–8 كم جنوب المنيا',
      en: 'East bank of the Nile, approx. 7–8 km south of Minya',
    },
    bank: 'east',
    coordinates: {
      lat: 28.05,
      lng: 30.8167,
      label: '28.0500° N, 30.8167° E',
      approximate: true,
    },
    image: REAL_WIKIMEDIA_PHOTOS.zawyetPyramid,
    imageCaption: {
      ar: 'صورة حقيقية لهرم زاوية سلطان (زاوية الميتين) شرق النيل · Wikimedia Commons',
      en: 'Real photograph of the Zawyet el-Maiyitin step pyramid east of the Nile · Wikimedia Commons',
    },
    summary: {
      ar: 'تضم الهرم المدرج الصغير من الأسرة الثالثة (الهرم الوحيد شرق النيل)، إلى جانب مقابر إسلامية ذات قباب بيضاء مميزة.',
      en: 'Home to a small 3rd-Dynasty step pyramid—uniquely located on the east bank of the Nile—alongside an iconic white-domed Muslim cemetery.',
    },
    story: {
      ar: 'تجسّد زاوية سلطان استمرارية مذهلة للذاكرة الجنائزية في مصر؛ فقد استُخدمت كجبّانة منذ عصور ما قبل الأسرات والدولة القديمة والعصر اليوناني الروماني وحتى العصر الإسلامي الحديث. ويُعد هرمها المدرج الصغير، المنسوب غالباً للملك حوني، الهرم المصري القديم الوحيد المبني على الضفة الشرقية لنهر النيل.',
      en: 'Zawyet Sultan embodies millennia of uninterrupted funerary continuity, serving as a burial ground from Predynastic times through the Islamic era. Its small 3rd-Dynasty step pyramid (often attributed to King Huni) holds the rare distinction of being Egypt’s only ancient pyramid situated on the Nile’s eastern bank.',
    },
    discoveries: [
      {
        ar: 'هرم صغير مدرج من الأسرة الثالثة يقع استثنائياً على الضفة الشرقية للنيل',
        en: 'Small 3rd-Dynasty step pyramid uniquely sited on the eastern bank',
      },
      {
        ar: 'مقابر صخرية من الدولة القديمة والحديثة تطل على وادي النيل',
        en: 'Old and New Kingdom rock-cut tombs overlooking the valley',
      },
    ],
    monuments: [
      { ar: 'هرم زاوية سلطان المدرج', en: 'Step Pyramid of Zawyet Sultan' },
      { ar: 'المقابر ذات القباب البيضاء التاريخية', en: 'Historic White-Domed Cemetery' },
    ],
    visitingInfo: {
      ar: 'المنطقة المحيطة بالجبّانة الإسلامية نشطة يومياً؛ يُرجى احترام طبيعة المكان والتنسيق مع الجهات المختصة لزيارة الآثار.',
      en: 'The cemetery area remains active; visitors should dress respectfully and verify archaeological site access locally.',
    },
    category: 'necropolis',
    references: [
      {
        title: { ar: 'التوثيق الجغرافي والتاريخي – زاوية الميتين', en: 'Zawyet el-Maiyitin — Encyclopedic Reference' },
        institution: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Zawyet_el-Maiyitin',
      },
    ],
  },
  {
    id: 'gabal-el-teir',
    name: { ar: 'دير جبل الطير', en: 'Deir Gabal el-Teir' },
    ancientName: { ar: 'كنيسة السيدة العذراء بسمالوط', en: 'Church of the Virgin Mary, Samalut' },
    era: 'coptic',
    periodLabel: {
      ar: 'القرن الرابع الميلادي (328 م. وفق التقاليد التاريخية)',
      en: '4th Century CE (traditionally 328 CE)',
    },
    location: {
      ar: 'أعلى جبل الطير شرق النيل، مركز سمالوط',
      en: 'East-bank limestone cliff, Samalut district',
    },
    bank: 'east',
    coordinates: {
      lat: 28.3097,
      lng: 30.7108,
      label: '28.3097° N, 30.7108° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.deirAdraChurch,
    imageCaption: {
      ar: 'صورة حقيقية لكنيسة السيدة العذراء بدير جبل الطير في سمالوط · Wikimedia Commons',
      en: 'Real photograph of the Church of the Virgin Mary at Deir Gabal el-Teir, Samalut · Wikimedia Commons',
    },
    summary: {
      ar: 'أحد أهم محطات مسار العائلة المقدسة في مصر، وتضم كنيسة أثرية منحوتة في الصخر ترتفع فوق وادي النيل بسمالوط.',
      en: 'A revered station along the Holy Family route, featuring a rock-cut church overlooking the Nile Valley near Samalut.',
    },
    story: {
      ar: 'يعتلي دير جبل الطير قمة صخرية شاهقة شرق النيل، ويرتبط بالتقاليد القبطية التي تحكي استقرار العائلة المقدسة في مغارته خلال رحلتها في أرض مصر. تأسست كنيسة السيدة العذراء المنحوتة في الصخر وفق المصادر التاريخية حوالي عام 328 م. بأمر الملكة هيلانة، وما تزال تشهد احتفالات دينية كبرى سنوياً.',
      en: 'Perched high atop the eastern cliffs of Samalut, Gabal el-Teir ("Mountain of the Bird") is deeply venerated as a resting place of the Holy Family during their flight into Egypt. The rock-cut Church of the Virgin Mary, traditionally founded around 328 CE by Empress Helena, remains a living center of pilgrimage.',
    },
    discoveries: [
      {
        ar: 'صحن الكنيسة المنحوت مباشرة في الكتلة الصخرية الجيرية وأعمدتها العشرة',
        en: 'Nave hewn directly from solid limestone bedrock with ten carved columns',
      },
      {
        ar: 'المغارة التاريخية المرتبطة بتقاليد رحلة العائلة المقدسة',
        en: 'Traditional cave sanctuary linked to the Holy Family journey',
      },
    ],
    monuments: [
      { ar: 'كنيسة السيدة العذراء الأثرية', en: 'Ancient Church of the Virgin Mary' },
      { ar: 'المغارة الصخرية', en: 'The Sacred Cave' },
    ],
    visitingInfo: {
      ar: 'مزار ديني حي مفتوح وفق الترتيبات الكنسية؛ يُرجى مراعاة آداب الزيارة واحترام أوقات الصلوات والاحتفالات السنوية.',
      en: 'An active pilgrimage sanctuary. Visitors are kindly asked to respect liturgy hours and local sanctuary etiquette.',
    },
    category: 'monastery',
    featured: true,
    references: [
      {
        title: { ar: 'التوثيق الجغرافي لسمالوط وجبل الطير', en: 'Samalut & Gabal el-Teir Documentation' },
        institution: 'Minya Governorate / Wikipedia',
        url: 'https://www.minya.gov.eg',
      },
    ],
  },
  {
    id: 'deir-abu-hennis',
    name: { ar: 'دير أبو حنس', en: 'Deir Abu Hennis' },
    ancientName: { ar: 'دير القديس يوحنا القصير', en: 'Monastery of St. John the Short' },
    era: 'coptic',
    secondaryEras: ['pharaonic'],
    periodLabel: {
      ar: 'محاجر قديمة وكنيسة صخرية من العصر القبطي المبكر',
      en: 'Ancient quarries & early Coptic rock-cut church',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، شمال دير البرشا وجنوب الشيخ عبادة',
      en: 'East bank of the Nile, north of Deir el-Bersha',
    },
    bank: 'east',
    coordinates: {
      lat: 27.7167,
      lng: 30.8833,
      label: '27.7167° N, 30.8833° E',
      approximate: true,
    },
    image: REAL_WIKIMEDIA_PHOTOS.deirAbuHinnis,
    imageCaption: {
      ar: 'صورة حقيقية لمدخل كنيسة القديس يوحنا القصير بدير أبو حنس · Wikimedia Commons',
      en: 'Real photograph of the entrance of the historic church at Deir Abu Hennis · Wikimedia Commons',
    },
    summary: {
      ar: 'مجمع رهباني ومحاجر جيرية تاريخية تضم كنيسة صخرية مزدانة بجداريات قبطية نادرة شرق النيل.',
      en: 'Historic limestone quarries and an early Coptic monastic site featuring rare rock-cut church frescoes overlooking the Nile.',
    },
    story: {
      ar: 'يقع دير أبو حنس بين آثار أنطينوبوليس شمالاً ودير البرشا جنوباً. استُغلت محاجره الجيرية منذ الدولة الحديثة، وتحولت أجزاء منها في العصر القبطي المبكر إلى كنائس صخرية ومناسك للرهبان تحمل قيمة فنية وتاريخية رفيعة في دراسة الفن القبطي المبكر.',
      en: 'Set between Antinoopolis and Deir el-Bersha, Deir Abu Hennis occupies ancient limestone quarries dating back to the New Kingdom. In early Christian centuries, monks transformed quarry galleries into rock-cut churches adorned with remarkable murals and sacred inscriptions.',
    },
    discoveries: [
      {
        ar: 'تحويل المحاجر الجيرية القديمة إلى كنائس صخرية وصوامع رهبانية',
        en: 'Adaptive reuse of pharaonic limestone quarries into monastic sanctuaries',
      },
      {
        ar: 'بقايا لوحات جدارية قبطية مبكرة وثّقتها بعثات أكاديمية دولية',
        en: 'Early Coptic frescoes documented by international academic missions',
      },
    ],
    monuments: [
      { ar: 'الكنيسة الصخرية في المحاجر الشرقية', en: 'Rock-Cut Quarry Church' },
      { ar: 'المحاجر الجيرية التاريخية', en: 'Ancient Limestone Quarries' },
    ],
    visitingInfo: {
      ar: 'يُنصح بالتنسيق المسبق عند زيارة الكنيسة الصخرية في المحاجر الجبلية والتأكد من إجراءات الوصول الرسمية.',
      en: 'Prior coordination is recommended when visiting the upper quarry sanctuaries; check local access conditions.',
    },
    category: 'monastery',
    references: [
      {
        title: { ar: 'أبحاث جامعة لوفين – دير أبو حنس ودير البرشا', en: 'Dayr Abu Hinnis Research — KU Leuven' },
        institution: 'KU Leuven',
        url: 'https://www.kuleuven.be',
      },
    ],
  },
  {
    id: 'taha-el-amida',
    name: { ar: 'آثار طحا الأعمدة', en: 'Taha el-Amida' },
    ancientName: { ar: 'قرية وموقع تاريخي في محافظة المنيا', en: 'Historic Settlement in Minya' },
    era: 'modern',
    secondaryEras: ['islamic', 'pharaonic'],
    periodLabel: {
      ar: 'استمرارية ريفية وتاريخية في مصر الوسطى',
      en: 'Historic rural & cultural continuity in Middle Egypt',
    },
    location: {
      ar: 'شمال محافظة المنيا (مركز سمالوط تقريباً)',
      en: 'Northern Minya Governorate',
    },
    bank: 'west',
    coordinates: {
      lat: 28.1917,
      lng: 30.6986,
      label: '28.1917° N, 30.6986° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.tahaMenasColumn,
    imageCaption: {
      ar: 'صورة حقيقية للعمود التاريخي في قرية طحا الأعمدة بالمنيا · Wikimedia Commons',
      en: 'Real photograph of the historic Saint Menas column at Taha el-Amida, Minya · Wikimedia Commons',
    },
    summary: {
      ar: 'منطقة وقرية تاريخية موثقة ضمن خريطة محافظة المنيا، تعكس التواصل الزراعي والسكاني العريق في مصر الوسطى.',
      en: 'A documented historic locality in Minya Governorate reflecting centuries of agrarian and settlement continuity in Middle Egypt.',
    },
    story: {
      ar: 'تُدرج طحا الأعمدة ضمن المواقع التاريخية والقرى القديمة المعروفة بمحافظة المنيا. وحرصاً على الدقة العلمية، نكتفي هنا بتوثيق إحداثياتها ومكانتها المحلية في نسيج مصر الوسطى دون اختراع تواريخ أو معالم غير موثقة بمصدر رسمي مفتوح.',
      en: 'Taha el-Amida is recognized among the historic localities of Minya Governorate. In keeping with strict historical integrity, this record documents its verified coordinates and regional context without fabricating unverified monuments, dates, or excavation claims.',
    },
    discoveries: [
      {
        ar: 'تُظهر المصادر المفتوحة المتاحة حاجة الموقع لمزيد من النشر الأكاديمي الرسمي المتاح للجمهور',
        en: 'Open public records indicate further peer-reviewed archaeological publication is needed for detailed site inventories',
      },
    ],
    monuments: [
      {
        ar: 'النسيج العمراني والزراعي التاريخي لشمال المنيا',
        en: 'Historic rural landscape and local heritage context',
      },
    ],
    visitingInfo: {
      ar: 'لا توجد معلومات زيارة سياحية رسمية منشورة للموقع حالياً؛ يُرجى مراجعة هيئة الآثار بالمنيا.',
      en: 'No official tourist visitor schedule is currently published; contact Minya antiquities authorities for research inquiries.',
    },
    category: 'heritage',
    references: [
      {
        title: { ar: 'الخريطة الجغرافية – طحا الأعمدة', en: 'Taha al-Amidah — Mapcarta Geographic Record' },
        institution: 'Mapcarta / OpenStreetMap',
        url: 'https://mapcarta.com',
      },
    ],
  },
  {
    id: 'mallawi-museum',
    name: { ar: 'متحف ملوي', en: 'Mallawi Museum' },
    ancientName: { ar: 'متحف آثار مصر الوسطى بملوي (أُنشئ 1963)', en: 'Middle Egypt Regional Museum (Est. 1963)' },
    era: 'modern',
    secondaryEras: ['pharaonic', 'greco-roman'],
    periodLabel: {
      ar: 'العصر الحديث (افتتح 1963 وأُعيد افتتاحه بعد الاستعادة)',
      en: 'Modern Era (Opened 1963, reopened after artifact recovery)',
    },
    location: {
      ar: 'مدينة ملوي، جنوب محافظة المنيا',
      en: 'Mallawi city, southern Minya Governorate',
    },
    bank: 'west',
    coordinates: {
      lat: 27.7356,
      lng: 30.8444,
      label: '27.7356° N, 30.8444° E',
    },
    image: REAL_WIKIMEDIA_PHOTOS.mallawiMuseum,
    imageCaption: {
      ar: 'صورة حقيقية لواجهة متحف ملوي بمحافظة المنيا · Wikimedia Commons',
      en: 'Real photograph of Mallawi Museum in Minya Governorate · Wikimedia Commons',
    },
    summary: {
      ar: 'أُنشئ عام 1963 لعرض مكتشفات تونا الجبل والأشمونين وتل العمارنة، ويُعد نموذجاً بارزاً لاستعادة الآثار المصرية بعد عام 2013.',
      en: 'Established in 1963 to showcase finds from Tuna el-Gebel, Ashmunein, and Amarna; celebrated for its major artifact recovery after 2013.',
    },
    story: {
      ar: 'افتُتح متحف ملوي عام 1963 ليضم مقتنيات أثرية نادرة مستخرجة من مواقع مصر الوسطى المجاورة. وفي أغسطس 2013 تعرّض المتحف لواقعة نهب مأساوية فقد فيها مئات القطع، لكن جهوداً وطنية ودولية مكثفة نجحت في استعادة الغالبية العظمى منها وترميمها وإعادة افتتاح المتحف أمام الزوار.',
      en: 'Opened in 1963, Mallawi Museum safeguards regional treasures from Tuna el-Gebel, Hermopolis Magna, and Tell el-Amarna. After suffering severe looting in August 2013 in which over 1,000 artifacts were stolen or damaged, concerted national and international recovery campaigns successfully reclaimed and restored the vast majority, allowing the museum to reopen.',
    },
    discoveries: [
      {
        ar: 'عرض قطع أصلية من مكتشفات تونا الجبل والأشمونين ومصر الوسطى',
        en: 'Regional collections sourced from Tuna el-Gebel, Ashmunein, and Middle Egypt',
      },
      {
        ar: 'عملية ترميم واسترداد واسعة للآثار بالتعاون مع اليونسكو والجهات المعنية',
        en: 'Internationally recognized artifact recovery and conservation effort noted by UNESCO',
      },
    ],
    monuments: [
      { ar: 'قاعات العرض الرئيسية لآثار مصر الوسطى', en: 'Middle Egypt Antiquities Galleries' },
      { ar: 'مجموعة المومياوات والطيور المقدسة', en: 'Sacred Fauna & Funerary Collection' },
    ],
    visitingInfo: {
      ar: 'تجنباً لنشر أسعار تذاكر أو مواعيد متغيرة، يُنصح بمراجعة الصفحات الرسمية لوزارة السياحة والآثار المصرية قبل الزيارة.',
      en: 'To avoid outdated tariffs or hours, please verify current opening times and ticket fees on Egypt’s official Ministry of Tourism & Antiquities channels.',
    },
    category: 'museum',
    featured: true,
    references: [
      {
        title: { ar: 'تقرير اليونسكو حول متحف ملوي واستعادة الآثار', en: 'UNESCO Report — Mallawi Museum Recovery' },
        institution: 'UNESCO',
        url: 'https://www.unesco.org',
      },
    ],
  },
  {
    id: 'akhenaten-museum',
    name: { ar: 'متحف آتون (إخناتون)', en: 'Akhenaten (Aten) Museum' },
    ancientName: { ar: 'متحف فترة العمارنة بالمنيا', en: 'Amarna Era Museum on the Nile' },
    era: 'modern',
    secondaryEras: ['pharaonic'],
    periodLabel: {
      ar: 'مشروع ثقافي معماري حديث',
      en: 'Contemporary Cultural Landmark',
    },
    location: {
      ar: 'الضفة الشرقية للنيل، منطقة سوادة، مدينة المنيا',
      en: 'East bank of the Nile, Sawada, Minya city',
    },
    bank: 'east',
    coordinates: {
      lat: 28.1,
      lng: 30.75,
      label: '28.1000° N, 30.7500° E',
      approximate: true,
    },
    image: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    imageCaption: {
      ar: 'صورة حقيقية لمتحف إخناتون (آتون) المطل على النيل بالمنيا · Wikimedia Commons',
      en: 'Real photograph of the Akhenaten (Aten) Museum overlooking the Nile in Minya · Wikimedia Commons',
    },
    summary: {
      ar: 'مشروع متحفي ضخم على شكل هرمي يطل على النيل في المنيا، خُصص لتوثيق قصة الملك إخناتون وفن وفلسفة فترة العمارنة.',
      en: 'A monumental pyramid-shaped museum project on the east bank of Minya city dedicated to Akhenaten and the art and philosophy of the Amarna era.',
    },
    story: {
      ar: 'صُمم متحف إخناتون (آتون) ليكون ثالث أكبر متاحف مصر ومنارة ثقافية على ضفة النيل الشرقية في محافظة المنيا. يهدف المشروع إلى سرد قصة الملك إخناتون، والملكة نفرتيتي، والتحولات الفنية والدينية التي شهدتها مصر في عاصمة أخت آتون القريبة (تل العمارنة).',
      en: 'Positioned beside the Nile on Minya’s eastern bank, the pyramid-shaped Akhenaten (Aten) Museum is conceived as a major cultural centerpiece exploring the life of Akhenaten, Nefertiti, and the revolutionary aesthetics of nearby Tell el-Amarna.',
    },
    discoveries: [
      {
        ar: 'تصميم معماري هرمي حديث يواجه النيل ويحتضن قاعات عرض وتوثيق',
        en: 'Monumental geometric pyramid architecture facing the Nile River',
      },
      {
        ar: 'تعاون علمي وثقافي تاريخي مع مؤسسات متحفية دولية منها متاحف برلين',
        en: 'International curatorial collaboration linked with Berlin’s museum institutions',
      },
    ],
    monuments: [
      { ar: 'المبنى الهرمي الرئيسي المطل على النيل', en: 'Main Pyramid Exhibition Pavilion' },
      { ar: 'الساحة الثقافية والواجهة النيلية', en: 'Nile Promenade & Cultural Plaza' },
    ],
    visitingInfo: {
      ar: 'يُرجى التحقق من حالة الافتتاح الرسمي والمواعيد المعلنة عبر وزارة السياحة والآثار المصرية قبل التخطيط للدخول.',
      en: 'Please verify official opening status and visitor schedules through Egypt’s Ministry of Tourism & Antiquities prior to planning a visit.',
    },
    category: 'museum',
    featured: true,
    references: [
      {
        title: { ar: 'متاحف برلين الحكومية – التعاون حول متحف إخناتون بالمنيا', en: 'Staatliche Museen zu Berlin — Akhenaten Museum' },
        institution: 'Staatliche Museen zu Berlin',
        url: 'https://www.smb.museum',
      },
    ],
  },
];
