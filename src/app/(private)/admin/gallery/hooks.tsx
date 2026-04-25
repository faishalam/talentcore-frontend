'use client';

import { createContext, useContext, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDebounce } from '@/utils/useDebounce';
import { useModalWarningInfo } from '@/components/atoms/modal-warning';
import useGalleryList from '@/services/gallery/useGalleryList';
import useGalleryDelete from '@/services/gallery/useGalleryDelete';
import useGalleryStatistics from '@/services/gallery/useGalleryStatistics';
import { TGalleryCms } from '@/services/gallery/types';

export type TGalleryTab = 'image' | 'video';

const useGalleryPage = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const modalWarningInfo = useModalWarningInfo();

  const [activeTab, setActiveTab] = useState<TGalleryTab>('image');

  const { data: dataGalleryStatistics, isPending: isLoadingGalleryStatistics } =
    useGalleryStatistics();

  /* Image */
  const [imagePage, setImagePage] = useState(1);
  const [imageLimit, setImageLimit] = useState(10);
  const [imageSearch, setImageSearch] = useState('');
  const debouncedImageSearch = useDebounce(imageSearch, 500);

  const { data: dataImageList, isPending: isLoadingImageList } = useGalleryList({
    params: {
      page: imagePage,
      limit: imageLimit,
      search: debouncedImageSearch,
      type: 'image',
    },
    enabled: activeTab === 'image',
  });

  /* Video */
  const [videoPage, setVideoPage] = useState(1);
  const [videoLimit, setVideoLimit] = useState(10);
  const [videoSearch, setVideoSearch] = useState('');
  const debouncedVideoSearch = useDebounce(videoSearch, 500);

  const { data: dataVideoList, isPending: isLoadingVideoList } = useGalleryList({
    params: {
      page: videoPage,
      limit: videoLimit,
      search: debouncedVideoSearch,
      type: 'video',
    },
    enabled: activeTab === 'video',
  });

  const { mutate: mutateDelete } = useGalleryDelete({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryList'] });
      queryClient.invalidateQueries({ queryKey: ['useGalleryStatistics'] });
      toast.success('Gallery item deleted');
    },
    onError: (error) => toast.error(error?.message),
  });

  const confirmDelete = (row: TGalleryCms) => {
    modalWarningInfo.open({
      title: 'Delete Gallery Item',
      message: 'Are you sure you want to delete this gallery item? This action cannot be undone.',
      confirmText: 'Delete',
      onConfirm: () => mutateDelete(row.id),
    });
  };

  return {
    router,
    activeTab,
    setActiveTab,
    // statistics
    dataGalleryStatistics,
    isLoadingGalleryStatistics,
    // image
    dataImageList,
    isLoadingImageList,
    imagePage,
    setImagePage,
    imageLimit,
    setImageLimit,
    imageSearch,
    setImageSearch,
    // video
    dataVideoList,
    isLoadingVideoList,
    videoPage,
    setVideoPage,
    videoLimit,
    setVideoLimit,
    videoSearch,
    setVideoSearch,
    // shared
    confirmDelete,
  };
};

const Ctx = createContext<ReturnType<typeof useGalleryPage> | undefined>(undefined);

export const GalleryPageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useGalleryPage();
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useGalleryPageContext = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('GalleryPageContext must be used within GalleryPageProvider');
  return ctx;
};

export default useGalleryPageContext;
