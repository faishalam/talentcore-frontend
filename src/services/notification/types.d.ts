export type TNotification = {
  id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  contract_id?: string;
  created_at: string;
  updated_at: string;
};
