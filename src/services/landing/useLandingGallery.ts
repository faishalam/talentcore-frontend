import { useQuery } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';
import { toast } from 'sonner';
import { TLandingGallery } from './types';

type TUseLandingGalleryProps = {
  onSuccess?: (data: TLandingGallery[]) => void;
  onError?: (error: unknown) => void;
  params: {
    page: number;
    limit: number;
    search?: string;
    type?: string | null;
  };
};

const useLandingGallery = (props?: TUseLandingGalleryProps) => {
  const useLandingGalleryFn = async () => {
    try {
      const response = await HeroServices.get<TResponseType<TLandingGallery[]>>(
        `/landing/gallery`,
        {
          params: {
            page: props?.params?.page,
            limit: props?.params?.limit,
            ...(props?.params?.search && { search: props.params.search }),
            ...(props?.params?.type && { type: props.params.type }),
          },
        },
      );

      if (response.status !== 200) return;

      return response?.data;
    } catch (error) {
      const err = error as AxiosError<NetworkAPIError>;
      toast.error(err?.response?.data?.message);
      throw err?.response?.data?.message;
    }
  };

  const query = useQuery({
    queryKey: ['useLandingGallery', props?.params],
    queryFn: useLandingGalleryFn,
    enabled: !!props?.params?.type,
  });

  return { ...query };
};

export default useLandingGallery;
