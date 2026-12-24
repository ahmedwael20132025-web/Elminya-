import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { useApp } from '../utils/i18n';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'journey', ar: 'الرحلة', en: 'Journey' },
  { id: 'sites', ar: 'المواقع', en: 'Sites' },
  { id: 'map', ar: 'الخريطة', en: 'Map' },
  { id: 'gallery', ar: 'المعرض', en: 'Gallery' },
  { id: 'sources', ar: 'المصادر', en: 'Sources' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { lang, toggleLanguage, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#0e0d0b]/92 backdrop-blur-md border-b border-[#2f261c]'
          : 'bg-gradient-to-b from-[#0e0d0b]/85 via-[#0e0d0b]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('hero');
          }}
          className="font-display text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-[#f5f0e6] hover:text-[#e3c47a] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252]"
        >
          {t('المنيا الخالدة', 'MINYA ETERNAL')}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label={t('التنقل الرئيسي', 'Primary Navigation')}
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm text-[#d4cbb9]"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="relative py-1 hover:text-[#e3c47a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252] group"
            >
              <span>{lang === 'ar' ? item.ar : item.en}</span>
              <span className="absolute bottom-0 inset-x-0 h-px bg-[#c8a252] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary action — Language switcher */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('تبديل اللغة إلى الإنجليزية', 'Switch language to Arabic')}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 text-xs md:text-sm font-medium text-[#f5f0e6] border border-[#3e3225] hover:border-[#c8a252] hover:text-[#e3c47a] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252]"
          >
            <Globe className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={t('فتح القائمة', 'Toggle navigation menu')}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#f5f0e6] border border-[#3e3225] rounded hover:border-[#c8a252] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label={t('قائمة الهاتف', 'Mobile Navigation')}
          className="md:hidden bg-[#12100d] border-t border-[#2f261c] px-5 py-4"
        >
          <div className="flex flex-col divide-y divide-[#261f17]">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="py-3.5 text-start text-base text-[#f5f0e6] hover:text-[#e3c47a] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
