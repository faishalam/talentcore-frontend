export type TInquiriesList = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type TInquiriesDetail = {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type TInquiriesStatistics = {
  total: number;
  total_read: number;
  total_unread: number;
};
