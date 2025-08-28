import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

interface LanguageContextType {
  locale: string;
  setLocale: (locale: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [translations, setTranslations] = useState<{ [key: string]: any } | null>(null);

  useEffect(() => {
    const fetchTranslations = async () => {
      try {
        const [enResponse, arResponse] = await Promise.all([
          fetch('./translations/en.json'),
          fetch('./translations/ar.json')
        ]);
        if (!enResponse.ok || !arResponse.ok) {
          throw new Error('Failed to fetch translation files');
        }
        const en = await enResponse.json();
        const ar = await arResponse.json();
        setTranslations({ en, ar });
      } catch (error) {
        console.error('Error loading translations:', error);
        // Fallback to empty to avoid crashing the app but allow it to render
        setTranslations({ en: {}, ar: {} });
      }
    };

    fetchTranslations();
  }, []);
  
  const [locale, setLocale] = useState(() => {
    // Check for saved language in localStorage first
    const savedLocale = localStorage.getItem('locale');
    if (savedLocale && ['en', 'ar'].includes(savedLocale)) {
      return savedLocale;
    }
    // Fallback to browser language
    const browserLang = navigator.language.split('-')[0];
    return ['en', 'ar'].includes(browserLang) ? browserLang : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('locale', locale);
  }, [locale]);

  const t = useCallback((key: string): string => {
    if (!translations) {
      return ''; // Return empty string if translations not loaded
    }
    const keys = key.split('.');
    let result = translations[locale];
    for (const k of keys) {
      result = result?.[k];
      if (result === undefined) {
        // Fallback to English if key not found in current language
        let fallbackResult = translations['en'];
        for (const fk of keys) {
          fallbackResult = fallbackResult?.[fk];
          if (fallbackResult === undefined) return key;
        }
        return fallbackResult || key;
      }
    }
    return result || key;
  }, [locale, translations]);

  if (!translations) {
    return null; // Render nothing until translations are loaded
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};