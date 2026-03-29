'use client';

import { NewsPublicProvider } from './hooks';

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <NewsPublicProvider>{children}</NewsPublicProvider>;
}
