'use client';

import { RoasterPublicProvider } from './hooks';

export default function RoasterLayout({ children }: { children: React.ReactNode }) {
  return <RoasterPublicProvider>{children}</RoasterPublicProvider>;
}
