'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@mui/material';
import axios from 'axios';
import { toast } from 'sonner';
import { HeroServices } from '@/services/heroServices';
import { TResponseType } from '@/utils/response-type';

const Editor = dynamic(() => import('@tinymce/tinymce-react').then((m) => m.Editor), {
  ssr: false,
  loading: () => (
    <Skeleton
      variant="rectangular"
      height={400}
      sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 0 }}
    />
  ),
});

type TPresignResponse = {
  upload_id: string;
  object_key: string;
  presign_url: string;
  preview_url: string;
  expires_at: string;
};

type CTinyMCEProps = {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  height?: number;
  placeholder?: string;
  error?: boolean;
};

export default function CTinyMCE({
  value = '',
  onChange,
  disabled = false,
  height = 400,
  placeholder = 'Tulis konten di sini...',
  error = false,
}: CTinyMCEProps) {
  /**
   * Upload pasted/inserted images to MinIO via the same presign flow.
   * TinyMCE expects the handler to resolve with the public URL of the uploaded image.
   */
  const handleImageUpload = async (blobInfo: {
    blob: () => Blob;
    filename: () => string;
  }): Promise<string> => {
    try {
      const blob = blobInfo.blob();
      const filename = blobInfo.filename();
      const file = new File([blob], filename, { type: blob.type });

      const presigned = await HeroServices.post<TResponseType<TPresignResponse>>(
        `/cms/uploads/presign`,
        {
          filename: file.name,
          mimetype: file.type,
          size: file.size,
        },
      );

      if (presigned.status !== 201) {
        throw new Error('Failed to get presigned URL');
      }

      const { presign_url, preview_url } = presigned.data.data;

      const upload = await axios.put(presign_url, file, {
        headers: { 'Content-Type': file.type },
      });

      if (upload.status !== 200) {
        throw new Error('Failed to upload image');
      }

      return preview_url;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to upload image';
      toast.error(message);
      throw err;
    }
  };

  return (
    <div className={`w-full ${error ? 'tinymce-error' : ''}`}>
      <Editor
        apiKey="sm288c3fmyh8010hxjx3stvkauo44gtwce9i0g6lclwtnc68"
        value={value}
        onEditorChange={(content) => onChange?.(content)}
        disabled={disabled}
        init={{
          height,
          menubar: false,
          placeholder,
          plugins:
            'advlist autolink lists link image charmap preview anchor ' +
            'searchreplace visualblocks code fullscreen ' +
            'insertdatetime media table code help wordcount',
          toolbar:
            'undo redo | blocks | bold italic underline strikethrough | ' +
            'alignleft aligncenter alignright alignjustify | ' +
            'bullist numlist outdent indent | link image | removeformat | code',
          skin: 'oxide',
          content_css: 'default',
          /* MinIO upload wiring */
          automatic_uploads: true,
          paste_data_images: true,
          file_picker_types: 'image',
          images_upload_handler: handleImageUpload,
        }}
      />
    </div>
  );
}
