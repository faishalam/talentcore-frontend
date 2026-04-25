import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TGalleryCms, TGalleryType } from './types';

type TUseGalleryList = {
  params: {
    page: number;
    limit: number;
    search?: string;
    type?: TGalleryType;
  };
  enabled?: boolean;
};

const useGalleryList = (props?: TUseGalleryList) => {
  const useGalleryListFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TGalleryCms[]>>(`/cms/galleries`, {
        params: {
          page: props?.params?.page,
          limit: props?.params?.limit,
          ...(props?.params?.search && { search: props.params.search }),
          ...(props?.params?.type && { type: props.params.type }),
        },
      });
      if (response.status !== 200) return;
      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useGalleryList', props?.params],
    queryFn: useGalleryListFn,
    enabled: props?.enabled ?? !!props?.params,
  });

  return { ...query };
};

export default useGalleryList;
