'use client';

import { TalentsPublicProvider } from './hooks';

export default function TalentsLayout({ children }: { children: React.ReactNode }) {
  return <TalentsPublicProvider>{children}</TalentsPublicProvider>;
}
