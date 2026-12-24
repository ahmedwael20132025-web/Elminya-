import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useApp } from '../utils/i18n';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { lang, toggleLanguage, t } = useApp();

  return (
    <footer className="relative bg-[#0a0908] border-t border-[#261f17] py-14 text-[#c9b48f] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-[#221b14]"
        >
          <div className="flex items-start gap-4">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="w-10 h-10 text-[#c8a252] shrink-0 mt-1 animate-spin-slow"
            >
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.7" />
              <polygon points="24,8 28,20 40,24 28,28 24,40 20,28 8,24 20,20" fill="currentColor" opacity="0.85" />
            </svg>
            <div>
              <p className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6]">
                {t('المنيا الخالدة', 'MINYA ETERNAL')}
              </p>
              <p className="mt-2 text-sm text-[#b9ae9b] max-w-md">
                {t(
                  'رحلة عبر الزمن لاكتشاف كنوز الحضارة المصرية في محافظة المنيا.',
                  'A journey through time discovering the treasures of Egyptian civilization in Minya.'
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            {[
              { id: 'journey', ar: 'الرحلة الزمنية', en: 'Journey' },
              { id: 'sites', ar: 'الموسوعة', en: 'Encyclopedia' },
              { id: 'map', ar: 'الخريطة', en: 'Map' },
              { id: 'explore', ar: 'مركز التفاعل', en: 'Explore' },
              { id: 'gallery', ar: 'المعرض', en: 'Gallery' },
              { id: 'sources', ar: 'المصادر', en: 'Sources' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-[#c9b48f] hover:text-[#e3c47a] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? item.ar : item.en}
              </button>
            ))}

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 text-[#f5f0e6] hover:text-[#e3c47a] transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#c8a252]" aria-hidden="true" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#918573]">
          <p>
            {t(
              '© 2026 المنيا الخالدة — مشروع ثقافي توثيقي ثنائي اللغة. خرائط عبر OpenStreetMap.',
              '© 2026 MINYA ETERNAL — Bilingual archaeological archive. Maps via OpenStreetMap.'
            )}
          </p>
          <p>
            {t(
              'صور ميدانية حقيقية عبر Wikimedia Commons مع بديل محلي تلقائي عند انقطاع الاتصال.',
              'Real field photography via Wikimedia Commons with automatic local offline fallback.'
            )}
          </p>
        </div>
      </div>
    </footer>
  );
};
