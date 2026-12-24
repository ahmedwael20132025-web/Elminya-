import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ARCHAEOLOGICAL_SITES } from './data/sites';
import { AppProvider, useApp } from './utils/i18n';
import { updateDocumentSEO } from './utils/seo';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { OpeningCurtain } from './components/OpeningCurtain';
import { ChapterScrollRail } from './components/ChapterScrollRail';
import { GoldenCursorLight } from './components/GoldenCursorLight';
import { ExhibitionDivider } from './components/MotionPrimitives';
import { HeroSection } from './components/HeroSection';
import { MinyaStoryShowcase } from './components/MinyaStoryShowcase';
import { TimeJourneySection } from './components/TimeJourneySection';
import { SitesEncyclopedia } from './components/SitesEncyclopedia';
import { MinyaMap } from './components/MinyaMap';
import { InteractiveHub } from './components/InteractiveHub';
import { GalleryAndStories } from './components/GalleryAndStories';
import { AboutAndSources } from './components/AboutAndSources';
import { Footer } from './components/Footer';
import { SiteDetailModal } from './components/SiteDetailModal';

const VISITED_KEY = 'minya_eternal_visited';
const QUIZ_BEST_KEY = 'minya_eternal_quiz_best';

function parseSiteIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith('#/site/')) {
    const slug = hash.replace('#/site/', '').split('?')[0].trim();
    return ARCHAEOLOGICAL_SITES.some((s) => s.id === slug) ? slug : null;
  }
  return null;
}

const MinyaAppContent: React.FC = () => {
  const { lang } = useApp();
  const [activeSiteId, setActiveSiteId] = useState<string | null>(() =>
    typeof window !== 'undefined' ? parseSiteIdFromHash() : null
  );

  const [visitedSites, setVisitedSites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(VISITED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [bestQuizScore, setBestQuizScore] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(QUIZ_BEST_KEY);
      const num = raw ? Number(raw) : 0;
      return Number.isFinite(num) ? num : 0;
    } catch {
      return 0;
    }
  });

  const activeSiteIndex = useMemo(
    () => ARCHAEOLOGICAL_SITES.findIndex((s) => s.id === activeSiteId),
    [activeSiteId]
  );

  const activeSite = activeSiteIndex >= 0 ? ARCHAEOLOGICAL_SITES[activeSiteIndex] : null;

  const relatedSites = useMemo(() => {
    if (!activeSite) return [];
    const sameEra = ARCHAEOLOGICAL_SITES.filter(
      (s) => s.id !== activeSite.id && s.era === activeSite.era
    );
    const others = ARCHAEOLOGICAL_SITES.filter(
      (s) => s.id !== activeSite.id && s.era !== activeSite.era
    );
    return [...sameEra, ...others].slice(0, 3);
  }, [activeSite]);

  useEffect(() => {
    if (!activeSiteId) return;
    setVisitedSites((prev) => {
      if (prev.includes(activeSiteId)) return prev;
      const next = [...prev, activeSiteId];
      try {
        localStorage.setItem(VISITED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, [activeSiteId]);

  useEffect(() => {
    updateDocumentSEO(lang, activeSite);
  }, [lang, activeSite]);

  useEffect(() => {
    const onHashChange = () => {
      const siteId = parseSiteIdFromHash();
      setActiveSiteId(siteId);
      if (!siteId) {
        const cleanSection = window.location.hash.replace('#/', '').replace('#', '');
        if (cleanSection) {
          const el = document.getElementById(cleanSection);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectSite = useCallback((siteId: string) => {
    setActiveSiteId(siteId);
    window.history.pushState(null, '', `#/site/${siteId}`);
  }, []);

  const handlePrevSite = useCallback(() => {
    if (activeSiteIndex < 0) return;
    const prevIdx =
      (activeSiteIndex - 1 + ARCHAEOLOGICAL_SITES.length) % ARCHAEOLOGICAL_SITES.length;
    handleSelectSite(ARCHAEOLOGICAL_SITES[prevIdx].id);
  }, [activeSiteIndex, handleSelectSite]);

  const handleNextSite = useCallback(() => {
    if (activeSiteIndex < 0) return;
    const nextIdx = (activeSiteIndex + 1) % ARCHAEOLOGICAL_SITES.length;
    handleSelectSite(ARCHAEOLOGICAL_SITES[nextIdx].id);
  }, [activeSiteIndex, handleSelectSite]);

  const handleCloseSite = useCallback(() => {
    setActiveSiteId(null);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
  }, []);

  const handleQuizComplete = useCallback((score: number) => {
    setBestQuizScore((prev) => {
      const best = Math.max(prev, score);
      try {
        localStorage.setItem(QUIZ_BEST_KEY, String(best));
      } catch {
        // ignore storage errors
      }
      return best;
    });
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSiteId(null);
    if (sectionId === 'hero') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState(null, '', `#/${sectionId}`);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0e0d0b] text-[#f5f0e6] flex flex-col">
        <OpeningCurtain />
        <GoldenCursorLight />
        <Navbar onNavigate={handleNavigate} />
        <ScrollProgressBar />
        <ChapterScrollRail onNavigate={handleNavigate} />

        <main className="flex-1">
          <HeroSection
            onStartStory={() => handleNavigate('story')}
            onExploreSites={() => handleNavigate('sites')}
          />

          <MinyaStoryShowcase
            onJumpJourney={() => handleNavigate('journey')}
            onSelectSite={handleSelectSite}
          />

          <TimeJourneySection onSelectSite={handleSelectSite} />

          <div className="bg-[#12100d] pt-10">
            <ExhibitionDivider />
          </div>
          <SitesEncyclopedia onSelectSite={handleSelectSite} />

          <MinyaMap onSelectSite={handleSelectSite} />

          <div className="bg-[#15120f] pt-10">
            <ExhibitionDivider />
          </div>
          <InteractiveHub
            visitedSites={visitedSites}
            onSelectSite={handleSelectSite}
            onQuizComplete={handleQuizComplete}
            bestQuizScore={bestQuizScore}
          />

          <GalleryAndStories onSelectSite={handleSelectSite} />

          <AboutAndSources />
        </main>

        <Footer onNavigate={handleNavigate} />

        <AnimatePresence>
          {activeSite && (
            <SiteDetailModal
              key={activeSite.id}
              site={activeSite}
              relatedSites={relatedSites}
              onClose={handleCloseSite}
              onSelectSite={handleSelectSite}
              onPrevSite={handlePrevSite}
              onNextSite={handleNextSite}
              siteIndexLabel={`${activeSiteIndex + 1} / ${ARCHAEOLOGICAL_SITES.length}`}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MinyaAppContent />
    </AppProvider>
  );
}
