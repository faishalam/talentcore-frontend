import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGalleryCms } from './types';
import { TGalleryForm } from '@/app/(private)/admin/gallery/validator';

type TUseGalleryUpdate = {
  onSuccess?: (data: TGalleryCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useGalleryUpdate = (props?: TUseGalleryUpdate) => {
  const fn = async ({ id, payload }: { id: string; payload: Partial<TGalleryForm> }) => {
    try {
      const response = await HeroServices.patch<TResponseType<TGalleryCms>>(
        `/cms/galleries/${id}`,
        payload,
      );
      if (response.status !== 200) return;
      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useGalleryUpdate'],
    mutationFn: fn,
    onSuccess: (response) => {
      if (response) props?.onSuccess?.(response);
    },
    onError: (error) => {
      if (props?.onError) props.onError(error as unknown as NetworkAPIError);
    },
  });

  return { ...mutation };
};

export default useGalleryUpdate;
