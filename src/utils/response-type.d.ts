export type TResponseType<T> = {
  success: boolean;
  data: T;
  message?: string;
  meta: TMeta;
};

export type TMeta = {
  has_next: boolean;
  has_previous: boolean;
  limit: number;
  page: number;
  total: number;
  total_pages: number;
};

export type NetworkAPIError = {
  success: false;
  statusCode: number;
  message: string;
  errors?: unknown[];
};
