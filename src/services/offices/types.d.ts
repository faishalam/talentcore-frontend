export type TOfficeList = {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  is_head_office: boolean;
  is_future_plan: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type TOfficeDetail = TOfficeList;
