'use client';

import { Suspense } from 'react';
import { LoginPageProvider } from './hooks';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <LoginPageProvider>{children}</LoginPageProvider>
    </Suspense>
  );
}
