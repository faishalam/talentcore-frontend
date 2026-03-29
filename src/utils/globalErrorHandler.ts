import { toast } from 'sonner';
import { NetworkAPIError } from './response-type';

export const globalErrorHandler = (error: NetworkAPIError) => {
  const message = error?.message ?? 'Terjadi kesalahan. Silakan coba lagi.';
  toast.error(message);
};
