import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { REAL_WIKIMEDIA_PHOTOS } from '../data/assets';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';
import { TiltFrame } from './TiltFrame';
import {
  ExhibitionDivider,
  RotatingAstrolabeRing,
  TextMaskReveal,
} from './MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface MinyaStoryShowcaseProps {
  onJumpJourney: () => void;
  onSelectSite: (siteId: string) => void;
}

const STORY_ACTS = [
  {
    num: '01',
    title: { ar: '«منعت خوفو»… حين بدأ الاسم', en: "Men'at Khufu — Where the Name Began" },
    body: {
      ar: 'تحفظ نقوش بني حسن الاسم المصري القديم للمدينة «منعت خوفو»، الذي عبر القرون من القبطية «موني» إلى العربية «المنيا». موقعها الفريد في منتصف المسافة تقريباً بين القاهرة والأقصر جعلها قلب مصر الوسطى عبر كل العصور.',
      en: 'Inscriptions at Beni Hasan preserve the ancient name “Men’at Khufu,” evolving through Coptic “Mony” into modern “Minya.” Lying roughly midway between Cairo and Luxor, it became the historic heart of Middle Egypt.',
    },
    siteId: 'beni-hasan',
    siteLabel: { ar: 'استكشف بني حسن', en: 'Explore Beni Hasan' },
  },
  {
    num: '02',
    title: { ar: 'كورنيش النيل وحوار الضفتين', en: 'The Corniche & Two Banks' },
    body: {
      ar: 'على الضفة الغربية تتهادى ممرات كورنيش النيل ومزارعه الخضراء، بينما تنهض أمامه شرقاً جروف الجير الذهبية التي احتضنت مقابر الدولة الوسطى ومعابد الصخر ومغارات الأديرة، وبينهما ينساب النهر شاهداً على خمسة آلاف عام.',
      en: 'Along the west bank stretches Minya’s sunlit Nile Corniche and fertile plain, facing towering east-bank limestone cliffs carved with Middle Kingdom tombs, rock temples, and sanctuaries—united by the timeless river.',
    },
    siteId: 'zawyet-sultan',
    siteLabel: { ar: 'اكتشف زاوية سلطان', en: 'Discover Zawyet Sultan' },
  },
  {
    num: '03',
    title: { ar: 'ملتقى الثورة الفنية والأديان', en: 'Crossroads of Art & Faith' },
    body: {
      ar: 'في المنيا أعلن إخناتون عاصمته أخت آتون، وتلاقت الفنون المصرية والإغريقية في مقبرة بيتوزيريس بتونا الجبل، وحفظت البهنسا برديات العالم الكلاسيكي وقبابها الإسلامية، بينما احتضنت جبال سمالوط محطات مسار العائلة المقدسة.',
      en: 'Here Akhenaten raised Akhetaten, Greek realism met Egyptian ritual in Petosiris’ tomb, El-Bahnasa preserved both classical papyri and Islamic shrines, and Samalut’s cliffs sheltered stations of the Holy Family route.',
    },
    siteId: 'tell-el-amarna',
    siteLabel: { ar: 'ادخل تل العمارنة', en: 'Enter Tell el-Amarna' },
  },
  {
    num: '04',
    title: { ar: 'عروس الصعيد وذاكرة الحاضر', en: 'Living Culture & Museums' },
    body: {
      ar: 'ليست المنيا متحفاً صامتاً للأحجار فحسب؛ بل هي موطن عميد الأدب العربي الدكتور طه حسين، ورمز الصمود الثقافي في متحف ملوي، ووجهة مشروع متحف إخناتون (آتون) المطل على النيل ليواصل سرد القصة للأجيال القادمة.',
      en: 'Minya is far more than stone antiquity—it is the birthplace of Taha Hussein, Dean of Arabic Literature, home to Mallawi Museum’s resilient recovery, and the site of the monumental Akhenaten Museum rising beside the Nile.',
    },
    siteId: 'mallawi-museum',
    siteLabel: { ar: 'قصة متحف ملوي', en: 'Mallawi Museum Story' },
  },
];

const MARQUEE_NAMES = {
  ar: ['بني حسن', 'تل العمارنة', 'تونا الجبل', 'الأشمونين', 'البهنسا', 'دير البرشا', 'إسطبل عنتر', 'جبل الطير', 'زاوية سلطان', 'متحف ملوي', 'الشيخ عبادة', 'متحف آتون'],
  en: ['Beni Hasan', 'Tell el-Amarna', 'Tuna el-Gebel', 'Hermopolis Magna', 'El-Bahnasa', 'Deir el-Bersha', 'Speos Artemidos', 'Gabal el-Teir', 'Zawyet Sultan', 'Mallawi Museum', 'Antinoopolis', 'Aten Museum'],
};

export const MinyaStoryShowcase: React.FC<MinyaStoryShowcaseProps> = ({
  onJumpJourney,
  onSelectSite,
}) => {
  const { lang, isRtl, t } = useApp();
  const { reducedMotion } = useMotionProfile();
  const sectionRef = useRef<HTMLElement | null>(null);
  const cornicheFrameRef = useRef<HTMLDivElement | null>(null);
  const nilePathRef = useRef<SVGPathElement | null>(null);
  const timelineWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed aperture expansion for Corniche panorama
      if (cornicheFrameRef.current) {
        gsap.fromTo(
          cornicheFrameRef.current,
          { clipPath: 'inset(6% 4% 6% 4% round 8px)', scale: 0.96 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 4px)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: cornicheFrameRef.current,
              start: 'top 88%',
              end: 'top 25%',
              scrub: true,
            },
          }
        );
      }

      // Scroll-drawn golden Nile River SVG spine
      if (nilePathRef.current && timelineWrapRef.current) {
        const len = nilePathRef.current.getTotalLength();
        gsap.set(nilePathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(nilePathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const marqueeItems = MARQUEE_NAMES[lang];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#0e0d0b] pt-20 md:pt-28 pb-16 overflow-hidden border-t border-[#261f17]"
    >
      {/* Dual Opposite-Direction Kinetic Exhibition Marquee */}
      <div
        dir="ltr"
        aria-hidden="true"
        className="w-full overflow-hidden border-y border-[#261f17] mb-16 md:mb-24 bg-[#12100d] divide-y divide-[#201a13]"
      >
        <div className="py-3.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...marqueeItems, ...marqueeItems].map((name, i) => (
              <span
                key={`top-${i}`}
                className="flex items-center gap-10 whitespace-nowrap font-display text-xl md:text-3xl text-[#e3c47a]/85"
              >
                <span>{name}</span>
                <span className="text-[#c8a252] text-sm">◆</span>
              </span>
            ))}
          </div>
        </div>
        <div className="py-2.5 overflow-hidden bg-[#0f0d0b]">
          <div className="animate-marquee-reverse flex items-center gap-10">
            {[...MARQUEE_NAMES[lang === 'ar' ? 'en' : 'ar'], ...MARQUEE_NAMES[lang === 'ar' ? 'en' : 'ar']].map(
              (name, i) => (
                <span
                  key={`bot-${i}`}
                  className="flex items-center gap-10 whitespace-nowrap text-xs md:text-sm tracking-[0.2em] text-[#a99b86]/75 uppercase"
                >
                  <span>{name}</span>
                  <span className="text-[#c8a252]/60 text-[10px]">◇</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Grand Corniche Welcome Plaque & Scroll-Aperture Panorama */}
      <div className="relative max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Scroll-rotating Aten-inspired geometric compass behind heading */}
        <RotatingAstrolabeRing className="absolute -top-16 end-2 md:end-10 w-52 h-52 md:w-72 md:h-72 opacity-55" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
          <div className="lg:col-span-7">
            <TextMaskReveal>
              <p className="text-xs md:text-sm tracking-[0.18em] text-[#c8a252] mb-3">
                {t('لوحة الاستقبال · كورنيش النيل', 'Welcome Plate · The Nile Corniche')}
              </p>
            </TextMaskReveal>
            <TextMaskReveal delay={0.1}>
              <h2
                className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-[#f5f0e6] leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                {t('حكاية عروس الصعيد', 'The Story of Minya')}
              </h2>
            </TextMaskReveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#d2c8b6] leading-[1.85]">
              {t(
                'قبل أن تدخل المقابر الصخرية أو المتاحف، قف لحظة على كورنيش النيل عند الغروب: هنا تتعانق المراكب البيضاء مع جبال التاريخ الممتدة على مرمى البصر.',
                'Before stepping into rock-cut tombs or museum halls, pause along the Nile Corniche at dusk—where quiet sails mirror limestone cliffs holding five millennia of memory.'
              )}
            </p>
          </div>
        </div>

        {/* Scroll-Scrubbed Corniche Panorama */}
        <figure
          ref={cornicheFrameRef}
          className="relative overflow-hidden rounded border border-[#3a2f22] bg-[#15120f] will-change-transform"
        >
          <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
            <SafeImage
              src={REAL_WIKIMEDIA_PHOTOS.minyaCorniche}
              alt={t(
                'صورة فوتوغرافية حقيقية لكورنيش النيل في محافظة المنيا',
                'Real documentary photograph of Minya Nile Corniche promenade'
              )}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e0d0b]/82 via-transparent to-transparent"
          />
          <figcaption className="absolute bottom-0 inset-x-0 p-5 md:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="font-display text-xl md:text-2xl font-bold text-[#f5f0e6]">
                {t('أهلاً بكم على ضفاف المنيا', 'Welcome to the Banks of Minya')}
              </p>
              <p className="text-xs text-[#e3c47a] tabular-nums mt-1">
                {t('28.0871° شمالاً · 30.7618° شرقاً · تصوير ميداني حقيقي · Wikimedia Commons', '28.0871° N · 30.7618° E · Real photograph · Wikimedia Commons')}
              </p>
            </div>
            <p className="text-xs text-[#d6cbb7] max-w-xs">
              {t('نقطة الالتقاء بين صعيد مصر الأعلى والوجه البحري.', 'The timeless bridge uniting Upper and Lower Egypt.')}
            </p>
          </figcaption>
        </figure>
      </div>

      {/* Animated SVG Nile River Timeline Telling Minya's 4 Acts */}
      <div
        ref={timelineWrapRef}
        className="relative max-w-[1140px] mx-auto px-5 md:px-10 mt-24 md:mt-32"
      >
        {/* Center Scroll-Drawn Golden River Path (Desktop) */}
        <svg
          viewBox="0 0 120 900"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-24 h-full opacity-85"
        >
          <path
            d="M60 0 C95 140, 25 260, 60 400 C95 540, 25 680, 60 900"
            stroke="#2f261c"
            strokeWidth="2"
            fill="none"
          />
          <path
            ref={nilePathRef}
            d="M60 0 C95 140, 25 260, 60 400 C95 540, 25 680, 60 900"
            stroke="#e3c47a"
            strokeWidth="2.4"
            fill="none"
          />
        </svg>

        <div className="space-y-16 md:space-y-24 relative z-10">
          {STORY_ACTS.map((act, idx) => {
            const alignEnd = idx % 2 === 1;
            return (
              <motion.div
                key={act.num}
                initial={reducedMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div
                  className={`md:col-span-5 ${
                    alignEnd ? 'md:col-start-8' : 'md:col-start-1'
                  }`}
                >
                  <div className="p-6 md:p-8 bg-[#15120f]/95 border border-[#2f261c] hover:border-[#c8a252]/70 rounded transition-colors">
                    <span className="text-xs tracking-[0.2em] text-[#c8a252] tabular-nums">
                      {t('الفصل', 'Act')} {act.num}
                    </span>
                    <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[#f5f0e6] leading-snug">
                      {act.title[lang]}
                    </h3>
                    <p className="mt-3 text-[15px] text-[#d2c8b6] leading-[1.85]">
                      {act.body[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectSite(act.siteId)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs md:text-sm text-[#e3c47a] hover:text-[#f5f0e6] transition-colors cursor-pointer"
                    >
                      <span>{act.siteLabel[lang]}</span>
                      {isRtl ? (
                        <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 3D Perspective Grand Exhibition Hall Feature */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 mt-24 md:mt-32">
        <TiltFrame maxTilt={4.5} className="rounded overflow-hidden border border-[#3a2f22] bg-[#15120f]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[280px] md:min-h-[380px] overflow-hidden">
              <SafeImage
                src={REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum}
                alt={t(
                  'صورة حقيقية لمبنى متحف إخناتون (آتون) المطل على النيل في مدينة المنيا',
                  'Real photograph of the Akhenaten (Aten) Museum overlooking the Nile in Minya'
                )}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#15120f]"
              />
            </div>

            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center bg-[#15120f]">
              <p className="text-xs tracking-[0.18em] text-[#c8a252] mb-3">
                {t('تجربة المتحف الرقمي', 'Digital Exhibition Experience')}
              </p>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-[#f5f0e6] leading-tight">
                {t('تجوّل عبر خمس حقب زمنية كأنك داخل صالة عرض عالمية', 'Walk Through Five Eras Like a Grand Museum Hall')}
              </h3>
              <p className="mt-4 text-sm md:text-base text-[#c9b48f] leading-relaxed">
                {t(
                  'حرّك المؤشر فوق اللوحة لاختبار عمق المنظور الثلاثي الأبعاد، ثم انزل لاستعراض رحلة العصور الخمسة التفاعلية.',
                  'Glide across the plate for subtle 3D exhibition depth, then step directly into the five-era scrollytelling journey below.'
                )}
              </p>
              <button
                type="button"
                onClick={onJumpJourney}
                className="mt-7 self-start inline-flex items-center gap-2 px-6 py-3 bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] font-semibold text-sm rounded transition-colors cursor-pointer min-h-[46px]"
              >
                <span>{t('الانتقال إلى العصور الخمسة', 'Enter Five Eras')}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </TiltFrame>
      </div>
      <ExhibitionDivider className="mt-20 md:mt-28" />
    </section>
  );
};
