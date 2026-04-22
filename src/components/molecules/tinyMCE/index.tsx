'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@mui/material';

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
        }}
      />
    </div>
  );
}
