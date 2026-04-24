'use client';

import { useRouter } from 'next/navigation';
import { GlobalProvider } from './hooks';
import Sidebar from '@/components/molecules/sidebar';
import Cookies from 'js-cookie';
import { useEffect } from 'react';

export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const accessToken = Cookies.get('accessToken');
  const refreshToken = Cookies.get('refreshToken');

  useEffect(() => {
    if (!accessToken && !refreshToken) {
      router.replace('/login');
      return;
    }
  }, [accessToken, refreshToken, router]);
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
