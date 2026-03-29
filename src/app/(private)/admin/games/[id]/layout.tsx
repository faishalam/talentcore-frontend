'use client';
import { GameDetailProvider } from './hooks';
export default function GameDetailLayout({ children }: { children: React.ReactNode }) {
  return <GameDetailProvider>{children}</GameDetailProvider>;
}
