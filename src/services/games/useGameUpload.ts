import { useMutation } from '@tanstack/react-query';
import { NetworkAPIError, TResponseType } from '@/utils/response-type';
import axios, { AxiosError } from 'axios';
import { HeroServices } from '../heroServices';

export type TPresignResponse = {
  upload_id: string;
  object_key: string; // ← simpan ini, kirim saat submit form
  presign_url: string; // ← PUT file ke sini
  preview_url: string; // ← tampilkan sebagai <img src={preview_url}>
  expires_at: string; // ← deadline submit form (10 menit dari sekarang)
};

type TUseGameUploadProps = {
  onSuccess?: (data: TPresignResponse) => void;
  onError?: (error: unknown) => void;
};

const useGameUpload = (props?: TUseGameUploadProps) => {
  const useGameUploadFn = async ({ file }: { file: File }) => {
    console.log(file, '<< file to upload');
    const getPresigned = await HeroServices.post<TResponseType<TPresignResponse>>(
      `/cms/uploads/presign`,
      {
        filename: file.name, // ← "filename" bukan "file_name"
        mimetype: file.type, // ← wajib ada
        size: file.size, // ← "size" bukan "file_size"
      },
    );

    if (getPresigned.status !== 201) {
      throw new Error('Gagal mendapatkan presigned URL');
    }

    const { presign_url, preview_url, object_key, expires_at, upload_id } = getPresigned.data.data;

    const upload = await axios.put(presign_url, file, {
      headers: {
        'Content-Type': file.type,
      },
    });

    if (upload.status !== 200) {
      throw new Error('Gagal upload file');
    }

    return { presign_url, preview_url, object_key, expires_at, upload_id };
  };

  const mutation = useMutation({
    mutationKey: ['uploadPhoto'],
    mutationFn: useGameUploadFn,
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

export default useGameUpload;
