'use client';

import useGlobalContext from '@/app/(private)/hooks';
import { Skeleton } from '@mui/material';
import Header from './components/Header';
import MainForm from './components/MainForm';
import useGalleryImageFormContext from './hooks';

const sx = { bgcolor: 'rgba(255,255,255,0.05)' };

export default function GalleryImageFormPage() {
  const { isCreate, isLoadingGallery } = useGalleryImageFormContext();
  const { isLoadingDataProfile } = useGlobalContext();

  if (isLoadingDataProfile || (!isCreate && isLoadingGallery)) {
    return (
      <div className="space-y-6">
        <Skeleton variant="text" width={320} height={36} sx={sx} />
        <Skeleton variant="rectangular" height={400} sx={{ ...sx, borderRadius: 1 }} />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-10">
      <Header />
      <MainForm />
    </div>
  );
}
