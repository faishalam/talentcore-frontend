'use client';
import { AdvantageFormProvider } from './hooks';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdvantageFormProvider>{children}</AdvantageFormProvider>;
}
