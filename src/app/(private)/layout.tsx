'use client';

import { Suspense } from 'react';
import { Box } from '@mui/material';
import { GlobalProvider } from './hooks';
import Sidebar from '@/components/molecules/sidebar';

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <GlobalProvider>
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 3,
              bgcolor: 'background.default',
              minHeight: '100vh',
              overflow: 'auto',
            }}
          >
            {children}
          </Box>
        </Box>
      </GlobalProvider>
    </Suspense>
  );
}
