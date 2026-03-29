'use client';

import { MatchesPublicProvider } from './hooks';

export default function MatchesLayout({ children }: { children: React.ReactNode }) {
  return <MatchesPublicProvider>{children}</MatchesPublicProvider>;
}
