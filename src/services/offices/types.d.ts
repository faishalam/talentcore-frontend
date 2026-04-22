export type TOfficeCreator = {
  id: string;
  username: string;
};

export type TOfficeList = {
  id: string;
  name: string;
  address: string | null;
  city: string;
  phone: string | null;
  email: string | null;
  description: string;
  lat: string | null;
  lng: string | null;
  order: number;
  is_head_office: boolean;
  is_future_plan: boolean;
  is_active: boolean;
  created_by: string;
  created_at: string;
  creator?: TOfficeCreator | null;
};

export type TOfficeDetail = TOfficeList;

export type TOfficeStatistics = {
  total: number;
  total_active: number;
  total_head_office: number;
  total_future_plan: number;
};
