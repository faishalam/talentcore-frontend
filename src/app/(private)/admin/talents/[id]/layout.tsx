'use client';

import { TalentDetailProvider } from './hooks';

export default function TalentDetailLayout({ children }: { children: React.ReactNode }) {
  return <TalentDetailProvider>{children}</TalentDetailProvider>;
}
