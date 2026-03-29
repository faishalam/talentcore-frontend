'use client';

import { TalentApplicationPublicProvider } from './hooks';

export default function TalentApplicationLayout({ children }: { children: React.ReactNode }) {
  return <TalentApplicationPublicProvider>{children}</TalentApplicationPublicProvider>;
}
