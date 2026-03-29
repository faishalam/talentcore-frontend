'use client';

import { TeamsPublicProvider } from './hooks';

export default function TeamsLayout({ children }: { children: React.ReactNode }) {
  return <TeamsPublicProvider>{children}</TeamsPublicProvider>;
}
