'use client';

import { GamesPublicProvider } from './hooks';

export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return <GamesPublicProvider>{children}</GamesPublicProvider>;
}
