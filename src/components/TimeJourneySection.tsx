import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { HISTORICAL_ERAS } from '../data/eras';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface TimeJourneySectionProps {
  onSelectSite: (siteId: string) => void;
}

export const TimeJourneySection: React.FC<TimeJourneySectionProps> = ({
  onSelectSite,
}) => {
  const { lang, isRtl, t } = useApp();
  const { reducedMotion } = useMotionProfile();
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);

  const activeEra = HISTORICAL_ERAS[activeIndex] ?? HISTORICAL_ERAS[0];

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    const ctx = gsap.context(() => {
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
        triggers.push(st);
      });
    }, sectionRef);

    return () => {
      triggers.forEach((st) => st.kill());
      ctx.revert();
    };
  }, []);

  const jumpToEra = (idx: number) => {
    setActiveIndex(idx);
    const target = chapterRefs.current[idx];
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      style={{ backgroundColor: activeEra.bgTone }}
      className="relative py-20 md:py-28 transition-colors duration-700 border-t border-[#261f17]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
            {t('الرحلة الزمنية', 'Chronological Journey')}
          </p>
          <h2
            className="font-display text-3xl md:text-5xl font-bold text-[#f5f0e6] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {t('خمس حقب شكّلت ذاكرة المنيا', 'Five Eras That Shaped Minya')}
          </h2>
          <p className="mt-4 text-base text-[#c9b48f] leading-relaxed max-w-2xl">
            {t(
              'تتبّع التحول التاريخي والمعماري عبر عصور مصر القديمة، والعصر اليوناني والروماني، والقبطي، والإسلامي، وصولاً إلى المتاحف الحديثة.',
              'Follow Minya’s layered historical transformation across Pharaonic, Greco-Roman, Coptic, Islamic, and modern heritage chapters.'
            )}
          </p>
        </div>

        {/* Sticky Minimal Era Index Rail */}
        <div className="sticky top-16 md:top-20 z-30 -mx-5 px-5 md:mx-0 md:px-0 py-3 mb-10 bg-[#0e0d0b]/88 backdrop-blur-md border-b border-[#2f261c]">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {HISTORICAL_ERAS.map((era, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => jumpToEra(idx)}
                  className={`px-3.5 py-2 text-xs md:text-sm rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#c8a252] text-[#0e0d0b] font-semibold'
                      : 'text-[#c9b48f] hover:text-[#f5f0e6] hover:bg-[#1e1913]'
                  }`}
                >
                  <span className="tabular-nums opacity-80">{era.order}</span>
                  <span>{era.title[lang]}</span>
                </button>
              );
            })}
          </div>
          {/* Thin progress indicator */}
          <div className="mt-2.5 h-px w-full bg-[#2a221a] overflow-hidden">
            <div
              className="h-full bg-[#c8a252] transition-all duration-500 ease-out"
              style={{ width: `${((activeIndex + 1) / HISTORICAL_ERAS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Desktop Split Scrollytelling Canvas / Stacked Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative Scroll Chapters */}
          <div className="lg:col-span-6 space-y-16 md:space-y-28 lg:pb-24">
            {HISTORICAL_ERAS.map((era, idx) => {
              const eraSites = era.keySiteIds
                .map((id) => ARCHAEOLOGICAL_SITES.find((s) => s.id === id))
                .filter((s): s is NonNullable<typeof s> => Boolean(s));

              const isCurrent = idx === activeIndex;

              return (
                <article
                  key={era.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className={`transition-opacity duration-500 ${
                    isCurrent ? 'opacity-100' : 'opacity-65 lg:opacity-45 hover:opacity-100'
                  }`}
                >
                  {/* Mobile inline image */}
                  <div className="lg:hidden mb-6 overflow-hidden rounded border border-[#2f261c] bg-[#15120f]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <SafeImage
                        src={era.image}
                        alt={era.imageCaption[lang]}
                        className="w-full h-full object-cover"
                        captionTitle={era.title[lang]}
                      />
                    </div>
                    <p className="px-4 py-2.5 text-[11px] text-[#b9ae9b] border-t border-[#261f17]">
                      {era.imageCaption[lang]}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 text-xs tracking-wider text-[#c8a252] mb-3 tabular-nums">
                    <span>{era.order}</span>
                    <span aria-hidden="true">/</span>
                    <span>{era.period[lang]}</span>
                  </div>

                  <h3 className="font-display text-2xl md:text-4xl font-bold text-[#f5f0e6] leading-snug">
                    {era.title[lang]}
                  </h3>
                  <p className="mt-2 text-base md:text-lg text-[#e3c47a]/90 font-light">
                    {era.subtitle[lang]}
                  </p>

                  <p className="mt-5 text-[15px] md:text-base text-[#d7cebe] leading-[1.85] max-w-prose">
                    {era.narrative[lang]}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#2f261c] pt-5">
                    {era.highlights.map((hl, i) => (
                      <li
                        key={i}
                        className="text-sm text-[#c9b48f] leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-[#c8a252] mt-1 tabular-nums text-xs shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{hl[lang]}</span>
                      </li>
                    ))}
                  </ul>

                  {eraSites.length > 0 && (
                    <div className="mt-6 pt-5 border-t border-[#261f17]">
                      <p className="text-xs text-[#b9ae9b] mb-3">
                        {t('أبرز مواقع هذه الحقبة:', 'Key sites from this era:')}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {eraSites.map((site) => (
                          <button
                            key={site.id}
                            type="button"
                            onClick={() => onSelectSite(site.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#f5f0e6] bg-[#1a1611] hover:bg-[#272017] border border-[#3a2f22] hover:border-[#c8a252] rounded transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>{site.name[lang]}</span>
                            {isRtl ? (
                              <ArrowUpLeft className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
                            ) : (
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Sticky Cinematic Visual Frame (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-40">
            <div className="overflow-hidden rounded border border-[#3a2f22] bg-[#15120f] shadow-2xl">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEra.id}
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <SafeImage
                      src={activeEra.image}
                      alt={activeEra.imageCaption[lang]}
                      className="w-full h-full object-cover"
                      captionTitle={activeEra.title[lang]}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b]/85 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#e3c47a] tabular-nums mb-1">
                      {activeEra.order} · {activeEra.period[lang]}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#f5f0e6]">
                      {activeEra.title[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 py-3.5 bg-[#12100d] border-t border-[#261f17] flex items-center justify-between gap-4 text-xs text-[#b9ae9b]">
                <span>{activeEra.imageCaption[lang]}</span>
                <span className="tabular-nums shrink-0 text-[#c8a252]">
                  {activeIndex + 1} / {HISTORICAL_ERAS.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
