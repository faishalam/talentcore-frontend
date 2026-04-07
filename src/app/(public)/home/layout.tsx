'use client';

import { HomePublicProvider } from './hooks';

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <HomePublicProvider>{children}</HomePublicProvider>;
}
