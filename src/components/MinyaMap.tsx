import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import L from 'leaflet';
import {
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Navigation,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { HISTORICAL_ERAS } from '../data/eras';
import { EraId } from '../types/heritage';
import { useApp } from '../utils/i18n';
import { useMotionProfile } from '../utils/performance';
import { SafeImage } from './SafeImage';
import { FloatingEmberField, TextMaskReveal } from './MotionPrimitives';

interface MinyaMapProps {
  onSelectSite: (siteId: string) => void;
}

// Verified North → South curated expedition route (decreasing latitude)
const GUIDED_TOUR_IDS = [
  'el-bahnasa',       // 28.5371° N
  'akhenaten-museum', // 28.1000° N
  'beni-hasan',       // 27.9345° N
  'tuna-el-gebel',    // 27.7736° N
  'tell-el-amarna',   // 27.6575° N
] as const;

const TOUR_INTERVAL_MS = 7000;

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const MinyaMap: React.FC<MinyaMapProps> = ({ onSelectSite }) => {
  const { lang, isRtl, t } = useApp();
  const { reducedMotion } = useMotionProfile();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const hasMountedRef = useRef(false);

  const [eraFilter, setEraFilter] = useState<'all' | EraId>('all');
  const [selectedId, setSelectedId] = useState<string>('beni-hasan');

  // Guided Tour Mode state
  const [tourActive, setTourActive] = useState(false);
  const [tourPaused, setTourPaused] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const tourSites = useMemo(
    () =>
      GUIDED_TOUR_IDS.map((id) => ARCHAEOLOGICAL_SITES.find((s) => s.id === id)).filter(
        (s): s is NonNullable<typeof s> => Boolean(s)
      ),
    []
  );

  const filteredSites = useMemo(() => {
    if (eraFilter === 'all') return ARCHAEOLOGICAL_SITES;
    return ARCHAEOLOGICAL_SITES.filter(
      (s) => s.era === eraFilter || s.secondaryEras?.includes(eraFilter)
    );
  }, [eraFilter]);

  const activeSite = useMemo(() => {
    if (tourActive && tourSites[tourStep]) return tourSites[tourStep];
    return (
      filteredSites.find((s) => s.id === selectedId) ??
      filteredSites[0] ??
      ARCHAEOLOGICAL_SITES[0]
    );
  }, [tourActive, tourSites, tourStep, filteredSites, selectedId]);

  const tourDistanceFromPrev = useMemo(() => {
    if (!tourActive || tourStep <= 0) return null;
    const prev = tourSites[tourStep - 1];
    const curr = tourSites[tourStep];
    if (!prev || !curr) return null;
    return haversineKm(
      prev.coordinates.lat,
      prev.coordinates.lng,
      curr.coordinates.lat,
      curr.coordinates.lng
    );
  }, [tourActive, tourStep, tourSites]);

  const startGuidedTour = useCallback(() => {
    setEraFilter('all');
    setTourStep(0);
    setTourPaused(false);
    setTourActive(true);
    if (tourSites[0]) {
      setSelectedId(tourSites[0].id);
    }
  }, [tourSites]);

  const exitGuidedTour = useCallback(() => {
    setTourActive(false);
    setTourPaused(false);
    if (routeLayerRef.current) {
      routeLayerRef.current.clearLayers();
    }
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo([28.02, 30.79], 9, {
        duration: reducedMotion ? 0 : 0.9,
      });
    }
  }, [reducedMotion]);

  const stepTour = useCallback(
    (delta: number) => {
      setTourStep((prev) => {
        const next = (prev + delta + tourSites.length) % tourSites.length;
        if (tourSites[next]) setSelectedId(tourSites[next].id);
        return next;
      });
    },
    [tourSites]
  );

  // Auto-advance guided tour
  useEffect(() => {
    if (!tourActive || tourPaused) return;
    const timer = window.setInterval(() => {
      stepTour(1);
    }, TOUR_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [tourActive, tourPaused, stepTour]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [28.02, 30.79],
      zoom: 9,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const routeGroup = L.layerGroup().addTo(map);
    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    routeLayerRef.current = routeGroup;
    markersLayerRef.current = layerGroup;

    const timer = window.setTimeout(() => map.invalidateSize(), 250);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      routeLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Draw markers (with numbered badges during Guided Tour)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    filteredSites.forEach((site) => {
      const tourIdx = tourActive ? tourSites.findIndex((ts) => ts.id === site.id) : -1;
      const isSelected = activeSite && site.id === activeSite.id;
      const isTourStop = tourIdx >= 0;

      const icon = isTourStop
        ? L.divIcon({
            className: 'minya-marker',
            html: `<div class="minya-tour-pin ${isSelected ? 'is-active' : ''}">${tourIdx + 1}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          })
        : L.divIcon({
            className: 'minya-marker',
            html: `<div class="minya-marker-pin ${isSelected ? 'is-active' : ''}"></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8],
          });

      const marker = L.marker([site.coordinates.lat, site.coordinates.lng], {
        icon,
        zIndexOffset: isSelected ? 1000 : isTourStop ? 500 : 0,
      });

      marker.on('click', () => {
        setSelectedId(site.id);
        if (tourActive && isTourStop) {
          setTourStep(tourIdx);
        }
      });

      marker.bindTooltip(site.name[lang], {
        direction: 'top',
        offset: [0, isTourStop ? -15 : -10],
        opacity: 0.95,
      });

      marker.addTo(layer);
    });
  }, [filteredSites, activeSite, lang, tourActive, tourSites]);

  // Draw golden connecting route lines during Guided Tour
  useEffect(() => {
    const routeGroup = routeLayerRef.current;
    if (!routeGroup) return;
    routeGroup.clearLayers();
    if (!tourActive || tourSites.length < 2) return;

    const allCoords: [number, number][] = tourSites.map((s) => [
      s.coordinates.lat,
      s.coordinates.lng,
    ]);

    // Full route dashed preview line
    L.polyline(allCoords, {
      color: '#c8a252',
      weight: 2,
      opacity: 0.45,
      dashArray: '6 8',
    }).addTo(routeGroup);

    // Completed / active solid glowing trail
    if (tourStep >= 1) {
      L.polyline(allCoords.slice(0, tourStep + 1), {
        color: '#f3d792',
        weight: 3.2,
        opacity: 0.95,
      }).addTo(routeGroup);
    }
  }, [tourActive, tourSites, tourStep]);

  // Smooth camera flight to active site
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !activeSite) return;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const targetZoom = tourActive ? 10 : 10;
    if (reducedMotion) {
      map.setView([activeSite.coordinates.lat, activeSite.coordinates.lng], targetZoom);
    } else {
      map.flyTo([activeSite.coordinates.lat, activeSite.coordinates.lng], targetZoom, {
        duration: tourActive ? 1.35 : 0.85,
        easeLinearity: 0.25,
      });
    }
  }, [activeSite, tourActive, reducedMotion]);

  return (
    <section
      id="map"
      className="relative py-20 md:py-28 bg-[#0e0d0b] border-t border-[#261f17] overflow-hidden"
    >
      <FloatingEmberField />
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Header & Tour CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <TextMaskReveal>
              <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
                {t('الخريطة الأثرية التفاعلية', 'Interactive Archaeological Map')}
              </p>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <h2
                className="font-display text-3xl md:text-5xl font-bold text-[#f5f0e6]"
                style={{ textWrap: 'balance' }}
              >
                {t('مواقع المنيا على ضفتي النيل', 'Sites Across Both Banks of the Nile')}
              </h2>
            </TextMaskReveal>
            <p className="mt-3 text-sm md:text-base text-[#c9b48f] leading-relaxed">
              {t(
                'استعرض الإحداثيات الموثقة على خرائط OpenStreetMap، أو ابدأ جولة موجهة تحلّق بك تلقائياً بين 5 معالم رئيسية من الشمال إلى الجنوب.',
                'Explore verified WGS84 coordinates on OpenStreetMap, or launch a guided aerial tour flying across 5 landmark sites from North to South.'
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            {!tourActive ? (
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={startGuidedTour}
                className="card-sheen inline-flex items-center gap-2 px-5 py-3 bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] text-sm font-semibold rounded transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>{t('ابدأ جولة موجهة (5 محطات)', 'Start Guided Tour (5 Stops)')}</span>
              </motion.button>
            ) : (
              <button
                type="button"
                onClick={exitGuidedTour}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1b1712] hover:bg-[#2a231a] border border-[#e3c47a]/70 text-[#e3c47a] text-sm font-medium rounded transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>{t('إنهاء الجولة الموجهة', 'Exit Guided Tour')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Era Filters (hidden distraction while in Guided Tour mode) */}
        {!tourActive && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6">
            {[
              { id: 'all' as const, label: t('الكل', 'All') },
              ...HISTORICAL_ERAS.map((era) => ({ id: era.id, label: era.title[lang] })),
            ].map((item) => {
              const active = eraFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEraFilter(item.id)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#0e0d0b]'
                      : 'text-[#c9b48f] border border-[#2f261c] hover:text-[#f5f0e6]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="map-era-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#c8a252] rounded z-0"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Map Canvas + Floating Guided Tour Deck */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 relative rounded overflow-hidden border border-[#2f261c] bg-[#15120f] min-h-[450px] md:min-h-[540px]"
          >
            <div ref={mapContainerRef} className="w-full h-full min-h-[450px] md:min-h-[540px] z-0" />

            <div className="pointer-events-none absolute top-4 start-4 z-[400] px-3 py-1.5 bg-[#0e0d0b]/85 border border-[#3a2f22] text-[11px] text-[#e3c47a] tabular-nums rounded">
              {tourActive
                ? `${t('جولة من الشمال للجنوب:', 'North → South Tour:')} ${String(tourStep + 1).padStart(2, '0')} / ${String(tourSites.length).padStart(2, '0')}`
                : `${t('مواقع معروضة:', 'Sites visible:')} ${filteredSites.length}`}
            </div>

            {/* Guided Tour Floating Control Bar */}
            <AnimatePresence>
              {tourActive && activeSite && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 z-[450] bg-[#0e0d0b]/94 backdrop-blur-md border border-[#c8a252]/55 rounded overflow-hidden shadow-2xl"
                >
                  {/* Animated auto-advance progress line */}
                  <div className="h-[2px] w-full bg-[#2a221a] overflow-hidden">
                    {!tourPaused && (
                      <motion.div
                        key={`tour-bar-${tourStep}-${tourPaused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: TOUR_INTERVAL_MS / 1000, ease: 'linear' }}
                        style={{ transformOrigin: isRtl ? 'right' : 'left' }}
                        className="h-full w-full bg-gradient-to-r from-[#987a3d] via-[#e3c47a] to-[#f5f0e6]"
                      />
                    )}
                  </div>

                  <div className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#e3c47a] tabular-nums">
                        <span>
                          {t('المحطة', 'Stop')} {String(tourStep + 1).padStart(2, '0')} /{' '}
                          {String(tourSites.length).padStart(2, '0')}
                        </span>
                        {tourDistanceFromPrev !== null && (
                          <span className="text-[#b9ae9b]">
                            · {tourDistanceFromPrev.toFixed(1)} {t('كم جنوباً', 'km south')}
                          </span>
                        )}
                      </div>
                      <p className="font-display text-lg sm:text-xl font-bold text-[#f5f0e6] truncate">
                        {activeSite.name[lang]}
                      </p>
                      <p className="text-xs text-[#c9b48f] line-clamp-1 mt-0.5">
                        {activeSite.summary[lang]}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => stepTour(-1)}
                        aria-label={t('المحطة السابقة', 'Previous stop')}
                        className="w-9 h-9 rounded bg-[#1b1712] hover:bg-[#2a231a] border border-[#3a2f22] text-[#f5f0e6] flex items-center justify-center cursor-pointer"
                      >
                        {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => setTourPaused((p) => !p)}
                        aria-label={tourPaused ? t('استئناف الجولة', 'Resume tour') : t('إيقاف مؤقت', 'Pause tour')}
                        className="w-9 h-9 rounded bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] flex items-center justify-center cursor-pointer"
                      >
                        {tourPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => stepTour(1)}
                        aria-label={t('المحطة التالية', 'Next stop')}
                        className="w-9 h-9 rounded bg-[#1b1712] hover:bg-[#2a231a] border border-[#3a2f22] text-[#f5f0e6] flex items-center justify-center cursor-pointer"
                      >
                        {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right/Side Preview Panel + Site Selector List */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            {activeSite && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSite.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="card-sheen bg-[#15120f] border border-[#2f261c] rounded overflow-hidden"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#1a1611]">
                    <SafeImage
                      src={activeSite.image}
                      alt={activeSite.imageCaption[lang]}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      captionTitle={activeSite.name[lang]}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] text-[#c8a252] tabular-nums mb-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        {activeSite.coordinates.label}
                        {activeSite.coordinates.approximate
                          ? t(' (تقريبي)', ' (approx.)')
                          : ''}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#f5f0e6]">
                      {activeSite.name[lang]}
                    </h3>
                    <p className="mt-2 text-xs text-[#c9b48f] leading-relaxed">
                      {activeSite.summary[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectSite(activeSite.id)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] text-xs font-semibold rounded transition-colors cursor-pointer min-h-[42px]"
                    >
                      <span>{t('فتح صفحة الموقع التفصيلية', 'Open Site Monograph')}</span>
                      {isRtl ? (
                        <ArrowUpLeft className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}

            {/* Quick Scrollable List (shows Tour Stops during Tour, or all Filtered Sites otherwise) */}
            <div className="bg-[#15120f] border border-[#2f261c] rounded flex-1 flex flex-col max-h-[260px] lg:max-h-[235px]">
              <div className="px-4 py-2.5 border-b border-[#261f17] flex items-center justify-between text-xs text-[#b9ae9b]">
                <span className="inline-flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
                  {tourActive
                    ? t('مسار الجولة (شمال ← جنوب)', 'Tour Stops (North → South)')
                    : t('الانتقال السريع بين المواقع', 'Quick Site Jump')}
                </span>
                <span className="tabular-nums">
                  {tourActive ? tourSites.length : filteredSites.length}
                </span>
              </div>
              <div className="overflow-y-auto divide-y divide-[#231d16]">
                {(tourActive ? tourSites : filteredSites).map((site, idx) => {
                  const selected = site.id === activeSite?.id;
                  return (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(site.id);
                        if (tourActive) setTourStep(idx);
                      }}
                      className={`w-full px-4 py-2.5 text-start flex items-center justify-between gap-3 text-sm transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#241d15] text-[#e3c47a] font-medium'
                          : 'text-[#d7cebe] hover:bg-[#1c1712]'
                      }`}
                    >
                      <span className="truncate flex items-center gap-2">
                        {tourActive && (
                          <span className="text-[11px] tabular-nums text-[#c8a252]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        )}
                        <span className="truncate">{site.name[lang]}</span>
                      </span>
                      <span className="text-[11px] text-[#a99b86] shrink-0">
                        {site.bank === 'east'
                          ? t('شرق النيل', 'East')
                          : t('غرب النيل', 'West')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
