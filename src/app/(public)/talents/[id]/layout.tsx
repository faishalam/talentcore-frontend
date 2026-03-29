'use client';

import { TalentProfilePublicProvider } from './hooks';

export default function TalentProfileLayout({ children }: { children: React.ReactNode }) {
  return <TalentProfilePublicProvider>{children}</TalentProfilePublicProvider>;
}
