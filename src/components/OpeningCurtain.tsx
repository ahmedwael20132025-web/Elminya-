import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { REAL_WIKIMEDIA_PHOTOS } from '../data/assets';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';

const INTRO_SLIDES = [
  {
    src: REAL_WIKIMEDIA_PHOTOS.minyaCorniche,
    label: { ar: 'كورنيش النيل · عروس الصعيد', en: 'Minya Nile Corniche' },
    num: '01',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.beniHasan,
    label: { ar: 'مقابر بني حسن الصخرية', en: 'Beni Hasan Rock Tombs' },
    num: '02',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.amarnaTemple,
    label: { ar: 'تل العمارنة · أخت آتون', en: 'Tell el-Amarna · Akhetaten' },
    num: '03',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.tunaPetosiris,
    label: { ar: 'تونا الجبل · مقبرة بيتوزيريس', en: 'Tuna el-Gebel · Petosiris' },
    num: '04',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.deirAdraChurch,
    label: { ar: 'كنيسة السيدة العذراء · جبل الطير', en: 'Church of the Virgin Mary · Gabal el-Teir' },
    num: '05',
  },
  {
    src: REAL_WIKIMEDIA_PHOTOS.akhenatenMuseum,
    label: { ar: 'متحف إخناتون (آتون)', en: 'Akhenaten (Aten) Museum' },
    num: '06',
  },
];

// Lightweight static ember positions (pure CSS transform/opacity — zero JS frame loop)
const INTRO_EMBERS = [
  { left: '8%', bottom: '16%', delay: '0s', dur: '7.4s', size: 2 },
  { left: '16%', bottom: '28%', delay: '0.9s', dur: '6.6s', size: 3 },
  { left: '24%', bottom: '12%', delay: '1.6s', dur: '8.2s', size: 2 },
  { left: '33%', bottom: '32%', delay: '0.3s', dur: '7.8s', size: 2 },
  { left: '41%', bottom: '15%', delay: '2.1s', dur: '8.5s', size: 3 },
  { left: '48%', bottom: '24%', delay: '1.2s', dur: '6.9s', size: 2 },
  { left: '54%', bottom: '11%', delay: '2.6s', dur: '7.7s', size: 2 },
  { left: '61%', bottom: '26%', delay: '0.5s', dur: '7.1s', size: 3 },
  { left: '69%', bottom: '17%', delay: '1.8s', dur: '8.4s', size: 2 },
  { left: '77%', bottom: '29%', delay: '0.7s', dur: '6.7s', size: 3 },
  { left: '85%', bottom: '14%', delay: '2.3s', dur: '7.9s', size: 2 },
  { left: '92%', bottom: '25%', delay: '1.4s', dur: '7.3s', size: 2 },
];

// Degree tick angles for the outer royal celestial astrolabe ring
const OUTER_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

const SHOW_DURATION_MS = 6600;
const GATE_PART_MS = 1250;
const SLIDE_INTERVAL_MS = 1080;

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
      {/* Left Royal Obsidian & Gilded Relief Gate */}
      <motion.div
        initial={false}
        animate={{ x: isParting ? '-100%' : '0%' }}
        transition={{ duration: 1.18, ease: [0.76, 0, 0.24, 1] }}
        style={{ willChange: 'transform' }}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#090807] border-r border-[#e3c47a]/60 overflow-hidden"
      >
        {/* Fluted architectural stone relief stripes */}
        <div
          className="absolute inset-0 opacity-22"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, transparent 0px, transparent 58px, rgba(200,162,82,0.16) 59px, transparent 60px)',
          }}
        />
        {/* Warm central sanctuary sheen */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 100% 50%, rgba(227,196,122,0.22), rgba(200,162,82,0.05) 45%, transparent 72%)',
          }}
        />
        {/* Inner double-gilded edge trim */}
        <div className="absolute inset-y-0 right-2.5 w-px bg-gradient-to-b from-transparent via-[#c8a252]/45 to-transparent" />
        {/* Left half of the royal diamond seal clasp */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 w-12 h-12 border border-[#e3c47a]/45 rotate-45 opacity-45" />
      </motion.div>

      {/* Right Royal Obsidian & Gilded Relief Gate */}
      <motion.div
        initial={false}
        animate={{ x: isParting ? '100%' : '0%' }}
        transition={{ duration: 1.18, ease: [0.76, 0, 0.24, 1] }}
        style={{ willChange: 'transform' }}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#090807] border-l border-[#e3c47a]/60 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-22"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, transparent 0px, transparent 58px, rgba(200,162,82,0.16) 59px, transparent 60px)',
          }}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(circle at 0% 50%, rgba(227,196,122,0.22), rgba(200,162,82,0.05) 45%, transparent 72%)',
          }}
        />
        <div className="absolute inset-y-0 left-2.5 w-px bg-gradient-to-b from-transparent via-[#c8a252]/45 to-transparent" />
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-12 h-12 border border-[#e3c47a]/45 rotate-45 opacity-45" />
      </motion.div>

      {/* Golden Seam Rift Flash as the massive gates unlock and part */}
      <motion.div
        initial={false}
        animate={{
          opacity: isParting ? [0, 0.95, 0] : 0,
          scaleX: isParting ? [0.4, 2.2, 6] : 0.4,
        }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="pointer-events-none fixed inset-y-0 left-1/2 -translate-x-1/2 w-14 bg-gradient-to-r from-transparent via-[#f3d792]/85 to-transparent"
      />

      {/* Center Multi-Stage Royal Cinema Opening */}
      <motion.div
        initial={false}
        animate={{
          opacity: isParting ? 0 : 1,
          scale: isParting ? 1.1 : 1,
        }}
        transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
      >
        {/* Outer & Inner Royal Architectural Filigree Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-4 sm:inset-7 md:inset-11 border border-[#c8a252]/25"
        >
          <div className="absolute inset-1.5 border border-[#c8a252]/12" />
          {/* Corner Brackets + Gold Diamond Nodes */}
          <span className="absolute -top-px -left-px w-8 h-8 border-t-2 border-l-2 border-[#e3c47a]" />
          <span className="absolute -top-px -right-px w-8 h-8 border-t-2 border-r-2 border-[#e3c47a]" />
          <span className="absolute -bottom-px -left-px w-8 h-8 border-b-2 border-l-2 border-[#e3c47a]" />
          <span className="absolute -bottom-px -right-px w-8 h-8 border-b-2 border-r-2 border-[#e3c47a]" />
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#e3c47a] rotate-45" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#e3c47a] rotate-45" />
        </motion.div>

        {/* Rising Pure-CSS Golden Dust Motes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {INTRO_EMBERS.map((e, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-[#f0d388] animate-ember-rise"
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

        {/* Expanding Horizon & Vertical Cross Light Beams */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: [0, 0.95, 0.35] }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#f3d792] to-transparent"
        />
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: [0, 0.65, 0.2] }}
          transition={{ duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'transform, opacity' }}
          className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[#e3c47a] to-transparent"
        />

        {/* Breathing Royal Golden Aura */}
        <div
          className="pointer-events-none absolute w-[460px] h-[460px] md:w-[700px] md:h-[700px] rounded-full animate-breathe-glow"
          style={{
            background:
              'radial-gradient(circle, rgba(227,196,122,0.36) 0%, rgba(200,162,82,0.12) 44%, transparent 72%)',
          }}
        />

        {/* Diagonal Gold Shimmer Sweep */}
        <div
          className="pointer-events-none absolute inset-y-0 w-1/3 animate-gold-sweep opacity-40"
          style={{
            background:
              'linear-gradient(105deg, transparent 0%, rgba(243,215,146,0.24) 50%, transparent 100%)',
          }}
        />

        {/* Triple Concentric Celestial Astrolabe Rings + Double-Framed Diamond Portal */}
        <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 flex items-center justify-center mb-6">
          {/* Outer Clockwise Royal Degree Ring */}
          <svg
            viewBox="0 0 280 280"
            fill="none"
            className="absolute inset-0 w-full h-full text-[#e3c47a] animate-spin-slow"
          >
            <circle cx="140" cy="140" r="134" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
            <circle cx="140" cy="140" r="126" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 7" opacity="0.45" />
            {OUTER_TICKS.map((deg) => (
              <line
                key={deg}
                x1="140"
                y1={deg % 30 === 0 ? '4' : '9'}
                x2="140"
                y2="16"
                stroke="currentColor"
                strokeWidth={deg % 30 === 0 ? '1.3' : '0.6'}
                opacity={deg % 30 === 0 ? '0.9' : '0.42'}
                transform={`rotate(${deg} 140 140)`}
              />
            ))}
            <polygon points="140,2 145,12 135,12" fill="currentColor" opacity="0.95" />
            <polygon points="140,278 145,268 135,268" fill="currentColor" opacity="0.95" />
          </svg>

          {/* Middle Counter-Clockwise Solar Compass Ring */}
          <svg
            viewBox="0 0 260 260"
            fill="none"
            className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] text-[#c8a252] animate-spin-reverse-slow"
          >
            <circle cx="130" cy="130" r="122" stroke="currentColor" strokeWidth="0.85" strokeDasharray="10 6 2 6" opacity="0.65" />
            <circle cx="130" cy="130" r="108" stroke="currentColor" strokeWidth="0.55" opacity="0.42" />
            <polygon points="130,6 135,16 125,16" fill="currentColor" opacity="0.85" />
            <polygon points="254,130 244,135 244,125" fill="currentColor" opacity="0.85" />
            <polygon points="130,254 135,244 125,244" fill="currentColor" opacity="0.85" />
            <polygon points="6,130 16,135 16,125" fill="currentColor" opacity="0.85" />
          </svg>

          {/* Inner Static Beveled Diamond Halo */}
          <motion.div
            initial={{ scale: 0.4, rotate: 0, opacity: 0 }}
            animate={{ scale: 1, rotate: 45, opacity: 0.65 }}
            transition={{ duration: 1.15, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="absolute w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 border border-[#e3c47a]/55"
          />

          {/* Diamond Photo Portal — All 6 verified photos pre-mounted & GPU crossfaded */}
          <motion.div
            initial={{ scale: 0.18, rotate: 45, opacity: 0 }}
            animate={{ scale: 1, rotate: 45, opacity: 1 }}
            transition={{ duration: 1.05, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 overflow-hidden border-2 border-[#e3c47a] bg-[#15120f] shadow-[0_0_55px_rgba(227,196,122,0.28)]"
          >
            <div className="absolute -inset-11 -rotate-45">
              {INTRO_SLIDES.map((slide, idx) => {
                const active = idx === slideIdx;
                return (
                  <div
                    key={slide.num}
                    style={{
                      opacity: active ? 1 : 0,
                      transform: active ? 'scale(1.03)' : 'scale(1.16)',
                      transition:
                        'opacity 0.68s ease-out, transform 1.25s cubic-bezier(0.16, 1, 0.3, 1)',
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
              <div className="absolute inset-0 bg-[#0e0d0b]/16 pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Live Landmark Indicator */}
        <div className="h-5 overflow-hidden mb-3 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentSlide.num}
              initial={{ opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -7 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-[11px] sm:text-xs tracking-[0.18em] text-[#e3c47a] tabular-nums text-center"
            >
              {currentSlide.num} / {String(INTRO_SLIDES.length).padStart(2, '0')} · {currentSlide.label[lang]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Kinetic Masked Title Reveal with Royal Gold Gradient */}
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '108%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ willChange: 'transform, opacity' }}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-wide bg-gradient-to-b from-[#fff7e2] via-[#e9cc84] to-[#b58d3d] bg-clip-text text-transparent pb-1"
          >
            {t('المنيا الخالدة', 'MINYA ETERNAL')}
          </motion.h2>
        </div>

        {/* Ornate Expanding Diamond Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2.5 flex items-center justify-center gap-3 w-52 sm:w-72"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e3c47a]" />
          <span className="w-2 h-2 border border-[#e3c47a] bg-[#e3c47a]/30 rotate-45 shrink-0" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e3c47a]" />
        </motion.div>

        <div className="overflow-hidden mt-3">
          <motion.p
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 0.92 }}
            transition={{ duration: 0.85, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm md:text-base text-[#d5c19c] text-center"
          >
            {t(
              'عروس الصعيد · رحلة ملكية عبر 5000 عام من الحضارة',
              'Bride of Upper Egypt · A Royal Journey Through 5,000 Years'
            )}
          </motion.p>
        </div>

        {/* Golden Progress Track Synchronized to Full Intro */}
        <div className="mt-7 w-52 sm:w-72 h-[2px] bg-[#2a221a] overflow-hidden rounded-full">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: SHOW_DURATION_MS / 1000, ease: 'linear' }}
            style={{ transformOrigin: lang === 'ar' ? 'right' : 'left', willChange: 'transform' }}
            className="h-full w-full bg-gradient-to-r from-[#987a3d] via-[#f3d792] to-[#fff4d6]"
          />
        </div>

        {/* Instant Skip Intro Control */}
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          onClick={skipIntro}
          className="mt-6 px-6 py-2 text-xs text-[#d5c19c] hover:text-[#fff7e2] border border-[#3f3325] hover:border-[#e3c47a] bg-[#0e0d0b]/60 rounded transition-colors cursor-pointer"
        >
          {t('دخول فوري للمعرض', 'Skip Intro')}
        </motion.button>
      </motion.div>
    </div>
  );
};
