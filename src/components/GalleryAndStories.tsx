import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, LayoutGrid, Maximize2, Orbit, X, BookOpen } from 'lucide-react';
import { REAL_WIKIMEDIA_PHOTOS } from '../data/assets';
import {
  HISTORICAL_FACTS,
  HISTORICAL_STORIES,
  MEDIA_RESOURCES,
} from '../data/storiesAndFacts';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';
import { TimeLensComparison } from './TimeLensComparison';
import { TiltFrame } from './TiltFrame';
import { CoverflowGallery3D, GalleryItemData } from './CoverflowGallery3D';
import {
  FloatingEmberField,
  RotatingAstrolabeRing,
  TextMaskReveal,
} from './MotionPrimitives';

interface GalleryAndStoriesProps {
  onSelectSite: (siteId: string) => void;
}

const GALLERY_ITEMS = [
  {
    id: 'gal-corniche',
    src: REAL_WIKIMEDIA_PHOTOS.minyaCorniche,
    title: { ar: 'كورنيش النيل بالمنيا', en: 'Minya Nile Corniche' },
    caption: {
      ar: 'صورة ميدانية حقيقية لواجهة كورنيش النيل بالمنيا · Wikimedia Commons.',
      en: 'Real field photograph of the Minya Nile Corniche waterfront · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-gabal-el-teir',
    src: REAL_WIKIMEDIA_PHOTOS.deirAdraChurch,
    title: { ar: 'كنيسة السيدة العذراء – دير جبل الطير', en: 'Church of the Virgin Mary — Gabal el-Teir' },
    caption: {
      ar: 'صورة حقيقية لكنيسة السيدة العذراء الأثرية بسمالوط على مسار العائلة المقدسة · Wikimedia Commons.',
      en: 'Real photograph of the historic Church of the Virgin Mary at Gabal el-Teir, Samalut · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-beni-hasan',
    src: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    title: { ar: 'واجهات مقابر بني حسن', en: 'Beni Hasan Rock-Cut Tombs' },
    caption: {
      ar: 'صورة حقيقية لمداخل المقابر الصخرية للدولة الوسطى شرق النيل · Wikimedia Commons.',
      en: 'Real photograph of Middle Kingdom rock-cut tombs east of the Nile · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-wrestling',
    src: REAL_WIKIMEDIA_PHOTOS.beniHasanWrestling,
    title: { ar: 'نقوش المصارعة في بني حسن', en: 'Beni Hasan Wrestling Reliefs' },
    caption: {
      ar: 'تفصيل حقيقي لجدارية المصارعة الشهيرة من مقبرة رقم 15 ببني حسن · Wikimedia Commons.',
      en: 'Authentic wall-painting detail of wrestling scenes from Tomb 15 at Beni Hasan · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-amarna',
    src: REAL_WIKIMEDIA_PHOTOS.amarnaTemple,
    title: { ar: 'معبد آتون الصغير – تل العمارنة', en: 'Small Aten Temple — Amarna' },
    caption: {
      ar: 'صورة حقيقية لبقايا معبد آتون الصغير في عاصمة إخناتون · Wikimedia Commons.',
      en: 'Real photograph of the Small Aten Temple ruins at Tell el-Amarna · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-stela',
    src: REAL_WIKIMEDIA_PHOTOS.amarnaStela,
    title: { ar: 'لوحة حدود أخت آتون', en: 'Amarna Boundary Stela A' },
    caption: {
      ar: 'صورة حقيقية للوحة الحدود المنحوتة في الصخر لإعلان حدود العاصمة القديمة · Wikimedia Commons.',
      en: 'Real photograph of rock-cut Boundary Stela A marking Akhetaten · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-tuna',
    src: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    title: { ar: 'مقبرة بيتوزيريس – تونا الجبل', en: 'Tomb of Petosiris — Tuna el-Gebel' },
    caption: {
      ar: 'صورة حقيقية لواجهة مقبرة بيتوزيريس التي تمزج الفن المصري باليوناني · Wikimedia Commons.',
      en: 'Real photograph of the facade of Petosiris’ tomb at Tuna el-Gebel · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-ashmunein',
    src: REAL_WIKIMEDIA_PHOTOS.ashmuneinBasilica,
    title: { ar: 'بازيليكا الأشمونين', en: 'Ashmunein Basilica Ruins' },
    caption: {
      ar: 'صورة حقيقية لأعمدة البازيليكا الأثرية في هيرموبوليس ماجنا · Wikimedia Commons.',
      en: 'Real photograph of the basilica colonnade at Hermopolis Magna (Ashmunein) · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-pyramid',
    src: REAL_WIKIMEDIA_PHOTOS.zawyetPyramid,
    title: { ar: 'هرم زاوية سلطان المدرج', en: 'Zawyet Sultan Step Pyramid' },
    caption: {
      ar: 'صورة حقيقية للهرم المدرج الصغير على الضفة الشرقية لنهر النيل · Wikimedia Commons.',
      en: 'Real photograph of the small step pyramid on the east bank of the Nile · Wikimedia Commons.',
    },
  },
  {
    id: 'gal-museum',
    src: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    title: { ar: 'متحف إخناتون (آتون) بالمنيا', en: 'Akhenaten (Aten) Museum' },
    caption: {
      ar: 'صورة حقيقية للمبنى الهرمي لمتحف إخناتون المطل على النيل · Wikimedia Commons.',
      en: 'Real photograph of the pyramidal Akhenaten Museum beside the Nile · Wikimedia Commons.',
    },
  },
];

export const GalleryAndStories: React.FC<GalleryAndStoriesProps> = ({
  onSelectSite,
}) => {
  const { lang, t } = useApp();
  const { reducedMotion } = useMotionProfile();
  const [lightboxItem, setLightboxItem] = useState<GalleryItemData | null>(null);
  const [galleryView, setGalleryView] = useState<'3d' | 'grid'>('3d');
  const [activeStoryId, setActiveStoryId] = useState<string>(HISTORICAL_STORIES[0].id);

  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxItem]);

  const activeStory =
    HISTORICAL_STORIES.find((s) => s.id === activeStoryId) ?? HISTORICAL_STORIES[0];

  return (
    <section
      id="gallery"
      className="relative py-20 md:py-28 bg-[#0e0d0b] border-t border-[#261f17] space-y-24 overflow-hidden"
    >
      <RotatingAstrolabeRing className="absolute top-32 -end-20 w-80 h-80 opacity-22" />
      <FloatingEmberField />
      {/* Interactive Time Lens Slider */}
      <TimeLensComparison />

      {/* Visual Gallery (3D Coverflow default + Grid toggle) */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 pt-12 border-t border-[#261f17]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <TextMaskReveal>
              <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
                {t('المعرض البصري', 'Visual Gallery')}
              </p>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#f5f0e6]">
                {t('صور حقيقية من مواقع المنيا', 'Real Photographs of Minya')}
              </h2>
            </TextMaskReveal>
            <p className="mt-3 text-sm md:text-base text-[#c9b48f] leading-relaxed">
              {t(
                'صور فوتوغرافية ميدانية حقيقية موثقة عبر أرشيف Wikimedia Commons (رخص مشاع إبداعي وملكية عامة)، مع تفعيل بديل محلي تلقائياً إذا انقطع الاتصال أو حُجبت الروابط الخارجية.',
                'Real documentary photographs sourced from Wikimedia Commons (CC / Public Domain), with an automatic local illustrative fallback if offline or blocked.'
              )}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t('طريقة عرض المعرض', 'Gallery view mode')}
            className="inline-flex items-center gap-1 p-1 bg-[#15120f] border border-[#2f261c] rounded self-start lg:self-auto shrink-0"
          >
            {[
              { id: '3d' as const, icon: Orbit, ar: 'عرض ثلاثي الأبعاد', en: '3D Carousel' },
              { id: 'grid' as const, icon: LayoutGrid, ar: 'شبكة الصور', en: 'Grid View' },
            ].map((mode) => {
              const Icon = mode.icon;
              const active = galleryView === mode.id;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setGalleryView(mode.id)}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-[#0e0d0b] font-semibold' : 'text-[#c9b48f] hover:text-[#f5f0e6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-view-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#c8a252] rounded z-0"
                    />
                  )}
                  <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                  <span className="relative z-10">{t(mode.ar, mode.en)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {galleryView === '3d' ? (
            <motion.div
              key="gallery-3d"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <CoverflowGallery3D
                items={GALLERY_ITEMS}
                onOpenLightbox={(item) => setLightboxItem(item)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="gallery-grid"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {GALLERY_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
                  whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.65, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltFrame maxTilt={4.5} className="rounded h-full">
                    <figure className="card-sheen group h-full bg-[#15120f] border border-[#2b231a] hover:border-[#c8a252]/70 rounded overflow-hidden transition-colors">
                      <button
                        type="button"
                        onClick={() => setLightboxItem(item)}
                        className="relative aspect-[16/10] w-full overflow-hidden block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252]"
                      >
                        <SafeImage
                          src={item.src}
                          alt={item.caption[lang]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          captionTitle={item.title[lang]}
                        />
                        <span className="absolute bottom-3 end-3 p-2 bg-[#0e0d0b]/80 border border-[#c8a252]/40 rounded text-[#e3c47a] opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>
                      <figcaption className="p-4">
                        <p className="font-display text-lg font-bold text-[#f5f0e6]">
                          {item.title[lang]}
                        </p>
                        <p className="mt-1 text-xs text-[#b9ae9b] leading-relaxed">
                          {item.caption[lang]}
                        </p>
                      </figcaption>
                    </figure>
                  </TiltFrame>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Historical Stories */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 pt-16 border-t border-[#261f17]">
        <div className="max-w-2xl mb-10">
          <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
            {t('قصص تاريخية تفاعلية', 'Interactive Historical Stories')}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#f5f0e6]">
            {t('فصول مختارة من قلب الصعيد الأوسط', 'Curated Chapters from Middle Egypt')}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Story Selector List */}
          <div className="lg:col-span-4 divide-y divide-[#2a221a] border-y border-[#2a221a]">
            {HISTORICAL_STORIES.map((story) => {
              const active = story.id === activeStory.id;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => setActiveStoryId(story.id)}
                  className={`w-full py-5 px-3 text-start transition-colors cursor-pointer ${
                    active ? 'bg-[#171411]' : 'hover:bg-[#14110e]'
                  }`}
                >
                  <p className="text-xs text-[#c8a252] mb-1">{story.readTime[lang]}</p>
                  <p
                    className={`font-display text-xl font-bold leading-snug ${
                      active ? 'text-[#e3c47a]' : 'text-[#f5f0e6]'
                    }`}
                  >
                    {story.title[lang]}
                  </p>
                  <p className="mt-1.5 text-xs text-[#b9ae9b]">{story.subtitle[lang]}</p>
                </button>
              );
            })}
          </div>

          {/* Active Story Reader with Smooth Cross-Fade */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeStory.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#15120f] border border-[#2f261c] rounded overflow-hidden"
              >
                <div className="aspect-[16/8] w-full overflow-hidden">
                  <SafeImage
                    src={activeStory.image}
                    alt={activeStory.title[lang]}
                    className="w-full h-full object-cover"
                    captionTitle={activeStory.title[lang]}
                  />
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6]">
                      {activeStory.title[lang]}
                    </h3>
                    <p className="mt-1 text-sm text-[#c9b48f]">{activeStory.subtitle[lang]}</p>
                  </div>

                  <div className="space-y-5">
                    {activeStory.chapters.map((chapter, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <h4 className="text-sm font-semibold text-[#e3c47a] flex items-center gap-2">
                          <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{chapter.heading[lang]}</span>
                        </h4>
                        <p className="text-[15px] text-[#d9d0be] leading-[1.85] max-w-prose">
                          {chapter.body[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-5 border-t border-[#261f17] flex flex-wrap items-center justify-between gap-4 text-xs text-[#a89b87]">
                    <span>{activeStory.sourceNote[lang]}</span>
                    <button
                      type="button"
                      onClick={() => onSelectSite(activeStory.siteId)}
                      className="text-[#e3c47a] hover:text-[#f5f0e6] font-medium underline underline-offset-4 cursor-pointer"
                    >
                      {t('استعرض ملف الموقع الأثري', 'View Archaeological Site File')}
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Historical Facts Grid */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 pt-16 border-t border-[#261f17]">
        <div className="max-w-2xl mb-10">
          <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
            {t('حقائق تاريخية موثقة', 'Verified Historical Facts')}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#f5f0e6]">
            {t('محطات بارزة من أرشيف المحافظة', 'Highlights from the Archive')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {HISTORICAL_FACTS.map((item) => (
            <div
              key={item.id}
              className="pt-5 border-t border-[#2f261c] flex flex-col justify-between"
            >
              <div>
                <span className="text-xs text-[#c8a252] tabular-nums">{item.numberLabel}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#f5f0e6]">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-sm text-[#c9b48f] leading-relaxed">
                  {item.fact[lang]}
                </p>
              </div>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#b9ae9b] hover:text-[#e3c47a] transition-colors"
              >
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                <span>{item.sourceName}</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Archival & Media Reference Library (Zero fake video players) */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 pt-16 border-t border-[#261f17]">
        <div className="max-w-2xl mb-8">
          <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
            {t('مكتبة التوثيق والوسائط الرسمية', 'Official Documentation & Media Directory')}
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6]">
            {t('روابط الأرشيفات العلمية والمرئية المعتمدة', 'Verified Academic & Visual Archives')}
          </h2>
          <p className="mt-2 text-sm text-[#b9ae9b]">
            {t(
              'لا نضمّن مقاطع فيديو غير مرخصة أو روابط وهمية؛ توجّهك البطاقات التالية مباشرة إلى البوابات الرسمية والمؤسسات البحثية المالكة للمواد الموثقة.',
              'Rather than embedding unlicensed or placeholder videos, these links connect directly to official agencies and research archives holding verified media.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MEDIA_RESOURCES.map((res) => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 bg-[#15120f] border border-[#2b231a] hover:border-[#c8a252] rounded flex flex-col justify-between transition-colors"
            >
              <div>
                <p className="text-xs text-[#c8a252] mb-2">{res.institution}</p>
                <h3 className="font-display text-xl font-bold text-[#f5f0e6] group-hover:text-[#e3c47a] transition-colors">
                  {res.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm text-[#c9b48f] leading-relaxed">
                  {res.description[lang]}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#e3c47a]">
                <span>{t('زيارة المصدر الرسمي', 'Visit Official Archive')}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Spring-Animated Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[1000] bg-[#0e0d0b]/95 flex items-center justify-center p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label={t('إغلاق الصورة', 'Close lightbox')}
              className="absolute top-5 end-5 p-2.5 text-[#f5f0e6] bg-[#1a1611] border border-[#3a2f22] rounded hover:border-[#c8a252] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.figure
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl w-full bg-[#15120f] border border-[#2f261c] rounded overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <SafeImage
                src={lightboxItem.src}
                alt={lightboxItem.caption[lang]}
                className="w-full max-h-[75vh] object-contain bg-[#0e0d0b]"
              />
              <figcaption className="p-4 md:p-5 border-t border-[#261f17]">
                <p className="font-display text-xl font-bold text-[#f5f0e6]">
                  {lightboxItem.title[lang]}
                </p>
                <p className="mt-1 text-xs text-[#b9ae9b]">{lightboxItem.caption[lang]}</p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
