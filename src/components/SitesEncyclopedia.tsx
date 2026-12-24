import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpLeft, ArrowUpRight, Bookmark, Search, X } from 'lucide-react';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { HISTORICAL_ERAS } from '../data/eras';
import { EraId } from '../types/heritage';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';
import { TiltFrame } from './TiltFrame';
import {
  FloatingEmberField,
  RotatingAstrolabeRing,
  TextMaskReveal,
} from './MotionPrimitives';

interface SitesEncyclopediaProps {
  onSelectSite: (siteId: string) => void;
}

export const SitesEncyclopedia: React.FC<SitesEncyclopediaProps> = ({
  onSelectSite,
}) => {
  const { lang, isRtl, favorites, isFavorite, toggleFavorite, t } = useApp();
  const { reducedMotion } = useMotionProfile();

  const [query, setQuery] = useState('');
  const [selectedEra, setSelectedEra] = useState<'all' | EraId>('all');
  const [bankFilter, setBankFilter] = useState<'all' | 'east' | 'west'>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const eraNameMap = useMemo(() => {
    const map = new Map<EraId, string>();
    HISTORICAL_ERAS.forEach((era) => map.set(era.id, era.title[lang]));
    return map;
  }, [lang]);

  const filteredSites = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHAEOLOGICAL_SITES.filter((site) => {
      if (onlyFavorites && !favorites.includes(site.id)) return false;
      if (
        selectedEra !== 'all' &&
        site.era !== selectedEra &&
        !site.secondaryEras?.includes(selectedEra)
      ) {
        return false;
      }
      if (bankFilter !== 'all' && site.bank !== bankFilter) return false;
      if (!q) return true;
      const haystack = [
        site.name.ar,
        site.name.en,
        site.ancientName?.ar ?? '',
        site.ancientName?.en ?? '',
        site.summary.ar,
        site.summary.en,
        site.location.ar,
        site.location.en,
        site.periodLabel.ar,
        site.periodLabel.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, selectedEra, bankFilter, onlyFavorites, favorites]);

  const resetFilters = () => {
    setQuery('');
    setSelectedEra('all');
    setBankFilter('all');
    setOnlyFavorites(false);
  };

  return (
    <section
      id="sites"
      className="relative py-20 md:py-28 bg-[#12100d] border-t border-[#261f17] overflow-hidden"
    >
      <RotatingAstrolabeRing className="absolute -top-20 -end-16 w-72 h-72 opacity-30" />
      <FloatingEmberField />
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <TextMaskReveal>
              <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
                {t('موسوعة آثار المنيا', 'Minya Archaeological Encyclopedia')}
              </p>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <h2
                className="font-display text-3xl md:text-5xl font-bold text-[#f5f0e6]"
                style={{ textWrap: 'balance' }}
              >
                {t('اكتشف المواقع والمعالم الموثقة', 'Explore Documented Sites & Monuments')}
              </h2>
            </TextMaskReveal>
            <p className="mt-3 text-sm md:text-base text-[#c9b48f] leading-relaxed">
              {t(
                'قاعدة بيانات مفتوحة وقابلة للبحث تضم المواقع الرئيسية الموثقة في محافظة المنيا، دون إدراج أرقام ختامية ثابتة للحصر أو معلومات زيارة غير متحقّق منها.',
                'A searchable bilingual archive of major documented sites across Minya Governorate, free from unverified visitor tariffs or fabricated claims.'
              )}
            </p>
          </div>

          <div className="text-xs md:text-sm text-[#c9b48f] tabular-nums shrink-0">
            {t('نتائج البحث:', 'Showing:')} {filteredSites.length} / {ARCHAEOLOGICAL_SITES.length}
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="pb-6 mb-10 border-b border-[#2f261c] space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#a89b87] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'ابحث باسم الموقع، الفترة، أو الاسم القديم (مثال: بني حسن، أخت آتون، البهنسا)...',
                  'Search by site name, era, or ancient name (e.g., Beni Hasan, Akhetaten)...'
                )}
                aria-label={t('البحث في المواقع الأثرية', 'Search archaeological sites')}
                className="w-full ps-10 pe-10 py-3 bg-[#171411] border border-[#32291e] focus:border-[#c8a252] rounded text-sm text-[#f5f0e6] placeholder:text-[#8f8371] outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t('مسح البحث', 'Clear search')}
                  className="absolute top-1/2 -translate-y-1/2 end-3 text-[#a89b87] hover:text-[#f5f0e6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <select
              value={bankFilter}
              onChange={(e) => setBankFilter(e.target.value as 'all' | 'east' | 'west')}
              aria-label={t('تصفية حسب ضفة النيل', 'Filter by Nile bank')}
              className="px-4 py-3 bg-[#171411] border border-[#32291e] focus:border-[#c8a252] rounded text-sm text-[#f5f0e6] outline-none cursor-pointer min-w-[155px]"
            >
              <option value="all">{t('كل الضفاف', 'All Nile Banks')}</option>
              <option value="east">{t('الضفة الشرقية', 'East Bank')}</option>
              <option value="west">{t('الضفة الغربية', 'West Bank')}</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-3 text-sm rounded border transition-colors cursor-pointer whitespace-nowrap min-h-[44px] ${
                onlyFavorites
                  ? 'bg-[#c8a252] text-[#0e0d0b] border-[#c8a252] font-semibold'
                  : 'bg-[#171411] text-[#f5f0e6] border-[#32291e] hover:border-[#c8a252]'
              }`}
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              <span>
                {t('المفضلة', 'Saved')} ({favorites.length})
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'all' as const, label: t('جميع العصور', 'All Eras') },
              ...HISTORICAL_ERAS.map((era) => ({ id: era.id, label: era.title[lang] })),
            ].map((item) => {
              const active = selectedEra === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedEra(item.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active ? 'text-[#0e0d0b]' : 'text-[#c9b48f] hover:text-[#f5f0e6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="enc-era-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#f5f0e6] rounded z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredSites.length === 0 ? (
          <div className="py-16 text-center border border-[#2a221a] rounded bg-[#15120f]">
            <p className="font-display text-2xl text-[#f5f0e6] mb-2">
              {onlyFavorites
                ? t('لا توجد مواقع محفوظة في المفضلة بعد', 'No saved sites yet')
                : t('لم يُعثر على مواقع مطابقة لبحثك', 'No sites match your current search')}
            </p>
            <p className="text-sm text-[#b9ae9b] mb-6">
              {t(
                'جرّب تغيير كلمات البحث أو إعادة ضبط مرشحات العصر وضفة النيل.',
                'Try adjusting your search keywords or resetting the era and bank filters.'
              )}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 text-sm font-medium bg-[#c8a252] text-[#0e0d0b] rounded hover:bg-[#e3c47a] transition-colors cursor-pointer"
            >
              {t('إعادة ضبط التصفية', 'Reset Filters')}
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredSites.map((site, idx) => {
              const saved = isFavorite(site.id);
              return (
                <motion.div
                  key={site.id}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.035, 0.18),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltFrame maxTilt={4} className="h-full rounded">
                    <article className="card-sheen group h-full flex flex-col bg-[#16130f] border border-[#2b231a] hover:border-[#c8a252]/75 rounded overflow-hidden transition-colors">
                  <button
                    type="button"
                    onClick={() => onSelectSite(site.id)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1611] text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a252]"
                  >
                    <SafeImage
                      src={site.image}
                      alt={site.imageCaption[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      captionTitle={site.name[lang]}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16130f]/80 via-transparent to-transparent" />
                  </button>

                  <div className="p-5 flex-1 flex flex-col">
                    {/* Clean unboxed metadata row */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#c8a252] mb-2">
                      <span className="truncate">{eraNameMap.get(site.era)}</span>
                      <span className="text-[#a89b87] shrink-0">
                        {site.bank === 'east'
                          ? t('شرق النيل', 'East Bank')
                          : t('غرب النيل', 'West Bank')}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl font-bold text-[#f5f0e6] group-hover:text-[#e3c47a] transition-colors">
                        <button
                          type="button"
                          onClick={() => onSelectSite(site.id)}
                          className="text-start cursor-pointer"
                        >
                          {site.name[lang]}
                        </button>
                      </h3>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        onClick={() => toggleFavorite(site.id)}
                        aria-label={
                          saved
                            ? t('إزالة من المفضلة', 'Remove from favorites')
                            : t('حفظ في المفضلة', 'Save to favorites')
                        }
                        aria-pressed={saved}
                        className={`p-2 rounded transition-colors cursor-pointer shrink-0 min-w-[38px] min-h-[38px] flex items-center justify-center ${
                          saved
                            ? 'text-[#e3c47a] bg-[#2a2216]'
                            : 'text-[#a89b87] hover:text-[#f5f0e6] hover:bg-[#221c15]'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={saved ? 'currentColor' : 'none'}
                        />
                      </motion.button>
                    </div>

                    {site.ancientName && (
                      <p className="text-xs text-[#a99b86] mt-0.5">{site.ancientName[lang]}</p>
                    )}

                    <p className="mt-3 text-sm text-[#c9b48f] leading-relaxed flex-1">
                      {site.summary[lang]}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#261f17] flex items-center justify-between gap-3 text-xs">
                      <span className="text-[#9e917e] tabular-nums">
                        {site.coordinates.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectSite(site.id)}
                        className="inline-flex items-center gap-1 text-[#e3c47a] hover:text-[#f5f0e6] font-medium transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{t('التفاصيل', 'Details')}</span>
                        {isRtl ? (
                          <ArrowUpLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                    </article>
                  </TiltFrame>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
};
