import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { TGalleryCms } from './types';
import { TGalleryForm } from '@/app/(private)/admin/gallery/validator';

type TUseGalleryCreate = {
  onSuccess?: (data: TGalleryCms) => void;
  onError?: (error: NetworkAPIError) => void;
};

const useGalleryCreate = (props?: TUseGalleryCreate) => {
  const fn = async (payload: TGalleryForm) => {
    try {
      const response = await HeroServices.post<TResponseType<TGalleryCms>>(
        `/cms/galleries`,
        payload,
      );
      if (response.status !== 201) return;
      return response?.data?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      throw err?.response?.data;
    }
  };

  const mutation = useMutation({
    mutationKey: ['useGalleryCreate'],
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

export default useGalleryCreate;
