import { TI18nText } from '@/services/landing-cms/types';

export type TGalleryType = 'image' | 'video';

export type TGalleryCms = {
  id: string;
  type: TGalleryType;
  title: TI18nText;
  description?: TI18nText | null;
  /** Image: MinIO URL; Video: YouTube URL */
  content_url: string;
  /** Image: same as content_url; Video: derived YouTube thumbnail */
  thumbnail_url?: string | null;
  is_active?: boolean;
  created_by?: string;
  created_at?: string;
  updated_at?: string;
};

export type TGalleryStatistics = {
  total: number;
  total_images: number;
  total_videos: number;
};
