'use client';

import React, { useState } from 'react';
import { Globe } from 'lucide-react';

export type TI18nValue = { id?: string; en?: string; zh?: string };

const LOCALES: Array<{ key: 'id' | 'en' | 'zh'; label: string; flag: string }> = [
  { key: 'id', label: 'Indonesia', flag: '🇮🇩' },
  { key: 'en', label: 'English', flag: '🇬🇧' },
  { key: 'zh', label: '中文', flag: '🇨🇳' },
];

type Props = {
  label: string;
  value: TI18nValue | undefined;
  onChange: (v: TI18nValue) => void;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
};

const I18nInput: React.FC<Props> = ({
  label,
  value,
  onChange,
  required,
  multiline = false,
  rows = 3,
  placeholder = '',
  error = false,
  helperText,
  disabled = false,
}) => {
  const [active, setActive] = useState<'id' | 'en' | 'zh'>('id');
  const v = value ?? { id: '', en: '', zh: '' };

  const filledCount = LOCALES.filter((l) => (v[l.key] ?? '').trim().length > 0).length;

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-xs font-medium text-white tracking-wide flex items-center gap-1.5">
          <Globe size={12} className="text-ignite-primary" />
          {label}
          {required && <span className="text-ignite-primary ml-1">*</span>}
        </label>
        <span
          className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 ${
            filledCount === 0
              ? 'bg-red-500/10 text-red-400 border border-red-500/20'
              : filledCount === 3
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
          }`}
        >
          {filledCount}/3 filled
        </span>
      </div>

      {/* Locale tabs */}
      <div className="flex border border-ignite-700 border-b-0 bg-ignite-900/40">
        {LOCALES.map((l) => {
          const isActive = active === l.key;
          const isFilled = (v[l.key] ?? '').trim().length > 0;
          return (
            <button
              key={l.key}
              type="button"
              disabled={disabled}
              onClick={() => setActive(l.key)}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-colors relative ${
                isActive
                  ? 'bg-ignite-800 text-ignite-primary'
                  : 'text-slate-400 hover:text-white hover:bg-ignite-800/50'
              }`}
            >
              <span className="text-sm">{l.flag}</span>
              <span>{l.label}</span>
              {isFilled && (
                <span className="absolute top-1 right-2 w-1.5 h-1.5 rounded-full bg-emerald-400" />
              )}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ignite-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* Input field */}
      <div
        className={`bg-ignite-900/30 border border-t-0 ${
          error ? 'border-red-500/60' : 'border-ignite-700'
        } px-3 py-2`}
      >
        {multiline ? (
          <textarea
            disabled={disabled}
            value={v[active] ?? ''}
            onChange={(e) => onChange({ ...v, [active]: e.target.value })}
            placeholder={placeholder || `Enter ${LOCALES.find((l) => l.key === active)?.label}...`}
            rows={rows}
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none resize-none disabled:opacity-50"
          />
        ) : (
          <input
            disabled={disabled}
            type="text"
            value={v[active] ?? ''}
            onChange={(e) => onChange({ ...v, [active]: e.target.value })}
            placeholder={placeholder || `Enter ${LOCALES.find((l) => l.key === active)?.label}...`}
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none disabled:opacity-50"
          />
        )}
      </div>

      {helperText && (
        <p className={`mt-1 text-[10px] ${error ? 'text-red-400' : 'text-slate-500'}`}>
          {helperText}
        </p>
      )}
    </div>
  );
};

export default I18nInput;
