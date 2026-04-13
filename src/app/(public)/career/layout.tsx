'use client';

import { TalentApplicationProvider } from './hooks';

export default function CareerLayout({ children }: { children: React.ReactNode }) {
  return <TalentApplicationProvider>{children}</TalentApplicationProvider>;
}
