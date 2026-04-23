'use client';

import { useEffect, useRef, useState } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { useI18n, TLocale } from '@/i18n/I18nProvider';

const OPTIONS: { code: TLocale; flag: string; labelKey: string }[] = [
  { code: 'en', flag: '🇬🇧', labelKey: 'nav.english' },
  { code: 'id', flag: '🇮🇩', labelKey: 'nav.indonesian' },
  { code: 'zh', flag: '🇨🇳', labelKey: 'nav.chinese' },
];

const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = OPTIONS.find((o) => o.code === locale) ?? OPTIONS[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-ignite-800 border border-ignite-700 hover:border-ignite-primary/50 text-white clip-corner text-xs font-bold uppercase tracking-wider transition-all"
      >
        <Globe size={13} className="text-ignite-primary" />
        <span>{current.code.toUpperCase()}</span>
        <ChevronDown
          size={11}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 min-w-[180px] z-50">
          <div className="absolute top-[-4px] right-4 w-2.5 h-2.5 bg-ignite-800 border-l border-t border-ignite-700 rotate-45"></div>
          <div className="relative bg-ignite-800 border border-ignite-700 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-ignite-primary/60 to-transparent"></div>
            <p className="px-3 pt-3 pb-2 text-[9px] font-black uppercase tracking-[0.25em] text-ignite-gray-600">
              {t('nav.language')}
            </p>
            {OPTIONS.map((opt, idx) => {
              const active = opt.code === locale;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    setLocale(opt.code);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    idx < OPTIONS.length - 1 ? 'border-b border-ignite-700' : ''
                  } ${
                    active
                      ? 'bg-ignite-primary/10 text-ignite-accent'
                      : 'text-ignite-gray-100 hover:bg-ignite-900/60 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-base leading-none">{opt.flag}</span>
                    <span>{t(opt.labelKey)}</span>
                  </span>
                  {active && <Check size={12} className="text-ignite-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
