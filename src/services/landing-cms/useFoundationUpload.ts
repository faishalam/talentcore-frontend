import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import axios, { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

export type TFoundationPresignResponse = {
  upload_id: string;
  object_key: string;
  presign_url: string;
  preview_url: string;
  expires_at: string;
};

type TUseFoundationUploadProps = {
  onSuccess?: (data: TFoundationPresignResponse) => void;
  onError?: (error: unknown) => void;
};

const useFoundationUpload = (props?: TUseFoundationUploadProps) => {
  const useFoundationUploadFn = async ({ file }: { file: File }) => {
    const getPresigned = await HeroServices.post<TResponseType<TFoundationPresignResponse>>(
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
      headers: {
        'Content-Type': file.type,
      },
    });

    if (upload.status !== 200) {
      throw new Error('Gagal upload file');
    }

    return { upload_id, presign_url, preview_url, object_key, expires_at };
  };

  const mutation = useMutation({
    mutationKey: ['useFoundationUpload'],
    mutationFn: useFoundationUploadFn,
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

export default useFoundationUpload;
