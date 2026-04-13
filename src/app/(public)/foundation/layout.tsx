'use client';

import { FoundationPublicProvider } from './hooks';

export default function FoundationLayout({ children }: { children: React.ReactNode }) {
  return <FoundationPublicProvider>{children}</FoundationPublicProvider>;
}
