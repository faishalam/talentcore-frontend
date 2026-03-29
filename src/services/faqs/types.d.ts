export type TFaqList = {
  id: string;
  question: string;
  answer: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type TFaqDetail = TFaqList;
