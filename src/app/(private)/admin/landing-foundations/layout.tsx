'use client';
import { LandingFoundationsProvider } from './hooks';
export default function LandingFoundationsLayout({ children }: { children: React.ReactNode }) {
  return <LandingFoundationsProvider>{children}</LandingFoundationsProvider>;
}
