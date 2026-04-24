'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import Cookies from 'js-cookie';
import en from './locales/en.json';
import id from './locales/id.json';
import zh from './locales/zh.json';

export type TLocale = 'en' | 'id' | 'zh';

const DICTS: Record<TLocale, Record<string, unknown>> = { en, id, zh };
const COOKIE_KEY = 'tc_locale';
const DEFAULT_LOCALE: TLocale = 'en';

type TI18nContext = {
  locale: TLocale;
  setLocale: (l: TLocale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<TI18nContext | undefined>(undefined);

const getNested = (obj: unknown, path: string): unknown => {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc && typeof acc === 'object' && part in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<TLocale>(DEFAULT_LOCALE);

  // Read persisted locale only after mount to avoid SSR/CSR hydration mismatch.
  useEffect(() => {
    const saved = Cookies.get(COOKIE_KEY) as TLocale | undefined;
    if (saved && (saved === 'en' || saved === 'id' || saved === 'zh') && saved !== locale) {
      setLocaleState(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLocale = useCallback((l: TLocale) => {
    setLocaleState(l);
    Cookies.set(COOKIE_KEY, l, { expires: 365, sameSite: 'lax' });
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      const dict = DICTS[locale] ?? DICTS[DEFAULT_LOCALE];
      const fallback = DICTS[DEFAULT_LOCALE];
      const value = getNested(dict, key) ?? getNested(fallback, key);
      let str = typeof value === 'string' ? value : key;
      if (vars) {
        Object.entries(vars).forEach(([k, v]) => {
          str = str.replace(new RegExp(`\\{\\{\\s*${k}\\s*\\}\\}`, 'g'), String(v));
        });
      }
      return str;
    },
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
};
