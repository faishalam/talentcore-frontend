'use client';
import { Suspense } from 'react';
import { PublicProvider } from './hooks';
import { Box } from '@mui/material';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <PublicProvider>
        <Box sx={{ minHeight: '100vh' }}>{children}</Box>
      </PublicProvider>
    </Suspense>
  );
}
