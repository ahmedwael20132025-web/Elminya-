import React, { useEffect, useState } from 'react';
import { Landmark } from 'lucide-react';
import { REAL_PHOTO_FALLBACK_MAP } from '../data/assets';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  captionTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackSrc,
  className = '',
  loading = 'lazy',
  captionTitle,
}) => {
  const autoFallback = fallbackSrc ?? REAL_PHOTO_FALLBACK_MAP[src];
  const [activeSrc, setActiveSrc] = useState(src);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setFailedAll(false);
  }, [src]);

  const handleError = () => {
    if (autoFallback && activeSrc !== autoFallback) {
      setActiveSrc(autoFallback);
    } else {
      setFailedAll(true);
    }
  };

  if (failedAll) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1f1a14] via-[#15120f] to-[#0e0d0b] text-[#c9b48f] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 text-[#c8a252]/70 mb-2" aria-hidden="true" />
        {captionTitle && <span className="font-display text-base text-[#f5f0e6]">{captionTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
};
