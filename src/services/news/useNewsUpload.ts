import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import axios, { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

export type TNewsPresignResponse = {
  upload_id: string;
  object_key: string;
  presign_url: string;
  preview_url: string;
  expires_at: string;
};

type TUseNewsUploadProps = {
  onSuccess?: (data: TNewsPresignResponse) => void;
  onError?: (error: unknown) => void;
};

const useNewsUpload = (props?: TUseNewsUploadProps) => {
  const fn = async ({ file }: { file: File }) => {
    const getPresigned = await HeroServices.post<TResponseType<TNewsPresignResponse>>(
      `/cms/uploads/presign`,
      {
        filename: file.name,
        mimetype: file.type,
        size: file.size,
      },
    );

    if (getPresigned.status !== 201) {
      throw new Error('Gagal mendapatkan presigned URL');
    }

    const { upload_id, presign_url, preview_url, object_key, expires_at } = getPresigned.data.data;

    const upload = await axios.put(presign_url, file, {
      headers: { 'Content-Type': file.type },
    });

    if (upload.status !== 200) {
      throw new Error('Gagal upload file');
    }

    return { upload_id, presign_url, preview_url, object_key, expires_at };
  };

  const mutation = useMutation({
    mutationKey: ['useNewsUpload'],
    mutationFn: fn,
    onSuccess: (response) => {
      props?.onSuccess?.(response);
    },
    onError: (error) => {
      const err = error as AxiosError<NetworkAPIError>;
      props?.onError?.(err?.response?.data);
    },
  });

  return { ...mutation };
};

export default useNewsUpload;
