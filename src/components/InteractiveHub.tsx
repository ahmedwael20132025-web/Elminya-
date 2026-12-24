import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Compass,
  Copy,
  MapPin,
  RotateCcw,
  Route,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { ARCHAEOLOGICAL_SITES } from '../data/sites';
import { MINYA_QUIZ_QUESTIONS } from '../data/quizQuestions';
import { useApp } from '../utils/i18n';
import {
  FloatingEmberField,
  RotatingAstrolabeRing,
  TextMaskReveal,
} from './MotionPrimitives';

interface InteractiveHubProps {
  visitedSites: string[];
  onSelectSite: (siteId: string) => void;
  onQuizComplete: (score: number, total: number) => void;
  bestQuizScore: number;
}

type HubTab = 'quiz' | 'planner' | 'passport';

const CURATED_ROUTES = [
  {
    id: 'pharaohs',
    title: { ar: 'يوم الفراعنة', en: 'Day of Pharaohs' },
    desc: { ar: 'الشرق: زاوية سلطان ← بني حسن ← إسطبل عنتر ← تل العمارنة', en: 'East Bank: Zawyet Sultan → Beni Hasan → Speos → Amarna' },
    siteIds: ['zawyet-sultan', 'beni-hasan', 'speos-artemidos', 'tell-el-amarna'],
  },
  {
    id: 'classical',
    title: { ar: 'اليونان والرومان والمتاحف', en: 'Classical & Museums' },
    desc: { ar: 'متحف ملوي ← الأشمونين ← تونا الجبل ← الشيخ عبادة', en: 'Mallawi Museum → Ashmunein → Tuna el-Gebel → Antinoopolis' },
    siteIds: ['mallawi-museum', 'ashmunein', 'tuna-el-gebel', 'antinoopolis'],
  },
  {
    id: 'sacred',
    title: { ar: 'مسار الأديان والتراث الحي', en: 'Sacred Heritage Trail' },
    desc: { ar: 'البهنسا ← دير جبل الطير ← دير أبو حنس', en: 'El-Bahnasa → Gabal el-Teir → Deir Abu Hennis' },
    siteIds: ['el-bahnasa', 'gabal-el-teir', 'deir-abu-hennis'],
  },
];

// Great-circle Haversine distance in kilometers (geodesic, NOT fake driving time)
function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const InteractiveHub: React.FC<InteractiveHubProps> = ({
  visitedSites,
  onSelectSite,
  onQuizComplete,
  bestQuizScore,
}) => {
  const { lang, favorites, showToast, t } = useApp();
  const [activeTab, setActiveTab] = useState<HubTab>('quiz');

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  // Route planner state
  const [routeIds, setRouteIds] = useState<string[]>(CURATED_ROUTES[0].siteIds);

  const currentQuestion = MINYA_QUIZ_QUESTIONS[qIndex];

  const handleAnswer = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    const correct = optIdx === currentQuestion.correctIndex;
    if (correct) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= MINYA_QUIZ_QUESTIONS.length) {
      const finalScore = score;
      setFinished(true);
      onQuizComplete(finalScore, MINYA_QUIZ_QUESTIONS.length);
      return;
    }
    setQIndex((i) => i + 1);
    setSelectedOpt(null);
  };

  const restartQuiz = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  const routeSites = useMemo(
    () =>
      routeIds
        .map((id) => ARCHAEOLOGICAL_SITES.find((s) => s.id === id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [routeIds]
  );

  const routeMetrics = useMemo(() => {
    let total = 0;
    const segments: number[] = [];
    for (let i = 1; i < routeSites.length; i++) {
      const d = distanceKm(
        routeSites[i - 1].coordinates.lat,
        routeSites[i - 1].coordinates.lng,
        routeSites[i].coordinates.lat,
        routeSites[i].coordinates.lng
      );
      segments.push(d);
      total += d;
    }
    return { total, segments };
  }, [routeSites]);

  const toggleRouteSite = (siteId: string) => {
    setRouteIds((prev) =>
      prev.includes(siteId) ? prev.filter((id) => id !== siteId) : [...prev, siteId]
    );
  };

  const copyItinerary = async () => {
    if (routeSites.length === 0) return;
    const lines = routeSites.map((s, idx) => `${idx + 1}. ${s.name[lang]} (${s.coordinates.label})`);
    const text = `${t('خط سيري المقترح في المنيا — المنيا الخالدة', 'My Minya Itinerary — MINYA ETERNAL')}\n${lines.join('\n')}\n${t('إجمالي المسافة الجغرافية التقريبية:', 'Approx. geodesic distance:')} ${routeMetrics.total.toFixed(1)} km`;
    try {
      await navigator.clipboard.writeText(text);
      showToast(t('تم نسخ خط السير بنجاح', 'Itinerary copied to clipboard'));
    } catch {
      showToast(t('تعذّر النسخ التلقائي', 'Unable to copy automatically'));
    }
  };

  const jumpRandomSite = () => {
    const unexplored = ARCHAEOLOGICAL_SITES.filter((s) => !visitedSites.includes(s.id));
    const pool = unexplored.length > 0 ? unexplored : ARCHAEOLOGICAL_SITES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onSelectSite(pick.id);
  };

  // Passport milestones
  const visitedPct = Math.round((visitedSites.length / ARCHAEOLOGICAL_SITES.length) * 100);
  const milestones = [
    {
      id: 'first-step',
      done: visitedSites.length >= 1,
      title: { ar: 'أول اكتشاف', en: 'First Discovery' },
      desc: { ar: 'تصفح ملف موقع أثري واحد على الأقل.', en: 'Open at least 1 site monograph.' },
    },
    {
      id: 'curator',
      done: visitedSites.length >= 5,
      title: { ar: 'مؤرخ مصر الوسطى', en: 'Middle Egypt Historian' },
      desc: { ar: 'استكشف 5 مواقع أثرية مختلفة في المنيا.', en: 'Explore 5 distinct Minya sites.' },
    },
    {
      id: 'collector',
      done: favorites.length >= 2,
      title: { ar: 'جامع الكنوز', en: 'Treasure Collector' },
      desc: { ar: 'احفظ موقعين أو أكثر في المفضلة.', en: 'Save 2 or more sites to favorites.' },
    },
    {
      id: 'quiz-master',
      done: bestQuizScore >= 6,
      title: { ar: 'خبير التحدي الأثري', en: 'Heritage Quiz Scholar' },
      desc: { ar: 'حقق 6 إجابات صحيحة فأكثر في الاختبار.', en: 'Score 6/8 or higher in the quiz.' },
    },
  ];

  const rankTitle =
    score >= 7
      ? t('عالم آثار متميز', 'Master Egyptologist')
      : score >= 5
        ? t('باحث في تاريخ المنيا', 'Minya Historian')
        : t('مستكشف مبتدئ', 'Rising Explorer');

  return (
    <section
      id="explore"
      className="relative py-20 md:py-28 bg-[#15120f] border-t border-[#261f17] overflow-hidden"
    >
      <RotatingAstrolabeRing className="absolute -bottom-24 -start-20 w-72 h-72 opacity-25" />
      <FloatingEmberField />
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <TextMaskReveal>
              <p className="text-xs md:text-sm tracking-[0.16em] text-[#c8a252] mb-3">
                {t('مركز التفاعل والاكتشاف', 'Interactive Discovery Hub')}
              </p>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <h2
                className="font-display text-3xl md:text-5xl font-bold text-[#f5f0e6]"
                style={{ textWrap: 'balance' }}
              >
                {t('شارك في الرحلة ولا تكتفِ بالمشاهدة', 'Play, Plan & Track Your Expedition')}
              </h2>
            </TextMaskReveal>
            <p className="mt-3 text-sm md:text-base text-[#c9b48f] leading-relaxed">
              {t(
                'اختبر معرفتك التاريخية، وصمّم مسار زيارتك بين ضفتي النيل بمسافات جغرافية حقيقية، وتابع ختم المواقع التي استكشفتها في جوازك الرقمي.',
                'Challenge your knowledge, design a multi-stop route using real geodesic distances, and collect stamps inside your personal Explorer Passport.'
              )}
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={jumpRandomSite}
            className="card-sheen inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1f1a14] hover:bg-[#2a231a] border border-[#3e3225] hover:border-[#c8a252] text-[#e3c47a] text-sm font-medium rounded transition-colors cursor-pointer whitespace-nowrap min-h-[44px] self-start lg:self-auto"
          >
            <Shuffle className="w-4 h-4" aria-hidden="true" />
            <span>{t('فاجئني بموقع عشوائي', 'Surprise Me with a Site')}</span>
          </motion.button>
        </div>

        {/* Segmented Mode Tabs with sliding spring highlight */}
        <div
          role="tablist"
          aria-label={t('أوضاع التفاعل', 'Interactive modes')}
          className="flex flex-wrap sm:inline-flex gap-1 p-1 bg-[#0e0d0b] border border-[#2f261c] rounded mb-10"
        >
          {[
            { id: 'quiz' as const, icon: Award, ar: 'اختبار الآثار', en: 'Heritage Quiz' },
            { id: 'planner' as const, icon: Route, ar: 'مخطط المسار', en: 'Route Planner' },
            {
              id: 'passport' as const,
              icon: Compass,
              ar: `جواز المستكشف (${visitedSites.length}/${ARCHAEOLOGICAL_SITES.length})`,
              en: `Passport (${visitedSites.length}/${ARCHAEOLOGICAL_SITES.length})`,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 py-2.5 text-sm rounded transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'text-[#0e0d0b] font-semibold'
                    : 'text-[#c9b48f] hover:text-[#f5f0e6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hub-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#c8a252] rounded z-0"
                  />
                )}
                <Icon className="relative z-10 w-4 h-4" aria-hidden="true" />
                <span className="relative z-10">{t(tab.ar, tab.en)}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* TAB 1: HERITAGE QUIZ */}
          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-[#0e0d0b] border border-[#2f261c] rounded p-6 md:p-10"
            >
              {finished ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="max-w-xl mx-auto text-center py-6"
                >
                  <Award className="w-12 h-12 text-[#e3c47a] mx-auto mb-4 animate-float" aria-hidden="true" />
                  <p className="text-xs tracking-[0.16em] text-[#c8a252] mb-2">
                    {t('نتيجة التحدي', 'Challenge Complete')}
                  </p>
                  <h3 className="font-display text-4xl font-bold text-[#f5f0e6] tabular-nums">
                    {score} / {MINYA_QUIZ_QUESTIONS.length}
                  </h3>
                  <p className="mt-2 text-lg text-[#e3c47a]">{rankTitle}</p>
                  <p className="mt-3 text-sm text-[#c9b48f]">
                    {t(
                      'أفضل نتيجة محفوظة على جهازك:',
                      'Best saved score on this device:'
                    )}{' '}
                    <span className="text-[#f5f0e6] tabular-nums">
                      {Math.max(bestQuizScore, score)} / {MINYA_QUIZ_QUESTIONS.length}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={restartQuiz}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] font-semibold text-sm rounded transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{t('إعادة المحاولة', 'Play Again')}</span>
                  </button>
                </motion.div>
              ) : (
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#c9b48f] pb-4 mb-6 border-b border-[#261f17] tabular-nums">
                    <span>
                      {t('السؤال', 'Question')} {qIndex + 1} / {MINYA_QUIZ_QUESTIONS.length}
                    </span>
                    <div className="flex items-center gap-5">
                      <span>
                        {t('النقاط:', 'Score:')} <strong className="text-[#e3c47a]">{score}</strong>
                      </span>
                      {streak >= 2 && (
                        <span className="text-[#e3c47a]">
                          {t('سلسلة صحيحة:', 'Streak:')} {streak}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Quiz Progress Bar */}
                  <div className="h-1 w-full bg-[#241d15] rounded-full overflow-hidden mb-6">
                    <div
                      className="h-full bg-[#c8a252] transition-all duration-300"
                      style={{
                        width: `${((qIndex + (selectedOpt !== null ? 1 : 0)) / MINYA_QUIZ_QUESTIONS.length) * 100}%`,
                      }}
                    />
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-bold text-[#f5f0e6] leading-snug mb-6">
                    {currentQuestion.question[lang]}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentQuestion.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const isChosen = idx === selectedOpt;

                      let btnStyle =
                        'bg-[#171411] border-[#32291e] text-[#f5f0e6] hover:border-[#c8a252] hover:bg-[#1f1a13]';
                      if (answered) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-[#1f291c] border-[#6ea362] text-[#f5f0e6]';
                        } else if (isChosen) {
                          btnStyle =
                            'bg-[#2b1a18] border-[#b85a4a] text-[#f5f0e6]';
                        } else {
                          btnStyle = 'bg-[#14110e] border-[#241e17] text-[#8d8170]';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`p-4 text-start border rounded transition-colors flex items-center justify-between gap-3 text-sm md:text-base min-h-[56px] ${
                            answered ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          <span>{opt[lang]}</span>
                          {answered && isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-[#88c779] shrink-0" aria-hidden="true" />
                          )}
                          {answered && isChosen && !isCorrect && (
                            <XCircle className="w-5 h-5 text-[#d97464] shrink-0" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOpt !== null && (
                    <div className="mt-6 pt-6 border-t border-[#261f17] flex flex-col md:flex-row md:items-center justify-between gap-5">
                      <div className="space-y-1.5">
                        <p className="text-sm text-[#ddd3c1] leading-relaxed">
                          {currentQuestion.explanation[lang]}
                        </p>
                        <button
                          type="button"
                          onClick={() => onSelectSite(currentQuestion.sourceSiteId)}
                          className="text-xs text-[#e3c47a] hover:underline cursor-pointer"
                        >
                          {t('استعرض ملف الموقع الموثق ←', 'Open documented site file →')} ({currentQuestion.sourceName})
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="px-6 py-3 bg-[#c8a252] hover:bg-[#e3c47a] text-[#0e0d0b] text-sm font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {qIndex + 1 >= MINYA_QUIZ_QUESTIONS.length
                          ? t('عرض النتيجة النهائية', 'See Final Result')
                          : t('السؤال التالي', 'Next Question')}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 2: SMART ROUTE PLANNER */}
          {activeTab === 'planner' && (
            <motion.div
              key="planner"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left: Curated Themes + Site Checkboxes */}
              <div className="lg:col-span-7 bg-[#0e0d0b] border border-[#2f261c] rounded p-6">
                <p className="text-xs text-[#c8a252] mb-3">
                  {t('اختر مساراً جاهزاً أو خصّص محطاتك:', 'Choose a curated trail or customize stops:')}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {CURATED_ROUTES.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setRouteIds(preset.siteIds)}
                      className="p-3.5 text-start bg-[#171411] hover:bg-[#221c15] border border-[#32291e] hover:border-[#c8a252] rounded transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-semibold text-[#f5f0e6]">
                        {preset.title[lang]}
                      </p>
                      <p className="mt-1 text-[11px] text-[#b9ae9b] leading-snug">
                        {preset.desc[lang]}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-[#a89b87] mb-3">
                  <span>{t('انقر لإضافة أو إزالة مواقع:', 'Toggle stops to build your route:')}</span>
                  <button
                    type="button"
                    onClick={() => setRouteIds([])}
                    className="text-[#c8a252] hover:underline cursor-pointer"
                  >
                    {t('مسح الكل', 'Clear all')}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[300px] overflow-y-auto pe-1">
                  {ARCHAEOLOGICAL_SITES.map((site) => {
                    const checked = routeIds.includes(site.id);
                    return (
                      <button
                        key={site.id}
                        type="button"
                        onClick={() => toggleRouteSite(site.id)}
                        className={`px-3.5 py-2.5 text-start rounded border text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#261f14] border-[#c8a252] text-[#f5f0e6]'
                            : 'bg-[#15120f] border-[#282018] text-[#b9ae9b] hover:border-[#3e3225]'
                        }`}
                      >
                        <span className="truncate">{site.name[lang]}</span>
                        <span className="text-[11px] shrink-0 text-[#c8a252]">
                          {site.bank === 'east' ? t('شرق', 'E') : t('غرب', 'W')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Ordered Itinerary Output */}
              <div className="lg:col-span-5 bg-[#0e0d0b] border border-[#2f261c] rounded p-6 flex flex-col">
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#261f17]">
                  <div>
                    <p className="text-xs text-[#c8a252]">
                      {t('ملخص خط السير', 'Itinerary Summary')}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#f5f0e6] tabular-nums">
                      {routeSites.length} {t('محطات', 'Stops')} · {routeMetrics.total.toFixed(1)}{' '}
                      {t('كم', 'km')}
                    </h3>
                  </div>
                  <button
                    type="button"
                    disabled={routeSites.length === 0}
                    onClick={copyItinerary}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs bg-[#1b1712] border border-[#3a2f22] hover:border-[#c8a252] disabled:opacity-40 text-[#f5f0e6] rounded transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#c8a252]" aria-hidden="true" />
                    <span>{t('نسخ', 'Copy')}</span>
                  </button>
                </div>

                {routeSites.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#9c8f7b]">
                    {t('اختر موقعاً واحداً على الأقل لإنشاء خط سيرك.', 'Select at least one site to generate your route.')}
                  </p>
                ) : (
                  <ol className="mt-4 space-y-2 flex-1 overflow-y-auto max-h-[290px]">
                    {routeSites.map((site, idx) => (
                      <li
                        key={site.id}
                        className="p-3 bg-[#15120f] border border-[#261f17] rounded flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-[#c8a252] tabular-nums font-semibold">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSelectSite(site.id)}
                              className="text-sm text-[#f5f0e6] hover:text-[#e3c47a] truncate cursor-pointer text-start"
                            >
                              {site.name[lang]}
                            </button>
                          </div>
                          {idx > 0 && (
                            <p className="text-[11px] text-[#9e917e] tabular-nums mt-0.5 flex items-center gap-1">
                              <MapPin className="w-3 h-3" aria-hidden="true" />
                              {t('يبعد عن المحطة السابقة نحو', 'Approx. from previous:')} {routeMetrics.segments[idx - 1].toFixed(1)} {t('كم (خط مستقيم)', 'km straight-line')}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleRouteSite(site.id)}
                          aria-label={t('إزالة من المسار', 'Remove from route')}
                          className="text-xs text-[#a89b87] hover:text-[#f5f0e6] cursor-pointer px-2"
                        >
                          ×
                        </button>
                      </li>
                    ))}
                  </ol>
                )}

                <p className="mt-4 pt-3 border-t border-[#221b14] text-[11px] text-[#918573]">
                  {t(
                    'المسافات محسوبة رياضياً كخط جغرافي مستقيم بين الإحداثيات، ولا تمثل زمن القيادة الفعلي أو حالة الطرق.',
                    'Distances are straight-line geodesic calculations between coordinates, not live driving times.'
                  )}
                </p>
              </div>
            </motion.div>
          )}

          {/* TAB 3: EXPLORER PASSPORT */}
          {activeTab === 'passport' && (
            <motion.div
              key="passport"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-[#0e0d0b] border border-[#2f261c] rounded p-6 md:p-8 space-y-8"
            >
              {/* Progress Overview */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#261f17]">
                <div>
                  <p className="text-xs text-[#c8a252] mb-1">
                    {t('تقدّمك المحفوظ على هذا الجهاز', 'Progress saved on this device')}
                  </p>
                  <h3 className="font-display text-3xl font-bold text-[#f5f0e6] tabular-nums">
                    {visitedSites.length} / {ARCHAEOLOGICAL_SITES.length}{' '}
                    {t('موقعاً مستكشَفاً', 'Sites Explored')} ({visitedPct}%)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={jumpRandomSite}
                  className="text-sm text-[#e3c47a] hover:underline cursor-pointer"
                >
                  {t('افتح موقعاً لم تزره بعد ←', 'Open an unexplored site →')}
                </button>
              </div>

              <div className="h-2 w-full bg-[#241d15] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#c8a252] transition-all duration-500"
                  style={{ width: `${visitedPct}%` }}
                />
              </div>

              {/* Milestones */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {milestones.map((m) => (
                  <div
                    key={m.id}
                    className={`p-4 rounded border ${
                      m.done
                        ? 'bg-[#1c1811] border-[#c8a252]/70'
                        : 'bg-[#14110e] border-[#261f17] opacity-65'
                    }`}
                  >
                    <p className="text-xs text-[#c8a252] mb-1">
                      {m.done ? t('مُنجَز', 'Unlocked') : t('قيد الاستكشاف', 'Locked')}
                    </p>
                    <p className="font-display text-lg font-bold text-[#f5f0e6]">
                      {m.title[lang]}
                    </p>
                    <p className="mt-1 text-xs text-[#b9ae9b]">{m.desc[lang]}</p>
                  </div>
                ))}
              </div>

              {/* Passport Stamps Grid */}
              <div>
                <p className="text-xs text-[#a89b87] mb-3">
                  {t('أختام المواقع الأثرية (انقر لفتح الموقع أو استكشافه):', 'Site Stamps (click any stamp to explore):')}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                  {ARCHAEOLOGICAL_SITES.map((site) => {
                    const visited = visitedSites.includes(site.id);
                    return (
                      <motion.button
                        key={site.id}
                        type="button"
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => onSelectSite(site.id)}
                        className={`card-sheen p-3 rounded border text-start transition-colors cursor-pointer ${
                          visited
                            ? 'bg-[#211b12] border-[#c8a252]/65 text-[#f5f0e6]'
                            : 'bg-[#14110e] border-[#261f17] text-[#9c8f7b] hover:border-[#3e3225] hover:text-[#f5f0e6]'
                        }`}
                      >
                        <span className="block text-[10px] text-[#c8a252] mb-1">
                          {visited ? t('مختوم ✓', 'Stamped ✓') : t('غير مكتشف', 'Unvisited')}
                        </span>
                        <span className="text-xs font-medium line-clamp-1">
                          {site.name[lang]}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
