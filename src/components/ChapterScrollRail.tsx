import React, { useEffect, useState } from 'react';
import { useApp } from '../utils/i18n';

const CHAPTERS = [
  { id: 'hero', ar: 'الاستقبال', en: 'Welcome' },
  { id: 'story', ar: 'حكاية المنيا', en: 'The Story' },
  { id: 'journey', ar: 'العصور الخمسة', en: 'Five Eras' },
  { id: 'sites', ar: 'الموسوعة', en: 'Encyclopedia' },
  { id: 'map', ar: 'الخريطة', en: 'Map' },
  { id: 'explore', ar: 'التفاعل', en: 'Explore' },
  { id: 'gallery', ar: 'المعرض', en: 'Gallery' },
  { id: 'sources', ar: 'المصادر', en: 'Sources' },
];

interface ChapterScrollRailProps {
  onNavigate: (id: string) => void;
}

export const ChapterScrollRail: React.FC<ChapterScrollRailProps> = ({ onNavigate }) => {
  const { lang, t } = useApp();
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label={t('دليل فصول المعرض', 'Exhibition chapter rail')}
      className="hidden xl:flex fixed start-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-3.5"
    >
      {CHAPTERS.map((ch) => {
        const active = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => onNavigate(ch.id)}
            className="group flex items-center gap-2.5 text-start cursor-pointer focus-visible:outline-none"
          >
            <span
              className={`block transition-all duration-300 ${
                active
                  ? 'w-7 h-[2px] bg-[#e3c47a]'
                  : 'w-3 h-px bg-[#6e5f49] group-hover:w-5 group-hover:bg-[#c8a252]'
              }`}
            />
            <span
              className={`text-[11px] transition-all duration-200 whitespace-nowrap ${
                active
                  ? 'opacity-100 text-[#e3c47a] font-medium'
                  : 'opacity-0 group-hover:opacity-90 text-[#c9b48f]'
              }`}
            >
              {ch[lang]}
            </span>
          </button>
        );
      })}
    </aside>
  );
};
