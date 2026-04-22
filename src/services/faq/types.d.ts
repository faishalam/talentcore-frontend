export type TFaqStatistics = {
  total_faqs: number;
  total_is_show: number;
};

export type TFaqList = {
  id: string;
  question: string;
  answer: string;
  is_show: boolean;
};

export type TFaqDetail = {
  id: string;
  question: string;
  answer: string;
  is_show: boolean;
};
