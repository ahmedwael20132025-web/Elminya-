import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Compass } from 'lucide-react';
import { REAL_WIKIMEDIA_PHOTOS } from '../data/assets';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { GoldenDustCanvas } from './GoldenDustCanvas';
import { FloatingEmberField } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onStartStory: () => void;
  onExploreSites: () => void;
}

const HERO_SCENES = [
  {
    id: 'corniche',
    index: '01',
    image: REAL_WIKIMEDIA_PHOTOS.minyaCorniche,
    label: { ar: 'كورنيش النيل', en: 'Nile Corniche' },
    alt: {
      ar: 'صورة حقيقية لكورنيش النيل في محافظة المنيا · Wikimedia Commons',
      en: 'Real photograph of the Minya Nile Corniche · Wikimedia Commons',
    },
  },
  {
    id: 'cliffs',
    index: '02',
    image: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    label: { ar: 'جروف بني حسن', en: 'Beni Hasan' },
    alt: {
      ar: 'صورة حقيقية لمقابر بني حسن الصخرية بالمنيا · Wikimedia Commons',
      en: 'Real photograph of Beni Hasan rock-cut tombs · Wikimedia Commons',
    },
  },
  {
    id: 'museum',
    index: '03',
    image: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    label: { ar: 'متحف آتون', en: 'Aten Museum' },
    alt: {
      ar: 'صورة حقيقية لمتحف إخناتون (آتون) المطل على النيل بالمنيا · Wikimedia Commons',
      en: 'Real photograph of the Akhenaten (Aten) Museum on the Nile in Minya · Wikimedia Commons',
    },
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartStory,
  onExploreSites,
}) => {
  const { t, lang } = useApp();
  const { reducedMotion } = useMotionProfile();
  const [sceneIdx, setSceneIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const currentScene = HERO_SCENES[sceneIdx];

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6400);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !backdropRef.current || !contentRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(backdropRef.current, {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -12,
        opacity: 0.18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#0e0d0b]"
    >
      {/* Dramatic Real-Photography Multi-Scene Backdrop */}
      <div
        ref={backdropRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentScene.id}
            initial={reducedMotion ? false : { opacity: 0, scale: 1.16 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            <div className="w-full h-full animate-ken-burns">
              <SafeImage
                src={currentScene.image}
                alt={currentScene.alt[lang]}
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Measured contrast scrims & volumetric sunbeams */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0e0d0b] via-[#0e0d0b]/54 to-[#0e0d0b]/36 z-[2]"
      />
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0.25 }}
        animate={reducedMotion ? undefined : { opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            'linear-gradient(125deg, rgba(227,196,122,0.22) 0%, transparent 32%, transparent 65%, rgba(200,162,82,0.16) 100%)',
        }}
      />

      {/* Subtle spinning Aten-inspired watermark ring */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -end-24 w-[380px] h-[380px] md:w-[540px] md:h-[540px] text-[#e3c47a]/15 animate-spin-slow z-[4]"
      >
        <circle cx="130" cy="130" r="122" stroke="currentColor" strokeWidth="0.7" strokeDasharray="6 9" />
        <circle cx="130" cy="130" r="98" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="130" cy="130" r="70" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 6" />
      </svg>

      {/* Quiet drifting golden dust particles + CSS rising embers */}
      <GoldenDustCanvas />
      <FloatingEmberField className="z-[5]" />

      {/* Main Welcome Plaque & Choreographed Typography Entrance */}
      <div
        ref={contentRef}
        className="relative z-20 max-w-[1280px] w-full mx-auto px-5 md:px-10 pt-28 pb-12 md:pb-16"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: lang === 'ar' ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-5"
          >
            <svg viewBox="0 0 80 14" className="w-16 h-3 text-[#e3c47a] shrink-0" fill="none" aria-hidden="true">
              <motion.line
                x1="0"
                y1="7"
                x2="66"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.2"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.45 }}
              />
              <motion.polygon
                points="73,3 79,7 73,11 67,7"
                fill="currentColor"
                initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.95 }}
              />
            </svg>
            <p className="text-xs md:text-sm tracking-[0.18em] text-[#e3c47a]">
              {t('أهلاً بكم في معرض عروس الصعيد', 'Welcome to the Bride of Upper Egypt')}
            </p>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={reducedMotion ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`font-display font-bold text-[#f5f0e6] leading-[1.06] tracking-tight ${
                lang === 'ar'
                  ? 'text-[clamp(2.9rem,7vw,5.8rem)]'
                  : 'text-[clamp(2.7rem,6.5vw,5.4rem)]'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {t('المنيا الخالدة', 'MINYA ETERNAL')}
            </motion.h1>
          </div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base md:text-xl text-[#e2d9c8] leading-relaxed max-w-2xl"
          >
            {t(
              'صور فوتوغرافية حقيقية وتجربة متحفية تروي حكاية المنيا من كورنيش النيل حتى جروف بني حسن وتل العمارنة وتونا الجبل ومتحف آتون.',
              'Real field photography and cinematic motion telling Minya’s living story — from the Nile Corniche to Beni Hasan, Tell el-Amarna, Tuna el-Gebel, and the Aten Museum.'
            )}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 md:mt-10 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onStartStory}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] font-semibold text-sm md:text-base rounded transition-colors cursor-pointer min-h-[48px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f0e6]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-white/35 -skew-x-12 animate-gold-sweep"
              />
              <span className="relative z-10">{t('ابدأ حكاية المنيا', 'Begin the Story')}</span>
              <ArrowDown className="relative z-10 w-4 h-4 animate-bounce" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreSites}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0e0d0b]/50 backdrop-blur-sm hover:bg-[#f5f0e6]/12 text-[#f5f0e6] border border-[#c9b48f]/55 hover:border-[#e3c47a] font-medium text-sm md:text-base rounded transition-colors cursor-pointer min-h-[48px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252]"
            >
              <Compass className="w-4 h-4 text-[#e3c47a]" aria-hidden="true" />
              <span>{t('ادخل موسوعة الآثار', 'Enter Archive')}</span>
            </button>
          </motion.div>
        </div>

        {/* Bottom Exhibition Scene Switcher + Real Photography Source Credit */}
        <div className="mt-14 md:mt-16 pt-6 border-t border-[#f5f0e6]/18 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="flex flex-wrap items-center gap-4 md:gap-7">
            {HERO_SCENES.map((scene, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className="group flex flex-col items-start gap-1.5 cursor-pointer text-start focus-visible:outline-none"
                >
                  <div className="flex items-center gap-2 text-xs md:text-sm whitespace-nowrap">
                    <span className={`tabular-nums ${active ? 'text-[#e3c47a]' : 'text-[#8e8270]'}`}>
                      {scene.index}
                    </span>
                    <span className={`transition-colors ${active ? 'text-[#f5f0e6] font-medium' : 'text-[#b9ae9b] group-hover:text-[#f5f0e6]'}`}>
                      {scene.label[lang]}
                    </span>
                  </div>
                  <div className="h-[2px] w-20 sm:w-24 bg-[#f5f0e6]/15 overflow-hidden">
                    {active && (
                      <motion.div
                        key={`bar-${sceneIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: reducedMotion ? 0 : 6.4, ease: 'linear' }}
                        style={{ transformOrigin: lang === 'ar' ? 'right' : 'left' }}
                        className="h-full w-full bg-[#e3c47a]"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] text-[#c9b48f]/90">
            {t(
              'صور فوتوغرافية حقيقية موثقة من أرشيف Wikimedia Commons (مع بديل محلي احتياطي عند انقطاع الشبكة).',
              'Real documentary photographs sourced from Wikimedia Commons (with automatic local offline fallback).'
            )}
          </p>
        </div>
      </div>
    </section>
  );
};
