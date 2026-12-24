import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
} from 'lucide-react';
import { BilingualText } from '../types/heritage';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';

export interface GalleryItemData {
  id: string;
  src: string;
  title: BilingualText;
  caption: BilingualText;
}

interface CoverflowGallery3DProps {
  items: GalleryItemData[];
  onOpenLightbox: (item: GalleryItemData) => void;
}

const AUTO_ORBIT_MS = 4800;

// Compute shortest signed circular offset in [-half, +half]
function circularOffset(index: number, active: number, length: number): number {
  let diff = index - active;
  const half = Math.floor(length / 2);
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

export const CoverflowGallery3D: React.FC<CoverflowGallery3DProps> = ({
  items,
  onOpenLightbox,
}) => {
  const { lang, t } = useApp();
  const { reducedMotion } = useMotionProfile();
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const didDragRef = useRef(false);

  const count = items.length;
  const activeItem = items[activeIdx];

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (!autoPlay || isHovered || reducedMotion || count <= 1) return;
    const timer = window.setInterval(goNext, AUTO_ORBIT_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay, isHovered, reducedMotion, count, goNext]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    didDragRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const deltaX = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(deltaX) > 42) {
      didDragRef.current = true;
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 3D Perspective Stage (explicit LTR geometry for symmetrical left/right rotation) */}
      <div
        dir="ltr"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={t('معرض صور المنيا ثلاثي الأبعاد', '3D Minya photo carousel')}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        className="relative h-[300px] sm:h-[380px] md:h-[430px] w-full flex items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8a252] rounded"
        style={{ perspective: '1250px' }}
      >
        {/* Golden Floor Spotlight Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 w-[300px] sm:w-[460px] h-24 rounded-full animate-breathe-glow"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(227,196,122,0.3) 0%, rgba(200,162,82,0.08) 50%, transparent 75%)',
          }}
        />

        {/* Circular 3D Plates */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, idx) => {
            const offset = circularOffset(idx, activeIdx, count);
            const absOffset = Math.abs(offset);
            if (absOffset > 2) return null;

            const isCenter = offset === 0;
            // Responsive horizontal spacing computed smoothly without page overflow
            const xShift = offset * (absOffset === 1 ? 56 : 94);
            const rotateY = offset === 0 ? 0 : offset > 0 ? -32 : 32;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.6;
            const zIndex = 30 - absOffset * 10;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.58 : 0.25;

            return (
              <motion.button
                key={item.id}
                type="button"
                aria-label={item.title[lang]}
                onClick={() => {
                  if (didDragRef.current) return;
                  if (isCenter) {
                    onOpenLightbox(item);
                  } else {
                    setActiveIdx(idx);
                  }
                }}
                animate={
                  reducedMotion
                    ? { opacity: isCenter ? 1 : 0, scale: isCenter ? 1 : 0.96 }
                    : {
                        x: `${xShift}%`,
                        rotateY,
                        scale,
                        opacity,
                      }
                }
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  zIndex,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={`absolute w-[78%] sm:w-[60%] md:w-[50%] max-w-[560px] aspect-[16/10] rounded overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e3c47a] ${
                  isCenter
                    ? 'border border-[#e3c47a]/90 shadow-[0_28px_70px_rgba(0,0,0,0.75)]'
                    : 'border border-[#3a2f22] hidden sm:block'
                } ${absOffset === 1 ? '!block' : ''}`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.caption[lang]}
                  className="w-full h-full object-cover pointer-events-none"
                  captionTitle={item.title[lang]}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 bg-gradient-to-t from-[#0e0d0b]/85 via-transparent to-transparent transition-opacity duration-300 ${
                    isCenter ? 'opacity-100' : 'opacity-65'
                  }`}
                />
                {isCenter && (
                  <span className="absolute top-3 right-3 p-2 bg-[#0e0d0b]/75 border border-[#e3c47a]/50 rounded text-[#e3c47a] transition-transform hover:scale-105">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Left / Right Navigation Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label={t('الصورة السابقة', 'Previous photograph')}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0e0d0b]/82 hover:bg-[#c8a252] border border-[#3a2f22] hover:border-[#e3c47a] text-[#e3c47a] hover:text-[#0e0d0b] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label={t('الصورة التالية', 'Next photograph')}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0e0d0b]/82 hover:bg-[#c8a252] border border-[#3a2f22] hover:border-[#e3c47a] text-[#e3c47a] hover:text-[#0e0d0b] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Synchronized Active Plate Caption + Orbit Controls */}
      <div className="mt-6 max-w-2xl mx-auto text-center px-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs text-[#c8a252] tabular-nums mb-1">
              {String(activeIdx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6]">
              {activeItem.title[lang]}
            </h3>
            <p className="mt-1.5 text-xs md:text-sm text-[#c9b48f] leading-relaxed">
              {activeItem.caption[lang]}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Controls Bar: Dots + Auto-Orbit Toggle + Zoom */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#171411] hover:bg-[#221c15] border border-[#3a2f22] hover:border-[#c8a252] text-[#e3c47a] rounded transition-colors cursor-pointer"
          >
            {autoPlay ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{autoPlay ? t('إيقاف الدوران', 'Pause Orbit') : t('تشغيل الدوران', 'Auto Orbit')}</span>
          </button>

          <div className="flex items-center gap-1.5" dir="ltr">
            {items.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={item.title[lang]}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-6 bg-[#e3c47a]' : 'w-1.5 bg-[#463a2c] hover:bg-[#987a3d]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenLightbox(activeItem)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] font-semibold rounded transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('تكبير الصورة', 'Zoom')}</span>
          </button>
        </div>

        <p className="mt-3 text-[11px] text-[#918573]">
          {t(
            'اسحب يميناً أو يساراً للتدوير · انقر على الصورة الوسطى لفتحها بحجم كامل',
            'Swipe or drag to orbit · Click the center plate to open full screen'
          )}
        </p>
      </div>
    </div>
  );
};
