'use client';
import { Suspense } from 'react';
import { NewsPublicProvider } from './hooks';

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <NewsPublicProvider>{children}</NewsPublicProvider>
    </Suspense>
  );
}
