'use client';

import { Suspense } from 'react';
import { Box } from '@mui/material';
import { GlobalProvider } from './hooks';
import Sidebar from '@/components/molecules/sidebar';

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return (
    <GlobalProvider>
      <div className="h-screen overflow-hidden flex ">
        <Sidebar />
        <div className="flex flex-col flex-1 min-w-0 ">
          <main className="flex-1 overflow-y-auto">
            <div className="p-6 min-h-full">{children}</div>
          </main>
        </div>
      </div>
    </GlobalProvider>
  );
}
