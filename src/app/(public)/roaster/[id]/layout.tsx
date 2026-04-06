'use client';

import { TeamDetailPublicProvider } from './hooks';

export default function TeamDetailLayout({ children }: { children: React.ReactNode }) {
  return <TeamDetailPublicProvider>{children}</TeamDetailPublicProvider>;
}
