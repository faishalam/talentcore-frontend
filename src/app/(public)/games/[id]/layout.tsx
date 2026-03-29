'use client';

import { GameDetailPublicProvider } from './hooks';

export default function GameDetailLayout({ children }: { children: React.ReactNode }) {
  return <GameDetailPublicProvider>{children}</GameDetailPublicProvider>;
}
