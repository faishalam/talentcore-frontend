import { TI18nText } from '@/services/landing-cms/types';

export type TFaqStatistics = {
  total_faqs: number;
  total_is_show: number;
};

export type TFaqList = {
  id: string;
  question: TI18nText;
  answer: TI18nText;
  is_show: boolean;
};

export type TFaqDetail = {
  id: string;
  question: TI18nText;
  answer: TI18nText;
  is_show: boolean;
};
