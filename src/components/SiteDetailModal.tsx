import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import {
  ArrowRight,
  ArrowLeft,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Headphones,
  MapPin,
  Share2,
  Square,
  X,
} from 'lucide-react';
import { ArchaeologicalSite } from '../types/heritage';
import { HISTORICAL_ERAS } from '../data/eras';
import { useApp } from '../utils/i18n';
import { speakHeritageText, stopHeritageSpeech } from '../utils/audio';
import { SafeImage } from './SafeImage';

interface SiteDetailModalProps {
  site: ArchaeologicalSite;
  onClose: () => void;
  onSelectSite: (siteId: string) => void;
  onPrevSite: () => void;
  onNextSite: () => void;
  siteIndexLabel: string;
  relatedSites: ArchaeologicalSite[];
}

export const SiteDetailModal: React.FC<SiteDetailModalProps> = ({
  site,
  onClose,
  onSelectSite,
  onPrevSite,
  onNextSite,
  siteIndexLabel,
  relatedSites,
}) => {
  const { lang, isRtl, isFavorite, toggleFavorite, showToast, t } = useApp();
  const miniMapRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [speaking, setSpeaking] = React.useState(false);
  const saved = isFavorite(site.id);
  const eraInfo = HISTORICAL_ERAS.find((e) => e.id === site.era);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        if (isRtl) onPrevSite();
        else onNextSite();
      }
      if (e.key === 'ArrowLeft') {
        if (isRtl) onNextSite();
        else onPrevSite();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      stopHeritageSpeech();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onPrevSite, onNextSite, isRtl]);

  useEffect(() => {
    stopHeritageSpeech();
    setSpeaking(false);
  }, [site.id, lang]);

  useEffect(() => {
    if (dialogRef.current) dialogRef.current.scrollTop = 0;
  }, [site.id]);

  const toggleAudioGuide = () => {
    if (speaking) {
      stopHeritageSpeech();
      setSpeaking(false);
      return;
    }
    const narration = `${site.name[lang]}. ${site.periodLabel[lang]}. ${site.story[lang]}`;
    const ok = speakHeritageText(narration, lang, () => setSpeaking(false));
    if (!ok) {
      showToast(t('المتصفح لا يدعم القراءة الصوتية', 'Audio narration is unavailable in this browser'));
      return;
    }
    setSpeaking(true);
  };

  useEffect(() => {
    if (!miniMapRef.current) return;
    const map = L.map(miniMapRef.current, {
      center: [site.coordinates.lat, site.coordinates.lng],
      zoom: 12,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 18,
    }).addTo(map);

    const icon = L.divIcon({
      className: 'minya-marker',
      html: `<div class="minya-marker-pin is-active"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    L.marker([site.coordinates.lat, site.coordinates.lng], { icon }).addTo(map);

    const timer = window.setTimeout(() => map.invalidateSize(), 200);
    return () => {
      window.clearTimeout(timer);
      map.remove();
    };
  }, [site]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#/site/${site.id}`;
    const shareData = {
      title: `${site.name[lang]} — ${t('المنيا الخالدة', 'MINYA ETERNAL')}`,
      text: site.summary[lang],
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // fall through to clipboard
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t('تم نسخ رابط الموقع بنجاح', 'Site link copied to clipboard'));
    } catch {
      showToast(t('يمكنك مشاركة الرابط من شريط المتصفح', 'Share the link from your browser bar'));
    }
  };

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-detail-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[900] bg-[#0e0d0b]/96 backdrop-blur-sm overflow-y-auto"
    >
      {/* Sticky Top Control Bar */}
      <div className="sticky top-0 z-20 bg-[#0e0d0b]/95 border-b border-[#2f261c] backdrop-blur-md">
        <div className="max-w-[1100px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-2 md:gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 sm:gap-2 text-sm text-[#e3c47a] hover:text-[#f5f0e6] transition-colors cursor-pointer min-h-[40px] whitespace-nowrap shrink-0"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{t('العودة إلى الموسوعة', 'Back to Encyclopedia')}</span>
            <span className="sm:hidden">{t('عودة', 'Back')}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAudioGuide}
              aria-pressed={speaking}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs rounded border transition-colors cursor-pointer min-h-[38px] ${
                speaking
                  ? 'bg-[#c8a252] text-[#0e0d0b] border-[#c8a252] font-semibold'
                  : 'text-[#f5f0e6] border-[#3a2f22] hover:border-[#c8a252]'
              }`}
            >
              {speaking ? (
                <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              ) : (
                <Headphones className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {speaking ? t('إيقاف الدليل', 'Stop Guide') : t('دليل صوتي', 'Audio Guide')}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(site.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs rounded border transition-colors cursor-pointer min-h-[38px] ${
                saved
                  ? 'bg-[#c8a252] text-[#0e0d0b] border-[#c8a252] font-semibold'
                  : 'text-[#f5f0e6] border-[#3a2f22] hover:border-[#c8a252]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">
                {saved ? t('محفوظ', 'Saved') : t('حفظ', 'Save')}
              </span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#f5f0e6] border border-[#3a2f22] hover:border-[#c8a252] rounded transition-colors cursor-pointer min-h-[38px]"
            >
              <Share2 className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
              <span className="hidden sm:inline">{t('مشاركة', 'Share')}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t('إغلاق', 'Close')}
              className="inline-flex items-center justify-center w-9 h-9 text-[#c9b48f] hover:text-[#f5f0e6] hover:bg-[#1e1913] rounded transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Monograph Body */}
      <div className="max-w-[1100px] mx-auto px-5 md:px-8 py-10 md:py-14">
        {/* Title & Bilingual Subheading */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#c8a252] mb-3">
            {eraInfo && <span>{eraInfo.title[lang]}</span>}
            <span aria-hidden="true">·</span>
            <span>{site.periodLabel[lang]}</span>
          </div>

          <h1
            id="site-detail-title"
            className="font-display text-4xl md:text-6xl font-bold text-[#f5f0e6] leading-tight"
          >
            {site.name[lang]}
          </h1>
          <p className="mt-2 text-lg md:text-xl text-[#b9ae9b] font-light">
            {lang === 'ar' ? site.name.en : site.name.ar}
            {site.ancientName ? ` · ${site.ancientName[lang]}` : ''}
          </p>
        </div>

        {/* Hero Visual + Provenance Caption */}
        <figure className="mb-10 overflow-hidden rounded border border-[#2f261c] bg-[#15120f]">
          <div className="aspect-[16/9] w-full overflow-hidden">
            <SafeImage
              src={site.image}
              alt={site.imageCaption[lang]}
              className="w-full h-full object-cover"
              captionTitle={site.name[lang]}
            />
          </div>
          <figcaption className="px-5 py-3 text-xs text-[#b9ae9b] border-t border-[#261f17]">
            {site.imageCaption[lang]}
          </figcaption>
        </figure>

        {/* Accession Metadata Strip */}
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 mb-10 border-y border-[#2f261c] text-sm">
          <div>
            <dt className="text-xs text-[#a89b87] mb-1">
              {t('الموقع الجغرافي', 'Geographic Location')}
            </dt>
            <dd className="text-[#f5f0e6]">{site.location[lang]}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#a89b87] mb-1">
              {t('الإحداثيات (WGS 84)', 'Coordinates (WGS 84)')}
            </dt>
            <dd className="text-[#e3c47a] tabular-nums inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {site.coordinates.label}
                {site.coordinates.approximate ? t(' (تقريبي)', ' (approx.)') : ''}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#a89b87] mb-1">
              {t('الفترة التاريخية', 'Historical Period')}
            </dt>
            <dd className="text-[#f5f0e6]">{site.periodLabel[lang]}</dd>
          </div>
        </dl>

        {/* Asymmetric Reading Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Narrative Column */}
          <div className="lg:col-span-7 space-y-10">
            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6] mb-4">
                {t('قصة المكان', 'Story of the Site')}
              </h2>
              <p className="text-base text-[#dcd2c0] leading-[1.9] max-w-prose">
                {site.story[lang]}
              </p>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6] mb-4">
                {t('أهم الاكتشافات والقيمة الأثرية', 'Major Discoveries & Significance')}
              </h2>
              <ul className="space-y-3 divide-y divide-[#231d16]">
                {site.discoveries.map((disc, i) => (
                  <li
                    key={i}
                    className="pt-3 first:pt-0 text-[15px] text-[#d4cab7] leading-relaxed flex items-start gap-3"
                  >
                    <span className="text-xs text-[#c8a252] tabular-nums mt-1 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{disc[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6] mb-4">
                {t('أهم المعالم الموجودة', 'Key Monuments')}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {site.monuments.map((m, i) => (
                  <li
                    key={i}
                    className="p-3.5 bg-[#15120f] border border-[#2b231a] rounded text-sm text-[#e6dfd1]"
                  >
                    {m[lang]}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar Column */}
          <aside className="lg:col-span-5 space-y-8">
            {/* Embedded Site Map */}
            <div className="bg-[#15120f] border border-[#2f261c] rounded overflow-hidden">
              <div className="px-4 py-3 border-b border-[#261f17] text-xs text-[#c8a252]">
                {t('موقع الأثر على خريطة OpenStreetMap', 'Location on OpenStreetMap')}
              </div>
              <div ref={miniMapRef} className="w-full h-[240px]" />
            </div>

            {/* Verified Visiting Guidance */}
            <div className="p-5 bg-[#15120f] border border-[#2f261c] rounded">
              <h3 className="font-display text-xl font-bold text-[#f5f0e6] mb-2">
                {t('معلومات الزيارة والموثوقية', 'Visiting Guidance')}
              </h3>
              <p className="text-sm text-[#c9b48f] leading-relaxed">
                {site.visitingInfo[lang]}
              </p>
            </div>

            {/* References */}
            <div className="p-5 bg-[#15120f] border border-[#2f261c] rounded">
              <h3 className="font-display text-xl font-bold text-[#f5f0e6] mb-3">
                {t('المصادر والمراجع', 'Sources & References')}
              </h3>
              <ul className="space-y-3">
                {site.references.map((ref, idx) => (
                  <li key={idx} className="text-sm">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-2 text-[#e3c47a] hover:text-[#f5f0e6] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 mt-1 shrink-0" aria-hidden="true" />
                      <span>
                        <span className="block group-hover:underline">{ref.title[lang]}</span>
                        <span className="text-xs text-[#a89b87]">{ref.institution}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Previous / Next Monograph Navigation */}
        <div className="mt-14 pt-6 border-t border-[#2f261c] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onPrevSite}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-[#f5f0e6] bg-[#15120f] hover:bg-[#221c15] border border-[#32291e] hover:border-[#c8a252] rounded transition-colors cursor-pointer min-h-[42px]"
          >
            {isRtl ? <ChevronRight className="w-4 h-4 text-[#c8a252]" /> : <ChevronLeft className="w-4 h-4 text-[#c8a252]" />}
            <span>{t('الموقع السابق', 'Previous Site')}</span>
          </button>

          <span className="text-xs text-[#a89b87] tabular-nums">{siteIndexLabel}</span>

          <button
            type="button"
            onClick={onNextSite}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm text-[#f5f0e6] bg-[#15120f] hover:bg-[#221c15] border border-[#32291e] hover:border-[#c8a252] rounded transition-colors cursor-pointer min-h-[42px]"
          >
            <span>{t('الموقع التالي', 'Next Site')}</span>
            {isRtl ? <ChevronLeft className="w-4 h-4 text-[#c8a252]" /> : <ChevronRight className="w-4 h-4 text-[#c8a252]" />}
          </button>
        </div>

        {/* Related Sites Navigation */}
        {relatedSites.length > 0 && (
          <div className="mt-12 pt-10 border-t border-[#261f17]">
            <h3 className="font-display text-2xl font-bold text-[#f5f0e6] mb-6">
              {t('مواقع أخرى في المنيا', 'Continue Exploring Minya')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedSites.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectSite(rel.id)}
                  className="text-start p-4 bg-[#15120f] border border-[#2b231a] hover:border-[#c8a252] rounded transition-colors cursor-pointer"
                >
                  <p className="font-display text-lg font-bold text-[#f5f0e6]">
                    {rel.name[lang]}
                  </p>
                  <p className="mt-1 text-xs text-[#c9b48f] line-clamp-2">
                    {rel.summary[lang]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
