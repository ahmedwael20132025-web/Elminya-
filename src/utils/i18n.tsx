import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Language } from '../types/heritage';

interface AppContextValue {
  lang: Language;
  isRtl: boolean;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  favorites: string[];
  toggleFavorite: (siteId: string) => void;
  isFavorite: (siteId: string) => boolean;
  showToast: (message: string) => void;
  t: (ar: string, en: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = 'minya_eternal_lang';
const FAVS_KEY = 'minya_eternal_favorites';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(FAVS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  const setLanguage = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const toggleFavorite = useCallback(
    (siteId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(siteId);
        const next = exists ? prev.filter((id) => id !== siteId) : [...prev, siteId];
        showToast(
          exists
            ? lang === 'ar'
              ? 'تمت إزالة الموقع من المفضلة'
              : 'Removed from saved sites'
            : lang === 'ar'
              ? 'تم حفظ الموقع في المفضلة'
              : 'Saved to your favorites'
        );
        return next;
      });
    },
    [lang, showToast]
  );

  const isFavorite = useCallback((siteId: string) => favorites.includes(siteId), [favorites]);

  const t = useCallback((ar: string, en: string) => (lang === 'ar' ? ar : en), [lang]);

  return (
    <AppContext.Provider
      value={{
        lang,
        isRtl: lang === 'ar',
        toggleLanguage,
        setLanguage,
        favorites,
        toggleFavorite,
        isFavorite,
        showToast,
        t,
      }}
    >
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-[1200] max-w-[calc(100vw-2rem)] text-center px-5 py-2.5 bg-[#1b1712] border border-[#c8a252]/40 text-[#f5f0e6] text-sm rounded shadow-2xl"
        >
          {toast}
        </div>
      )}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
