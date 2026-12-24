import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionProfile } from '../utils/performance';

gsap.registerPlugin(ScrollTrigger);

// Masked vertical film-credit text reveal
export const TextMaskReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => {
  const { reducedMotion } = useMotionProfile();
  if (reducedMotion) return <div className={className}>{children}</div>;

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.78, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Center-outward animated golden hairline section divider
export const ExhibitionDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { reducedMotion } = useMotionProfile();

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 max-w-[1280px] mx-auto px-5 md:px-10 ${className}`}
    >
      <motion.div
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'right' }}
        className="h-px flex-1 bg-gradient-to-l from-[#c8a252]/70 to-transparent"
      />
      <motion.span
        initial={reducedMotion ? false : { scale: 0, rotate: -45, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="text-[#e3c47a] text-xs"
      >
        ◆
      </motion.span>
      <motion.div
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left' }}
        className="h-px flex-1 bg-gradient-to-r from-[#c8a252]/70 to-transparent"
      />
    </div>
  );
};

// Scroll-rotating delicate Aten-inspired geometric sun-astrolabe ring
export const RotatingAstrolabeRing: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const { enableRichMotion } = useMotionProfile();

  useEffect(() => {
    if (!enableRichMotion || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(svgRef.current, {
        rotation: 135,
        ease: 'none',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, [enableRichMotion]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-[#c8a252] will-change-transform ${className}`}
    >
      <circle cx="130" cy="130" r="118" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 6" opacity="0.45" />
      <circle cx="130" cy="130" r="96" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <circle cx="130" cy="130" r="68" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.35" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const x1 = 130 + Math.cos(angle) * 76;
        const y1 = 130 + Math.sin(angle) * 76;
        const x2 = 130 + Math.cos(angle) * 118;
        const y2 = 130 + Math.sin(angle) * 118;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={i % 4 === 0 ? '0.9' : '0.45'}
            opacity={i % 4 === 0 ? '0.55' : '0.28'}
          />
        );
      })}
      <polygon points="130,20 135,32 125,32" fill="currentColor" opacity="0.55" />
      <polygon points="130,240 135,228 125,228" fill="currentColor" opacity="0.55" />
    </svg>
  );
};

// Scroll-linked subtle vertical parallax drift (GPU translate3d only)
export const ParallaxFloat: React.FC<{
  children: React.ReactNode;
  offset?: number;
  className?: string;
}> = ({ children, offset = 28, className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { enableRichMotion } = useMotionProfile();

  useEffect(() => {
    if (!enableRichMotion || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: offset },
        {
          y: -offset,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [enableRichMotion, offset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};

// Lightweight CSS-only floating golden motes (zero canvas overhead)
const EMBER_SEEDS = [
  { left: '8%', top: '76%', delay: '0s', dur: '11s', size: 2.5 },
  { left: '22%', top: '58%', delay: '2.1s', dur: '9.5s', size: 2 },
  { left: '41%', top: '82%', delay: '1.2s', dur: '12s', size: 3 },
  { left: '65%', top: '68%', delay: '3.4s', dur: '10.5s', size: 2 },
  { left: '81%', top: '74%', delay: '0.7s', dur: '11.5s', size: 2.5 },
  { left: '92%', top: '52%', delay: '2.8s', dur: '9.8s', size: 2 },
];

export const FloatingEmberField: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const { reducedMotion } = useMotionProfile();
  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {EMBER_SEEDS.map((e, idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#e3c47a]/70 animate-ember-rise"
          style={{
            left: e.left,
            top: e.top,
            width: e.size,
            height: e.size,
            animationDelay: e.delay,
            animationDuration: e.dur,
          }}
        />
      ))}
    </div>
  );
};
