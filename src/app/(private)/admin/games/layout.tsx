'use client';
import { GameManagementProvider } from './hooks';
export default function GamesLayout({ children }: { children: React.ReactNode }) {
  return <GameManagementProvider>{children}</GameManagementProvider>;
}
