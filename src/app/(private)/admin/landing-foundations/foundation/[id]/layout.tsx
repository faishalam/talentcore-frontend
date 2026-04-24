'use client';
import { FoundationFormProvider } from './hooks';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <FoundationFormProvider>{children}</FoundationFormProvider>;
}
