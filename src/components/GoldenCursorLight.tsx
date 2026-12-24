import React, { useEffect, useRef } from 'react';
import { useMotionProfile } from '../utils/performance';

// Soft museum-lantern radial light following desktop mouse pointer smoothly.
// Uses pure GPU transform + pointer-events-none so it never blocks interaction.
export const GoldenCursorLight: React.FC = () => {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const { enableRichMotion } = useMotionProfile();

  useEffect(() => {
    if (!enableRichMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let currentX = targetX;
    let currentY = targetY;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enableRichMotion]);

  if (!enableRichMotion) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[15] w-[480px] h-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform hidden md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(227,196,122,0.11) 0%, rgba(200,162,82,0.045) 38%, transparent 70%)',
      }}
    />
  );
};
