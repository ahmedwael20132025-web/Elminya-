import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { REAL_WIKIMEDIA_PHOTOS } from '../data/assets';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';

const INTRO_SLIDES = [
  {
    src: REAL_WIKIMEDIA_PHOTOS.minyaCorniche,
    label: { ar: 'كورنيش النيل · المنيا', en: 'Minya Nile Corniche' },
    num: '01',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    label: { ar: 'مقابر بني حسن الصخرية', en: 'Beni Hasan Rock Tombs' },
    num: '02',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.amarnaTemple,
    label: { ar: 'تل العمارنة · أخت آتون', en: 'Tell el-Amarna' },
    num: '03',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    label: { ar: 'تونا الجبل · بيتوزيريس', en: 'Tuna el-Gebel' },
    num: '04',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    label: { ar: 'متحف إخناتون (آتون)', en: 'Akhenaten Museum' },
    num: '05',
  },
];

// Lightweight static ember positions (pure CSS transform/opacity — zero JS frame loop)
const INTRO_EMBERS = [
  { left: '12%', bottom: '18%', delay: '0s', dur: '7.2s', size: 3 },
  { left: '24%', bottom: '28%', delay: '0.8s', dur: '6.5s', size: 2 },
  { left: '38%', bottom: '14%', delay: '1.5s', dur: '8.0s', size: 3 },
  { left: '62%', bottom: '22%', delay: '0.4s', dur: '7.0s', size: 2 },
  { left: '76%', bottom: '16%', delay: '1.9s', dur: '8.4s', size: 3 },
  { left: '86%', bottom: '30%', delay: '1.1s', dur: '6.8s', size: 2 },
  { left: '49%', bottom: '12%', delay: '2.2s', dur: '7.6s', size: 2 },
  { left: '30%', bottom: '35%', delay: '2.6s', dur: '8.2s', size: 2 },
];

const SHOW_DURATION_MS = 5200;
const GATE_PART_MS = 1100;
const SLIDE_INTERVAL_MS = 980;

export const OpeningCurtain: React.FC = () => {
  const { lang, t } = useApp();
  const { reducedMotion } = useMotionProfile();
  const [stage, setStage] = useState<'playing' | 'parting' | 'done'>(() => {
    if (reducedMotion) return 'done';
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/site/')) {
      return 'done';
    }
    return 'playing';
  });
  const [slideIdx, setSlideIdx] = useState(0);

  // Store timers in refs so state transitions never reset or leak them
  const intervalRef = useRef<number | null>(null);
  const partTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (reducedMotion || stage === 'done') return;

    intervalRef.current = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % INTRO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    partTimerRef.current = window.setTimeout(() => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setStage('parting');
    }, SHOW_DURATION_MS);

    doneTimerRef.current = window.setTimeout(() => {
      setStage('done');
    }, SHOW_DURATION_MS + GATE_PART_MS);

    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
      if (partTimerRef.current !== null) window.clearTimeout(partTimerRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
    };
    // Run once on mount; skipIntro/timers manage subsequent transitions directly
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  const skipIntro = () => {
    if (stage !== 'playing') return;
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (partTimerRef.current !== null) window.clearTimeout(partTimerRef.current);
    if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);

    setStage('parting');
    doneTimerRef.current = window.setTimeout(() => {
      setStage('done');
    }, GATE_PART_MS);
  };

  if (stage === 'done' || reducedMotion) return null;

  const isParting = stage === 'parting';
  const currentSlide = INTRO_SLIDES[slideIdx];

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[1500] overflow-hidden select-none ${
        isParting ? 'pointer-events-none' : ''
      }`}
    >
      {/* Left & Right Obsidian Stone Temple Gates — pure GPU translateX */}
      <motion.div
        initial={false}
        animate={{ x: isParting ? '-100%' : '0%' }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        style={{ willChange: 'transform' }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#0a0908] border-r border-[#c8a252]/45"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(circle at 100% 50%, rgba(200,162,82,0.18), transparent 55%)',
          }}
        />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ x: isParting ? '100%' : '0%' }}
        transition={{ duration: 1.05, ease: [0.76, 0, 0.24, 1] }}
        style={{ willChange: 'transform' }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#0a0908] border-l border-[#c8a252]/45"
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(circle at 0% 50%, rgba(200,162,82,0.18), transparent 55%)',
          }}
        />
      </motion.div>

      {/* Center Multi-Stage Cinema Opening */}
      <motion.div
        initial={false}
        animate={{
          opacity: isParting ? 0 : 1,
          scale: isParting ? 1.08 : 1,
        }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
      >
        {/* Subtle Corner Architectural Brackets */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.55, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-5 sm:inset-8 md:inset-12 border border-[#c8a252]/20"
        >
          <span className="absolute -top-px -left-px w-6 h-6 border-t-2 border-l-2 border-[#e3c47a]" />
          <span className="absolute -top-px -right-px w-6 h-6 border-t-2 border-r-2 border-[#e3c47a]" />
          <span className="absolute -bottom-px -left-px w-6 h-6 border-b-2 border-l-2 border-[#e3c47a]" />
          <span className="absolute -bottom-px -right-px w-6 h-6 border-b-2 border-r-2 border-[#e3c47a]" />
        </motion.div>

        {/* Rising Pure-CSS Golden Dust Motes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {INTRO_EMBERS.map((e, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#e3c47a] animate-ember-rise"
              style={{
                left: e.left,
                bottom: e.bottom,
                width: e.size,
                height: e.size,
                animationDelay: e.delay,
                animationDuration: e.dur,
              }}
            />
          ))}
        </div>

        {/* Expanding Horizon Light Beam */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: [0, 0.9, 0.4] }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#e3c47a] to-transparent"
        />

        {/* Breathing Golden Aura */}
        <div
          className="pointer-events-none absolute w-[420px] h-[420px] md:w-[640px] md:h-[640px] rounded-full animate-breathe-glow"
          style={{
            background:
              'radial-gradient(circle, rgba(227,196,122,0.34) 0%, rgba(200,162,82,0.1) 46%, transparent 72%)',
          }}
        />

        {/* Diagonal Light Sweep Across Opening */}
        <div
          className="pointer-events-none absolute inset-y-0 w-1/3 animate-gold-sweep opacity-35"
          style={{
            background:
              'linear-gradient(105deg, transparent 0%, rgba(227,196,122,0.22) 50%, transparent 100%)',
          }}
        />

        {/* Twin Counter-Rotating Astrolabe Rings + Smooth Crossfading Diamond Photo Portal */}
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 flex items-center justify-center mb-6">
          {/* Outer Clockwise Ring (pure CSS spin — zero JS cost) */}
          <svg
            viewBox="0 0 260 260"
            fill="none"
            className="absolute inset-0 w-full h-full text-[#e3c47a] animate-spin-slow"
          >
            <circle cx="130" cy="130" r="124" stroke="currentColor" strokeWidth="0.9" strokeDasharray="6 8" opacity="0.65" />
            <circle cx="130" cy="130" r="110" stroke="currentColor" strokeWidth="0.5" opacity="0.4" />
            <polygon points="130,6 135,16 125,16" fill="currentColor" opacity="0.9" />
            <polygon points="130,254 135,244 125,244" fill="currentColor" opacity="0.9" />
          </svg>

          {/* Inner Counter-Clockwise Ring */}
          <svg
            viewBox="0 0 260 260"
            fill="none"
            className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] text-[#c8a252] animate-spin-reverse-slow"
          >
            <circle cx="130" cy="130" r="114" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 7" opacity="0.55" />
            <circle cx="130" cy="130" r="96" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />
          </svg>

          {/* Diamond Aperture — All 5 images mounted once & crossfaded via GPU opacity only */}
          <motion.div
            initial={{ scale: 0.2, rotate: 45, opacity: 0 }}
            animate={{ scale: 1, rotate: 45, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 overflow-hidden border border-[#e3c47a] bg-[#1a1611]"
          >
            <div className="absolute -inset-9 -rotate-45">
              {INTRO_SLIDES.map((slide, idx) => {
                const active = idx === slideIdx;
                return (
                  <div
                    key={slide.num}
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active ? 'scale(1.04)' : 'scale(1.16)',
                      transition:
                        'opacity 0.65s ease-out, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
                      willChange: 'opacity, transform',
                    }}
                    className="absolute inset-0"
                  >
                    <SafeImage
                      src={slide.src}
                      alt=""
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
              <div className="absolute inset-0 bg-[#0e0d0b]/18 pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Live Landmark Indicator */}
        <div className="h-5 overflow-hidden mb-3 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentSlide.num}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] text-[#e3c47a] tabular-nums"
            >
              {currentSlide.num} / {String(INTRO_SLIDES.length).padStart(2, '0')} · {currentSlide.label[lang]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Kinetic Masked Title Reveal */}
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-[#f5f0e6] tracking-wide"
          >
            {t('المنيا الخالدة', 'MINYA ETERNAL')}
          </motion.h2>
        </div>

        <div className="overflow-hidden mt-2.5">
          <motion.p
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 0.9 }}
            transition={{ duration: 0.85, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm md:text-base text-[#c9b48f] text-center"
          >
            {t(
              'عروس الصعيد · رحلة سينمائية عبر 5000 عام من الحضارة',
              'Bride of Upper Egypt · A 5,000-Year Cinematic Journey'
            )}
          </motion.p>
        </div>

        {/* Golden Progress Track Synchronized to Full Intro */}
        <div className="mt-7 w-48 sm:w-64 h-[2px] bg-[#2a221a] overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: SHOW_DURATION_MS / 1000, ease: 'linear' }}
            style={{ transformOrigin: lang === 'ar' ? 'right' : 'left', willChange: 'transform' }}
            className="h-full w-full bg-gradient-to-r from-[#987a3d] via-[#e3c47a] to-[#f5f0e6]"
          />
        </div>

        {/* Instant Skip Intro Control */}
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          onClick={skipIntro}
          className="mt-6 px-5 py-2 text-xs text-[#c9b48f] hover:text-[#f5f0e6] border border-[#3a2f22] hover:border-[#e3c47a] bg-[#0e0d0b]/50 rounded transition-colors cursor-pointer"
        >
          {t('دخول فوري للمعرض', 'Skip Intro')}
        </motion.button>
      </motion.div>
    </div>
  );
};
