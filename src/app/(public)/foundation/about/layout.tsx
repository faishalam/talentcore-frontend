'use client';

import { AboutPublicProvider } from './hooks';

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <AboutPublicProvider>{children}</AboutPublicProvider>;
}
