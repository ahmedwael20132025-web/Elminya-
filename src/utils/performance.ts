import { useEffect, useState } from 'react';

export interface MotionProfile {
  reducedMotion: boolean;
  lowPowerDevice: boolean;
  enableRichMotion: boolean;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialLowPower(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const lowCores =
    typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  return Boolean(lowMem || lowCores);
}

export function useMotionProfile(): MotionProfile {
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);
  const [lowPowerDevice] = useState<boolean>(getInitialLowPower);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return {
    reducedMotion,
    lowPowerDevice,
    enableRichMotion: !reducedMotion && !lowPowerDevice,
  };
}
