import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { siteConfig } from '../data/siteConfig';
import type { Language, LocalizedText } from '../types/common';

const STORAGE_KEY = 'pixelindo_lang';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  pick: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') {
    return siteConfig.defaultLanguage;
  }
  try {
    if (typeof window.localStorage?.getItem === 'function') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') {
        return saved;
      }
    }
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return siteConfig.defaultLanguage;
}

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang?: Language;
}) {
  const [lang, setLangState] = useState<Language>(() => initialLang ?? getInitialLanguage());

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      if (typeof window.localStorage?.setItem === 'function') {
        window.localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    const setLang = (next: Language) => {
      setLangState(next === 'en' ? 'en' : 'id');
    };
    const toggleLang = () => setLangState((prev) => (prev === 'id' ? 'en' : 'id'));
    const pick = (text: LocalizedText) => text?.[lang] ?? text?.[siteConfig.defaultLanguage] ?? '';
    return { lang, setLang, toggleLang, pick };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
