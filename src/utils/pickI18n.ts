import { TLocale } from '@/i18n/I18nProvider';

export type TI18nText = { id?: string; en?: string; zh?: string } | string | null | undefined;

export const pickI18n = (value: TI18nText, locale: TLocale): string => {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[locale] || value.en || value.id || value.zh || '';
};
