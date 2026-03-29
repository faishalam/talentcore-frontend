export type TResponseType<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type TResponsePaginated<T> = {
  success: boolean;
  data: {
    items: T[];
    total: number;
    page: number;
    limit: number;
    total_pages: number;
  };
  message?: string;
};

export type NetworkAPIError = {
  success: false;
  statusCode: number;
  message: string;
  errors?: unknown[];
};
